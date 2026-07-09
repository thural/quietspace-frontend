jest.mock('@/utils/jwtAuthUtils', () => ({
    createTokenRefreshManager: jest.fn(),
    signupUser: jest.fn(),
    registerUser: jest.fn(),
    authenticateUser: jest.fn(),
    activateUser: jest.fn(),
    signoutUser: jest.fn(),
    getAccessToken: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useSignupForm } from '@/services/hook/auth/useSignupForm';
import { signupUser } from '@/utils/jwtAuthUtils';
import { AuthPages } from '@/types/authTypes';

const mockSignupUser = signupUser as jest.Mock;

describe('useSignupForm', () => {
    const setAuthState = jest.fn();
    const authState = {
        page: AuthPages.SIGNUP as const,
        formData: { username: '', email: '', password: '', firstname: '', lastname: '', confirmPassword: '' },
    };

    beforeEach(() => {
        jest.clearAllMocks();
        const { createTokenRefreshManager } = require('@/utils/jwtAuthUtils');
        createTokenRefreshManager.mockReturnValue({
            stopTokenAutoRefresh: jest.fn(),
            startTokenAutoRefresh: jest.fn(),
        });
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

    it('should call signupUser on handleSubmit when passwords match', () => {
        mockSignupUser.mockResolvedValue(undefined);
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

        expect(mockSignupUser).toHaveBeenCalledWith(
            expect.objectContaining({
                formData: expect.objectContaining({ password: 'samepass', confirmPassword: 'samepass' }),
            })
        );
    });

    it('should not call signupUser when passwords do not match', () => {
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

        expect(mockSignupUser).not.toHaveBeenCalled();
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

    it('should set auth state on signup success', async () => {
        mockSignupUser.mockImplementation(async ({ onLoadFn, onSuccessFn }) => {
            onLoadFn();
            onSuccessFn();
        });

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

        await act(async () => {
            await result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as SubmitEvent);
        });

        expect(setAuthState).toHaveBeenCalledWith({
            page: AuthPages.ACTIVATION,
            formData: expect.objectContaining({ password: 'samepass', confirmPassword: 'samepass' }),
        });
        expect(result.current.isLoading).toBe(false);
    });

    it('should set error state on signup failure', async () => {
        mockSignupUser.mockImplementation(async ({ onLoadFn, onErrorFn }) => {
            onLoadFn();
            onErrorFn(new Error('signup failed'));
        });

        const { result } = renderHook(() => useSignupForm(setAuthState, authState));

        act(() => {
            result.current.handleChange({
                target: { name: 'password', value: 'p' },
            } as React.ChangeEvent<HTMLInputElement>);
        });
        act(() => {
            result.current.handleChange({
                target: { name: 'confirmPassword', value: 'p' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        await act(async () => {
            await result.current.handleSubmit({ preventDefault: jest.fn() } as unknown as SubmitEvent);
        });

        expect(result.current.isError).toBe(true);
        expect(result.current.error).toEqual(new Error('signup failed'));
        expect(result.current.isLoading).toBe(false);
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
