jest.mock('@/services/hook/auth/useJwtAuth', () => ({
    __esModule: true,
    default: jest.fn(),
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
import useJwtAuth from '@/services/hook/auth/useJwtAuth';
import { useTimer } from '@/services/hook/common/useTimer';
import { fetchResendCode } from '@/api/requests/authRequests';
import { AuthPages } from '@/types/authTypes';

const mockUseJwtAuth = useJwtAuth as jest.Mock;
const mockUseTimer = useTimer as jest.Mock;
const mockFetchResendCode = fetchResendCode as jest.Mock;

describe('useActivationForm', () => {
    const acitvate = jest.fn();
    const resetTimer = jest.fn();
    const setAuthState = jest.fn();
    const authState = {
        page: AuthPages.ACTIVATION as const,
        formData: { email: 'test@example.com' },
    };

    beforeEach(() => {
        jest.clearAllMocks();
        jest.spyOn(window, 'alert').mockImplementation(() => {});
        mockUseJwtAuth.mockReturnValue({ acitvate });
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

    it('should call acitvate on handleSubmit', () => {
        const { result } = renderHook(() => useActivationForm({ setAuthState, authState }));

        act(() => {
            result.current.handleChange('123456');
        });

        act(() => {
            result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(acitvate).toHaveBeenCalledWith('123456');
    });

    it('should call onSuccessFn and navigate to LOGIN on activation success', () => {
        let capturedOnSuccessFn: () => void;
        mockUseJwtAuth.mockImplementation(({ onSuccessFn }: any) => {
            capturedOnSuccessFn = onSuccessFn;
            return { acitvate };
        });

        renderHook(() => useActivationForm({ setAuthState, authState }));

        act(() => {
            capturedOnSuccessFn!();
        });

        expect(setAuthState).toHaveBeenCalledWith({
            ...authState,
            page: AuthPages.LOGIN,
        });
    });

    it('should log error on activation failure', () => {
        let capturedOnErrorFn: (error: Error) => void;
        mockUseJwtAuth.mockImplementation(({ onErrorFn }: any) => {
            capturedOnErrorFn = onErrorFn;
            return { acitvate };
        });

        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
        renderHook(() => useActivationForm({ setAuthState, authState }));

        act(() => {
            capturedOnErrorFn!(new Error('activation failed'));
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
