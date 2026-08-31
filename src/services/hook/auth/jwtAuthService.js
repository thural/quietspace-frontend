import {tokenRefreshService} from './tokenRefreshService';
import {authenticate, signup, activate, signout} from './authActionsService';

const jwtAuthService = (refreshInterval) => {
    const tokenRefresh = tokenRefreshService(refreshInterval);

    return {
        ...tokenRefresh,
        authenticate,
        signup,
        activate,
        signout,
    };
};

export { jwtAuthService };
