import {AuthPages, LoginBody, SetAuthState, SignupBody} from '@/types/authTypes';
import {JwtAuthProps} from '@/types/hookPropTypes';
import {
    normalizeError,
    validateRefreshToken,
    createSuccessResult,
    createErrorResult,
    extractRefreshToken
} from '@/utils/jwtAuthUtils';
import {useCallback, useMemo, useRef} from 'react';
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
    const refreshIntervalRef = useRef(0);

    const stopTokenAutoRefresh = useCallback(() => {
        if (refreshIntervalRef.current) {
            window.clearInterval(refreshIntervalRef.current);
            refreshIntervalRef.current = 0;
        }
    }, []);

    const fetchAndRefreshToken = useCallback(async () => {
        try {
            const refreshToken = validateRefreshToken(getRefreshToken());
            const data = await fetchAccessToken(refreshToken);
            onSuccessFn(data);
        } catch (error) {
            onErrorFn(normalizeError(error));
        }
    }, [onSuccessFn, onErrorFn]);

    const startTokenAutoRefresh = useCallback((interval: number) => {
        stopTokenAutoRefresh();
        fetchAndRefreshToken();
        refreshIntervalRef.current = window.setInterval(fetchAndRefreshToken, interval);
    }, [stopTokenAutoRefresh, fetchAndRefreshToken]);

    const register = useCallback(async (setAuthState: SetAuthState, formData: SignupBody) => {
        try {
            await fetchSignup(formData);
            setAuthState({page: AuthPages.ACTIVATION, formData});
        } catch (error) {
            onErrorFn(normalizeError(error));
        }
    }, [onErrorFn]);

    const authenticate = useCallback(async (formData: LoginBody) => {
        try {
            onLoadFn();
            const data = await fetchLogin(formData);
            setRefreshToken(extractRefreshToken(data));
            onSuccessFn(data);
        } catch (error) {
            onErrorFn(normalizeError(error));
        }
    }, [onSuccessFn, onErrorFn, onLoadFn]);

    const signup = useCallback(async (formData: SignupBody) => {
        try {
            onLoadFn();
            await fetchSignup(formData);
            onSuccessFn();
        } catch (error) {
            onErrorFn(normalizeError(error));
        }
    }, [onSuccessFn, onErrorFn, onLoadFn]);

    const acitvate = useCallback(async (code: string) => {
        try {
            onLoadFn();
            await fetchActivation(code);
            onSuccessFn();
        } catch (error) {
            onErrorFn(normalizeError(error));
        }
    }, [onSuccessFn, onErrorFn, onLoadFn]);

    const signout = useCallback(async () => {
        stopTokenAutoRefresh();
        try {
            const refreshToken = validateRefreshToken(getRefreshToken());
            await fetchLogout(refreshToken);
            clearAuthTokens();
            onSuccessFn();
        } catch (error) {
            clearAuthTokens();
            onErrorFn(normalizeError(error));
        }
    }, [stopTokenAutoRefresh, onSuccessFn, onErrorFn]);

    const loadAccessToken = useCallback(() => {
        startTokenAutoRefresh(refreshInterval);
    }, [refreshInterval, startTokenAutoRefresh]);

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
