import { useAuthStore, useThemeStore, viewStore, useChatStore, useSocketStore } from '@/services/store/zustand';

describe('zustand stores', () => {
    beforeEach(() => {
        useAuthStore.setState({
            isAuthenticated: false,
            isLoading: false,
            isError: false,
            error: null,
            data: { id: '', message: '', accessToken: '', userId: '' },
            isActivationStage: false,
        });
    });

    describe('useAuthStore', () => {
        it('should initialize with default state', () => {
            const state = useAuthStore.getState();
            expect(state.isAuthenticated).toBe(false);
            expect(state.isLoading).toBe(false);
            expect(state.isError).toBe(false);
            expect(state.error).toBeNull();
        });

        it('should set auth data', () => {
            useAuthStore.getState().setAuthData({ id: '1', message: 'ok', accessToken: 'token', userId: 'u1' });
            expect(useAuthStore.getState().data).toEqual({ id: '1', message: 'ok', accessToken: 'token', userId: 'u1' });
        });

        it('should reset auth data', () => {
            useAuthStore.getState().setAuthData({ id: '1', message: 'ok', accessToken: 'token', userId: 'u1' });
            useAuthStore.getState().resetAuthData();
            expect(useAuthStore.getState().data).toEqual({ id: '', message: '', accessToken: '', userId: '' });
        });

        it('should setIsAuthenticated', () => {
            useAuthStore.getState().setIsAuthenticated(true);
            expect(useAuthStore.getState().isAuthenticated).toBe(true);
        });

        it('should set error', () => {
            const error = new Error('test error');
            useAuthStore.getState().setError(error);
            expect(useAuthStore.getState().error).toBe(error);
        });

        it('should set loading state', () => {
            useAuthStore.getState().setIsLoading(true);
            expect(useAuthStore.getState().isLoading).toBe(true);
        });
    });

    describe('useThemeStore', () => {
        it('should initialize with false', () => {
            expect(useThemeStore.getState().data).toBe(false);
        });

        it('should set theme', () => {
            useThemeStore.getState().setThemeStore(true);
            expect(useThemeStore.getState().data).toBe(true);
        });
    });

    describe('viewStore', () => {
        it('should initialize with all views closed', () => {
            const state = viewStore.getState().data;
            expect(state.overlay).toBe(false);
            expect(state.createPost).toBe(false);
            expect(state.editPost).toBe(false);
            expect(state.followings).toBe(false);
            expect(state.followers).toBe(false);
        });

        it('should update view data', () => {
            viewStore.getState().setViewData({ createPost: true });
            expect(viewStore.getState().data.createPost).toBe(true);
        });
    });

    describe('useChatStore', () => {
        it('should initialize with default state', () => {
            const state = useChatStore.getState();
            expect(state.data.activeChatId).toBeNull();
            expect(state.isLoading).toBe(false);
            expect(state.isError).toBe(false);
        });

        it('should set active chat id', () => {
            useChatStore.getState().setActiveChatId('chat-1');
            expect(useChatStore.getState().data.activeChatId).toBe('chat-1');
        });
    });

    describe('useSocketStore', () => {
        it('should initialize with empty context', () => {
            expect(useSocketStore.getState().clientContext).toEqual({});
        });

        it('should set client context', () => {
            useSocketStore.getState().setClientContext({ socket: null, isConnected: true });
            expect(useSocketStore.getState().clientContext).toEqual({ socket: null, isConnected: true });
        });

        it('should reset client context', () => {
            useSocketStore.getState().setClientContext({ socket: null, isConnected: true });
            useSocketStore.getState().resetClientContext();
            expect(useSocketStore.getState().clientContext).toEqual({});
        });
    });
});
