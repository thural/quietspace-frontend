import { jest } from '@jest/globals';

let createSignoutService;

beforeAll(async () => {
    jest.unstable_mockModule('@/services/hook/auth/authActionsService.js', () => ({
        signout: jest.fn(),
    }));
    jest.unstable_mockModule('@/services/hook/auth/tokenRefreshService.js', () => ({
        tokenRefreshService: jest.fn(() => ({
            stopTokenAutoRefresh: jest.fn(),
        })),
    }));
    jest.unstable_mockModule('@/modules/store/stores.js', () => {
        const mockResetAuthData = jest.fn();
        const mockSetIsAuthenticated = jest.fn();
        return {
            useAuthStore: {
                getState: jest.fn(() => ({
                    resetAuthData: mockResetAuthData,
                    setIsAuthenticated: mockSetIsAuthenticated,
                })),
            },
        };
    });
    jest.unstable_mockModule('@/modules/cache', () => ({
        clearQueryCache: jest.fn(),
    }));
    jest.unstable_mockModule('@/modules/router/index.js', () => ({
        RouterService: {
            navigatePath: jest.fn(),
        },
    }));

    const mod = await import('@/services/hook/auth/signoutService.js');
    createSignoutService = mod.createSignoutService;
});

describe('signoutService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('calls signout and navigates to login on success', async () => {
        const { signout } = await import('@/services/hook/auth/authActionsService.js');
        signout.mockResolvedValue({ success: true });

        createSignoutService();

        // Wait for async execution
        await new Promise(resolve => setTimeout(resolve, 10));

        expect(signout).toHaveBeenCalled();
    });

    it('stops token auto refresh on execute', async () => {
        const { tokenRefreshService } = await import('@/services/hook/auth/tokenRefreshService.js');
        const { signout } = await import('@/services/hook/auth/authActionsService.js');
        signout.mockResolvedValue({ success: true });

        createSignoutService();

        await new Promise(resolve => setTimeout(resolve, 10));

        expect(tokenRefreshService).toHaveBeenCalled();
    });

    it('resets auth data on success', async () => {
        const { signout } = await import('@/services/hook/auth/authActionsService.js');
        const { useAuthStore } = await import('@/modules/store/stores.js');
        signout.mockResolvedValue({ success: true });

        createSignoutService();

        await new Promise(resolve => setTimeout(resolve, 10));

        expect(useAuthStore.getState().resetAuthData).toHaveBeenCalled();
        expect(useAuthStore.getState().setIsAuthenticated).toHaveBeenCalledWith(false);
    });

    it('clears query cache on success', async () => {
        const { signout } = await import('@/services/hook/auth/authActionsService.js');
        const { clearQueryCache } = await import('@/modules/cache');
        signout.mockResolvedValue({ success: true });

        createSignoutService();

        await new Promise(resolve => setTimeout(resolve, 10));

        expect(clearQueryCache).toHaveBeenCalled();
    });

    it('navigates to login on success', async () => {
        const { signout } = await import('@/services/hook/auth/authActionsService.js');
        const { RouterService } = await import('@/modules/router/index.js');
        signout.mockResolvedValue({ success: true });

        createSignoutService();

        await new Promise(resolve => setTimeout(resolve, 10));

        expect(RouterService.navigatePath).toHaveBeenCalledWith('/login');
    });

    it('handles signout failure', async () => {
        const { signout } = await import('@/services/hook/auth/authActionsService.js');
        signout.mockResolvedValue({ success: false, error: new Error('signout failed') });

        const result = createSignoutService();

        await new Promise(resolve => setTimeout(resolve, 10));

        expect(result.isError).toBe(true);
    });
});
