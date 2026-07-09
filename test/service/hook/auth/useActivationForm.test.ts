jest.mock('@/utils/jwtAuthUtils', () => ({
    createTokenRefreshManager: jest.fn(),
    activateUser: jest.fn(),
    registerUser: jest.fn(),
    authenticateUser: jest.fn(),
    signupUser: jest.fn(),
    signoutUser: jest.fn(),
    getAccessToken: jest.fn(),
}));

jest.mock('@/services/hook/common/useTimer', () => ({
    useTimer: jest.fn(),
    resetTimer: jest.fn(),
}));

jest.mock('@/api/requests/authRequests', () => ({
    fetchResendCode: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useActivationForm } from '@/services/hook/auth/useActivationForm';
import { activateUser } from '@/utils/jwtAuthUtils';
import { useTimer } from '@/services/hook/common/useTimer';
import { fetchResendCode } from '@/api/requests/authRequests';
import { AuthPages } from '@/types/authTypes';

const mockActivateUser = activateUser as jest.Mock;
const mockUseTimer = useTimer as jest.Mock;
const mockFetchResendCode = fetchResendCode as jest.Mock;

describe('useActivationForm', () => {
    const resetTimer = jest.fn();
    const setAuthState = jest.fn();
    const authState = {
        page: AuthPages.ACTIVATION as const,
        formData: { email: 'test@example.com' },
    };

    beforeEach(() => {
        jest.clearAllMocks();
        jest.spyOn(window, 'alert').mockImplementation(() => {});
        const { createTokenRefreshManager } = require('@/utils/jwtAuthUtils');
        createTokenRefreshManager.mockReturnValue({
            stopTokenAutoRefresh: jest.fn(),
            startTokenAutoRefresh: jest.fn(),
        });
        mockUseTimer.mockReturnValue({ resetTimer, hasTimeOut: false, seconds: 100, minutes: 15 });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should initialize with default state', () => {
        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        expect(result.current.formData).toEqual({ activationCode: '' });
        expect(result.current.tokenTimer).toBeDefined();
        expect(result.current.tokenTimer.resetTimer).toBe(resetTimer);
        expect(result.current.authState).toBe(authState);
    });

    it('should call activateUser on handleSubmit', () => {
        mockActivateUser.mockResolvedValue(undefined);
        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        act(() => {
            result.current.handleChange('123456');
        });

        act(() => {
            result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(mockActivateUser).toHaveBeenCalledWith(
            expect.objectContaining({ code: '123456' })
        );
    });

    it('should navigate to LOGIN on activation success', async () => {
        mockActivateUser.mockImplementation(async ({ onSuccessFn }) => {
            onSuccessFn();
        });

        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        await act(async () => {
            await result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(setAuthState).toHaveBeenCalledWith({
            ...authState,
            page: AuthPages.LOGIN,
        });
    });

    it('should log error on activation failure', async () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
        mockActivateUser.mockImplementation(async ({ onErrorFn }) => {
            onErrorFn(new Error('activation failed'));
        });

        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        await act(async () => {
            await result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(consoleSpy).toHaveBeenCalledWith('error on account activation:', 'activation failed');
        consoleSpy.mockRestore();
    });

    it('should resend code and reset timer on handleResendCode', () => {
        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        act(() => {
            result.current.handleResendCode();
        });

        expect(mockFetchResendCode).toHaveBeenCalledWith('test@example.com');
        expect(resetTimer).toHaveBeenCalled();
    });

    it('should update activation code on handleChange', () => {
        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        act(() => {
            result.current.handleChange('654321');
        });

        expect(result.current.formData.activationCode).toBe('654321');
    });
});
