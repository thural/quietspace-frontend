jest.mock('@/services/hook/auth/useJwtAuth', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useSignupForm } from '@/services/hook/auth/useSignupForm';
import useJwtAuth from '@/services/hook/auth/useJwtAuth';
import { AuthPages } from '@/types/authTypes';

const mockUseJwtAuth = useJwtAuth as jest.Mock;

describe('useSignupForm', () => {
    const signup = jest.fn();
    const setAuthState = jest.fn();
    const authState = {
        page: AuthPages.SIGNUP as const,
        formData: { username: '', email: '', password: '', firstname: '', lastname: '', confirmPassword: '' },
    };

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseJwtAuth.mockReturnValue({ signup });
    });

    it('should initialize with default state', () => {
        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        expect(result.current.isLoading).toBe(false);
        expect(result.current.isError).toBe(false);
        expect(result.current.error).toBeNull();
        expect(result.current.formData).toEqual({
            username: '', firstname: '', lastname: '', email: '', password: '', confirmPassword: '',
        });
    });

    it('should update formData on handleChange', () => {
        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            result.current.handleChange({
                target: { name: 'email', value: 'test@test.com' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.formData.email).toBe('test@test.com');
    });

    it('should call signup on handleSubmit when passwords match', () => {
        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            result.current.handleChange({
                target: { name: 'password', value: 'samepass' },
            } as React.ChangeEvent<HTMLInputElement>);
        });
        act(() => {
            result.current.handleChange({
                target: { name: 'confirmPassword', value: 'samepass' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        act(() => {
            result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as SubmitEvent);
        });

        expect(signup).toHaveBeenCalledWith(expect.objectContaining({ password: 'samepass', confirmPassword: 'samepass' }));
    });

    it('should not call signup when passwords do not match', () => {
        const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            result.current.handleChange({
                target: { name: 'password', value: 'pass1' },
            } as React.ChangeEvent<HTMLInputElement>);
        });
        act(() => {
            result.current.handleChange({
                target: { name: 'confirmPassword', value: 'pass2' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        act(() => {
            result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as SubmitEvent);
        });

        expect(signup).not.toHaveBeenCalled();
        expect(alertSpy).toHaveBeenCalledWith("Passwords don't match, please try again");
        alertSpy.mockRestore();
    });

    it('should navigate to login on handleLoginClick', () => {
        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            result.current.handleLoginClick();
        });

        expect(setAuthState).toHaveBeenCalledWith({
            page: AuthPages.LOGIN,
            formData: authState.formData,
        });
    });

    it('should set isLoading on onLoadFn', () => {
        let capturedOnLoadFn: () => void;
        mockUseJwtAuth.mockImplementation(({ onLoadFn }: any) => {
            capturedOnLoadFn = onLoadFn;
            return { signup };
        });

        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            capturedOnLoadFn!();
        });

        expect(result.current.isLoading).toBe(true);
    });

    it('should set auth state on onSuccessFn', () => {
        let capturedOnSuccessFn: () => void;
        mockUseJwtAuth.mockImplementation(({ onSuccessFn }: any) => {
            capturedOnSuccessFn = onSuccessFn;
            return { signup };
        });

        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            capturedOnSuccessFn!();
        });

        expect(result.current.isLoading).toBe(false);
        expect(setAuthState).toHaveBeenCalledWith({
            page: AuthPages.ACTIVATION,
            formData: authState.formData,
        });
    });

    it('should set error state on onErrorFn', () => {
        let capturedOnErrorFn: (error: Error) => void;
        mockUseJwtAuth.mockImplementation(({ onErrorFn }: any) => {
            capturedOnErrorFn = onErrorFn;
            return { signup };
        });

        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            capturedOnErrorFn!(new Error('signup failed'));
        });

        expect(result.current.isLoading).toBe(false);
        expect(result.current.isError).toBe(true);
        expect(result.current.error).toEqual(new Error('signup failed'));
    });

    it('should sync formData from authState on mount', () => {
        const formAuthState = {
            page: AuthPages.SIGNUP as const,
            formData: { username: 'pre', email: 'pre@test.com', password: 'pass', firstname: 'f', lastname: 'l', confirmPassword: 'pass' },
        };

        const { result } = renderHook(() => useSignupForm(setAuthState, formAuthState));

        expect(result.current.formData.email).toBe('pre@test.com');
    });
});
