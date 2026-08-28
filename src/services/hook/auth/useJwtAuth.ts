import {AuthPages, LoginBody, SetAuthState, SignupBody} from '@/types/authTypes';
import {
    normalizeError,
    validateRefreshToken,
    extractRefreshToken
} from '@/utils/jwtAuthUtils';
import {useCallback, useEffect, useRef, useState} from 'react';
import {
    fetchAccessToken,
    fetchActivation,
    fetchLogin,
    fetchLogout,
    fetchSignup
} from '@/api/requests/authRequests';
import {clearAuthTokens, getRefreshToken, setRefreshToken} from '@/utils/authStoreUtils';
import {AuthResult} from '@/utils/jwtAuthUtils';
import {AuthResponse} from '@/api/schemas/auth';

interface UseJwtAuthReturn {
    loadAccessToken: () => void;
    signup: (formData: SignupBody) => Promise<AuthResult>;
    activate: (code: string) => Promise<AuthResult>;
    signout: () => Promise<AuthResult>;
    authenticate: (formData: LoginBody) => Promise<AuthResult<AuthResponse>>;
    register: (setAuthState: SetAuthState, formData: SignupBody) => Promise<AuthResult>;
    isTokenRefreshing: boolean;
    tokenRefreshError: Error | null;
    lastTokenRefreshData: AuthResponse | null;
}

const useJwtAuth = (refreshInterval: number = 490000): UseJwtAuthReturn => {
    const refreshIntervalRef = useRef(0);
    const [isTokenRefreshing, setIsTokenRefreshing] = useState(false);
    const [tokenRefreshError, setTokenRefreshError] = useState<Error | null>(null);
    const [lastTokenRefreshData, setLastTokenRefreshData] = useState<AuthResponse | null>(null);

    const stopTokenAutoRefresh = useCallback(() => {
        if (refreshIntervalRef.current) {
            window.clearInterval(refreshIntervalRef.current);
            refreshIntervalRef.current = 0;
        }
        setIsTokenRefreshing(false);
    }, []);

    const fetchAndRefreshToken = useCallback(async (): Promise<AuthResult> => {
        try {
            const refreshToken = validateRefreshToken(getRefreshToken());
            const data = await fetchAccessToken(refreshToken);
            setTokenRefreshError(null);
            setLastTokenRefreshData(data);
            return {success: true, data};
        } catch (error) {
            const err = normalizeError(error);
            setTokenRefreshError(err);
            return {success: false, error: err};
        }
    }, []);

    const startTokenAutoRefresh = useCallback((interval: number) => {
        stopTokenAutoRefresh();
        setIsTokenRefreshing(true);
        fetchAndRefreshToken();
        refreshIntervalRef.current = window.setInterval(fetchAndRefreshToken, interval);
    }, [stopTokenAutoRefresh, fetchAndRefreshToken]);

    useEffect(() => {
        return () => stopTokenAutoRefresh();
    }, [stopTokenAutoRefresh]);

    const register = useCallback(async (setAuthState: SetAuthState, formData: SignupBody): Promise<AuthResult> => {
        try {
            await fetchSignup(formData);
            setAuthState({page: AuthPages.ACTIVATION, formData});
            return {success: true};
        } catch (error) {
            return {success: false, error: normalizeError(error)};
        }
    }, []);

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
        stopTokenAutoRefresh();
        try {
            const refreshToken = validateRefreshToken(getRefreshToken());
            await fetchLogout(refreshToken);
            clearAuthTokens();
            return {success: true};
        } catch (error) {
            clearAuthTokens();
            return {success: false, error: normalizeError(error)};
        }
    }, [stopTokenAutoRefresh]);

    const loadAccessToken = useCallback(() => {
        startTokenAutoRefresh(refreshInterval);
    }, [refreshInterval, startTokenAutoRefresh]);

    return {
        loadAccessToken,
        signup,
        activate,
        signout,
        authenticate,
        register,
        isTokenRefreshing,
        tokenRefreshError,
        lastTokenRefreshData,
    };
};

export default useJwtAuth;
