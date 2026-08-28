import {AuthPages, LoginBody, SetAuthState, SignupBody} from '@/types/authTypes';
import {JwtAuthProps} from '@/types/hookPropTypes';
import {
    activateUser,
    authenticateUser,
    createTokenRefreshManager,
    registerUser,
    signoutUser,
    signupUser
} from '@/utils/jwtAuthUtils';
import {useCallback, useMemo} from 'react';
import {
    fetchAccessToken,
    fetchActivation,
    fetchLogin,
    fetchLogout,
    fetchSignup
} from '@/api/requests/authRequests';
import {clearAuthTokens, getRefreshToken, setRefreshToken} from '@/utils/authStoreUtils';

interface UseJwtAuthReturn {
    loadAccessToken: () => void;
    signup: (formData: SignupBody) => void;
    acitvate: (code: string) => void;
    signout: () => void;
    authenticate: (formData: LoginBody) => void;
    register: (setAuthState: SetAuthState, formData: SignupBody) => void;
}

const useJwtAuth = ({
    refreshInterval = 490000,
    onSuccessFn = () => { console.warn("No onSuccess handler provided"); },
    onErrorFn = (e: Error) => { console.error("Error in JwtAuth client:", e); },
    onLoadFn = () => { console.warn("No onLoad handler provided"); }
}: JwtAuthProps): UseJwtAuthReturn => {
    const { stopTokenAutoRefresh, startTokenAutoRefresh } = useMemo(
        () => createTokenRefreshManager(), []
    );

    const register = useCallback(async (setAuthState: SetAuthState, formData: SignupBody) => {
        await registerUser({
            formData,
            signupFn: fetchSignup,
            onSuccessFn: (data) => setAuthState({page: AuthPages.ACTIVATION, formData: data as SignupBody}),
            onErrorFn
        });
    }, [onErrorFn]);

    const authenticate = useCallback(async (formData: LoginBody) => {
        onLoadFn();
        await authenticateUser({
            formData,
            loginFn: fetchLogin,
            storeRefreshTokenFn: setRefreshToken,
            onSuccessFn,
            onErrorFn
        });
    }, [onSuccessFn, onErrorFn, onLoadFn]);

    const signup = useCallback(async (formData: SignupBody) => {
        onLoadFn();
        await signupUser({
            formData,
            signupFn: fetchSignup,
            onSuccessFn,
            onErrorFn
        });
    }, [onSuccessFn, onErrorFn, onLoadFn]);

    const acitvate = useCallback(async (code: string) => {
        onLoadFn();
        await activateUser({
            code,
            activateFn: fetchActivation,
            onSuccessFn,
            onErrorFn
        });
    }, [onSuccessFn, onErrorFn, onLoadFn]);

    const signout = useCallback(async () => {
        stopTokenAutoRefresh();

        await signoutUser({
            getRefreshTokenFn: getRefreshToken,
            logoutFn: fetchLogout,
            clearAuthTokensFn: clearAuthTokens,
            onSuccessFn,
            onErrorFn
        });
    }, [stopTokenAutoRefresh, onSuccessFn, onErrorFn]);

    const loadAccessToken = useCallback(() => {
        startTokenAutoRefresh({
            refreshInterval,
            fetchAccessTokenFn: fetchAccessToken,
            getRefreshTokenFn: getRefreshToken,
            onSuccessFn,
            onErrorFn: (error) => {
                stopTokenAutoRefresh();
                onErrorFn(error);
            }
        });
    }, [refreshInterval, startTokenAutoRefresh, onSuccessFn, onErrorFn, stopTokenAutoRefresh]);

    return {
        loadAccessToken,
        signup,
        acitvate,
        signout,
        authenticate,
        register,
    };
};

export default useJwtAuth;
