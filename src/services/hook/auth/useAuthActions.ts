import {extractRefreshToken, validateRefreshToken} from '@/utils/jwtAuthUtils';
import {useCallback} from 'react';
import {fetchActivation, fetchLogin, fetchLogout, fetchSignup} from '@/api/requests/authRequests';
import {clearAuthTokens, getRefreshToken, setRefreshToken} from '@/utils/authStoreUtils';
import {AuthResponse} from '@/api/schemas/auth';
import {LoginBody, SignupBody} from '@/types/authTypes';
import {Result, toResult} from '@/utils/resultUtils';

interface UseAuthActionsReturn {
    authenticate: (formData: LoginBody) => Promise<Result<AuthResponse>>;
    signup: (formData: SignupBody) => Promise<Result>;
    activate: (code: string) => Promise<Result>;
    signout: () => Promise<Result>;
}

const useAuthActions = (): UseAuthActionsReturn => {
    const authenticate = useCallback(async (formData: LoginBody): Promise<Result<AuthResponse>> => {
        const result = await toResult(() => fetchLogin(formData));
        if (result.success) {
            setRefreshToken(extractRefreshToken(result.data!));
        }
        return result;
    }, []);

    const signup = useCallback(async (formData: SignupBody): Promise<Result> => {
        return toResult(() => fetchSignup(formData));
    }, []);

    const activate = useCallback(async (code: string): Promise<Result> => {
        return toResult(() => fetchActivation(code));
    }, []);

    const signout = useCallback(async (): Promise<Result> => {
        const refreshToken = validateRefreshToken(getRefreshToken());
        const result = await toResult(() => fetchLogout(refreshToken));
        clearAuthTokens();
        return result;
    }, []);

    return {
        authenticate,
        signup,
        activate,
        signout,
    };
};

export default useAuthActions;
