import {validateRefreshToken} from '@/utils/jwtAuthUtils';
import {useCallback, useEffect, useRef, useState} from 'react';
import {fetchAccessToken} from '@/api/requests/authRequests';
import {getRefreshToken} from '@/utils/authStoreUtils';
import {AuthResponse} from '@/api/schemas/auth';
import {toResult} from '@/utils/resultUtils';

interface UseTokenRefreshReturn {
    loadAccessToken: () => void;
    stopTokenAutoRefresh: () => void;
    isTokenRefreshing: boolean;
    tokenRefreshError: Error | null;
    lastTokenRefreshData: AuthResponse | null;
}

const useTokenRefresh = (refreshInterval: number = 490000): UseTokenRefreshReturn => {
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

    const fetchAndRefreshToken = useCallback(async () => {
        const refreshToken = validateRefreshToken(getRefreshToken());
        const result = await toResult(() => fetchAccessToken(refreshToken));

        if (result.success) {
            setTokenRefreshError(null);
            setLastTokenRefreshData(result.data!);
        } else {
            setTokenRefreshError(result.error!);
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

    const loadAccessToken = useCallback(() => {
        startTokenAutoRefresh(refreshInterval);
    }, [refreshInterval, startTokenAutoRefresh]);

    return {
        loadAccessToken,
        stopTokenAutoRefresh,
        isTokenRefreshing,
        tokenRefreshError,
        lastTokenRefreshData,
    };
};

export default useTokenRefresh;
