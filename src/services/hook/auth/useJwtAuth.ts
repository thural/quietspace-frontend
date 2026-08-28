import useTokenRefresh from './useTokenRefresh';
import useAuthActions from './useAuthActions';

const useJwtAuth = (refreshInterval?: number) => {
    const tokenRefresh = useTokenRefresh(refreshInterval);
    const authActions = useAuthActions();

    return {
        ...tokenRefresh,
        ...authActions,
    };
};

export default useJwtAuth;
