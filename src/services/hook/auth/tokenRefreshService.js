import {validateRefreshToken} from '@/utils/jwtAuthUtils';
import {fetchAccessToken} from '@/api/requests/authRequests';
import {getRefreshToken} from '@/utils/authStoreUtils';
import {useAuthStore} from '@/services/store/zustand';
import {toResult} from '@/utils/resultUtils';

const tokenRefreshService = (refreshInterval = 490000) => {
    let refreshIntervalId = 0;

    const stopTokenAutoRefresh = () => {
        if (refreshIntervalId) {
            window.clearInterval(refreshIntervalId);
            refreshIntervalId = 0;
        }
        useAuthStore.setState({ isLoading: false });
    };

    const fetchAndRefreshToken = async () => {
        const refreshToken = validateRefreshToken(getRefreshToken());
        const result = await toResult(() => fetchAccessToken(refreshToken));

        if (result.success) {
            useAuthStore.setState({
                error: null,
                data: result.data,
            });
        } else {
            useAuthStore.setState({ error: result.error });
        }
    };

    const startTokenAutoRefresh = (interval) => {
        stopTokenAutoRefresh();
        useAuthStore.setState({ isLoading: true });
        fetchAndRefreshToken();
        refreshIntervalId = window.setInterval(fetchAndRefreshToken, interval);
    };

    const loadAccessToken = () => {
        startTokenAutoRefresh(refreshInterval);
    };

    return {
        loadAccessToken,
        stopTokenAutoRefresh,
        get isTokenRefreshing() {
            return useAuthStore.getState().isLoading;
        },
        get tokenRefreshError() {
            return useAuthStore.getState().error;
        },
        get lastTokenRefreshData() {
            return useAuthStore.getState().data;
        },
    };
};

export { tokenRefreshService };
