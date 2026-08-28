import {normalizeError, extractRefreshToken, validateRefreshToken} from '@/utils/jwtAuthUtils';
import {useCallback} from 'react';
import {fetchActivation, fetchLogin, fetchLogout, fetchSignup} from '@/api/requests/authRequests';
import {clearAuthTokens, getRefreshToken, setRefreshToken} from '@/utils/authStoreUtils';
import {AuthResult} from '@/utils/jwtAuthUtils';
import {AuthResponse} from '@/api/schemas/auth';
import {LoginBody, SignupBody} from '@/types/authTypes';

interface UseAuthActionsReturn {
    authenticate: (formData: LoginBody) => Promise<AuthResult<AuthResponse>>;
    signup: (formData: SignupBody) => Promise<AuthResult>;
    activate: (code: string) => Promise<AuthResult>;
    signout: () => Promise<AuthResult>;
}

const useAuthActions = (): UseAuthActionsReturn => {
    const authenticate = useCallback(async (formData: LoginBody): Promise<AuthResult<AuthResponse>> => {
        try {
            const data = await fetchLogin(formData);
            setRefreshToken(extractRefreshToken(data));
            return {success: true, data};
        } catch (error) {
            return {success: false, error: normalizeError(error)};
        }
    }, []);

    const signup = useCallback(async (formData: SignupBody): Promise<AuthResult> => {
        try {
            await fetchSignup(formData);
            return {success: true};
        } catch (error) {
            return {success: false, error: normalizeError(error)};
        }
    }, []);

    const activate = useCallback(async (code: string): Promise<AuthResult> => {
        try {
            await fetchActivation(code);
            return {success: true};
        } catch (error) {
            return {success: false, error: normalizeError(error)};
        }
    }, []);

    const signout = useCallback(async (): Promise<AuthResult> => {
        try {
            const refreshToken = validateRefreshToken(getRefreshToken());
            await fetchLogout(refreshToken);
            clearAuthTokens();
            return {success: true};
        } catch (error) {
            clearAuthTokens();
            return {success: false, error: normalizeError(error)};
        }
    }, []);

    return {
        authenticate,
        signup,
        activate,
        signout,
    };
};

export default useAuthActions;
