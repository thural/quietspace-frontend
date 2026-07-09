jest.mock('@/utils/jwtAuthUtils');

import { renderHook } from '@testing-library/react';
import useJwtAuth from '@/services/hook/auth/useJwtAuth';
import {
    createTokenRefreshManager,
    registerUser,
    authenticateUser,
    signupUser,
    activateUser,
    signoutUser,
} from '@/utils/jwtAuthUtils';

const mockCreateTokenRefreshManager = createTokenRefreshManager as jest.Mock;
const mockRegisterUser = registerUser as jest.Mock;
const mockAuthenticateUser = authenticateUser as jest.Mock;
const mockSignupUser = signupUser as jest.Mock;
const mockActivateUser = activateUser as jest.Mock;
const mockSignoutUser = signoutUser as jest.Mock;

describe('useJwtAuth', () => {
    const mockStopTokenAutoRefresh = jest.fn();
    const mockStartTokenAutoRefresh = jest.fn();

    const onSuccessFn = jest.fn();
    const onErrorFn = jest.fn();
    const onLoadFn = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockCreateTokenRefreshManager.mockReturnValue({
            stopTokenAutoRefresh: mockStopTokenAutoRefresh,
            startTokenAutoRefresh: mockStartTokenAutoRefresh,
        });
    });

    it('should return all auth action callbacks', () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        expect(result.current.loadAccessToken).toBeDefined();
        expect(result.current.signup).toBeDefined();
        expect(result.current.acitvate).toBeDefined();
        expect(result.current.signout).toBeDefined();
        expect(result.current.authenticate).toBeDefined();
        expect(result.current.register).toBeDefined();
    });

    it('should call registerUser when register is invoked', async () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        const setAuthState = jest.fn();
        const formData = { username: 'test', email: 'test@test.com', password: 'pass', firstname: 't', lastname: 't', confirmPassword: 'pass' };
        await result.current.register(setAuthState as any, formData);

        expect(mockRegisterUser).toHaveBeenCalledWith({
            setAuthState,
            formData,
            onErrorFn,
        });
    });

    it('should call authenticateUser when authenticate is invoked', async () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        const formData = { username: 'test@test.com', password: 'pass' };
        await result.current.authenticate(formData);

        expect(mockAuthenticateUser).toHaveBeenCalledWith({
            formData,
            onSuccessFn,
            onErrorFn,
            onLoadFn,
        });
    });

    it('should call signupUser when signup is invoked', async () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        const formData = { username: 'test', email: 'test@test.com', password: 'pass', firstname: 't', lastname: 't', confirmPassword: 'pass' };
        await result.current.signup(formData);

        expect(mockSignupUser).toHaveBeenCalledWith({
            formData,
            onSuccessFn,
            onErrorFn,
            onLoadFn,
        });
    });

    it('should call activateUser when acitvate is invoked', async () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        await result.current.acitvate('code123');

        expect(mockActivateUser).toHaveBeenCalledWith({
            code: 'code123',
            onSuccessFn,
            onErrorFn,
            onLoadFn,
        });
    });

    it('should call signoutUser and stop token refresh when signout is invoked', async () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        await result.current.signout();

        expect(mockStopTokenAutoRefresh).toHaveBeenCalled();
        expect(mockSignoutUser).toHaveBeenCalledWith({
            onSuccessFn,
            onErrorFn,
            onLoadFn,
        });
    });

    it('should call startTokenAutoRefresh when loadAccessToken is invoked', () => {
        const { result } = renderHook(() =>
            useJwtAuth({ refreshInterval: 500000, onSuccessFn, onErrorFn, onLoadFn })
        );

        result.current.loadAccessToken();

        expect(mockStartTokenAutoRefresh).toHaveBeenCalledWith({
            refreshInterval: 500000,
            onSuccessFn,
            onErrorFn: expect.any(Function),
        });
    });

    it('should stop token refresh on loadAccessToken error', () => {
        const { result } = renderHook(() =>
            useJwtAuth({ onSuccessFn, onErrorFn, onLoadFn })
        );

        result.current.loadAccessToken();

        const callArgs = mockStartTokenAutoRefresh.mock.calls[0][0];
        callArgs.onErrorFn(new Error('refresh failed'));

        expect(mockStopTokenAutoRefresh).toHaveBeenCalled();
        expect(onErrorFn).toHaveBeenCalledWith(new Error('refresh failed'));
    });

    it('should use default callbacks when none provided', () => {
        const { result } = renderHook(() => useJwtAuth({} as any));

        expect(result.current.authenticate).toBeDefined();
        expect(result.current.signup).toBeDefined();
        expect(result.current.register).toBeDefined();
        expect(result.current.acitvate).toBeDefined();
        expect(result.current.signout).toBeDefined();
        expect(result.current.loadAccessToken).toBeDefined();
    });
});
