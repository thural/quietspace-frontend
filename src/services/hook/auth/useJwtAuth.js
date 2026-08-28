import {useTokenRefresh} from './useTokenRefresh';
import {authenticate, signup, activate, signout} from './useAuthActions';

const useJwtAuth = (refreshInterval) => {
    const tokenRefresh = useTokenRefresh(refreshInterval);

    return {
        ...tokenRefresh,
        authenticate,
        signup,
        activate,
        signout,
    };
};

export { useJwtAuth };
