jest.mock('@/utils/jwtAuthUtils', () => ({
    createTokenRefreshManager: jest.fn(),
    authenticateUser: jest.fn(),
    registerUser: jest.fn(),
    signupUser: jest.fn(),
    activateUser: jest.fn(),
    signoutUser: jest.fn(),
    getAccessToken: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
    useNavigate: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useLoginForm } from '@/services/hook/auth/useLoginForm';
import { authenticateUser } from '@/utils/jwtAuthUtils';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/services/store/zustand';
import { AuthPages } from '@/types/authTypes';

const mockAuthenticateUser = authenticateUser as jest.Mock;
const mockUseNavigate = useNavigate as jest.Mock;
const mockUseAuthStore = useAuthStore as unknown as jest.Mock;

describe('useLoginForm', () => {
    const navigate = jest.fn();
    const setAuthData = jest.fn();
    const resetAuthData = jest.fn();
    const setIsAuthenticated = jest.fn();
    const setAuthState = jest.fn();
    const authState = { page: AuthPages.LOGIN as const, formData: { email: '', password: '' } };

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseNavigate.mockReturnValue(navigate);
        mockUseAuthStore.mockReturnValue({ setAuthData, resetAuthData, setIsAuthenticated });
        const { createTokenRefreshManager } = require('@/utils/jwtAuthUtils');
        createTokenRefreshManager.mockReturnValue({
            stopTokenAutoRefresh: jest.fn(),
            startTokenAutoRefresh: jest.fn(),
        });
    });

    it('should initialize with default form state', () => {
        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        expect(result.current.formData).toEqual({ email: '', password: '' });
        expect(result.current.isAuthenticating).toBe(false);
        expect(result.current.isError).toBe(false);
        expect(result.current.error).toBeNull();
    });

    it('should update formData on handleFormChange', () => {
        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            result.current.handleFormChange({
                target: { name: 'email', value: 'test@test.com' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.formData.email).toBe('test@test.com');
    });

    it('should call authenticateUser on handleLoginForm', () => {
        mockAuthenticateUser.mockResolvedValue(undefined);
        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            result.current.handleFormChange({
                target: { name: 'email', value: 'user@test.com' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        act(() => {
            result.current.handleLoginForm({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(mockAuthenticateUser).toHaveBeenCalledWith(
            expect.objectContaining({
                formData: { username: 'user@test.com', password: '' },
            })
        );
    });

    it('should navigate to signup on handleSignupBtn', () => {
        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            result.current.handleSignupBtn();
        });

        expect(setAuthState).toHaveBeenCalledWith({
            page: AuthPages.SIGNUP,
            formData: { email: '', password: '' },
        });
    });

    it('should update state through full authenticate flow on success', async () => {
        mockAuthenticateUser.mockImplementation(async ({ onLoadFn, onSuccessFn }) => {
            onLoadFn();
            onSuccessFn({ id: '1', message: 'ok', accessToken: 'token', userId: 'u1' });
        });

        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            result.current.handleFormChange({
                target: { name: 'email', value: 'user@test.com' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        await act(async () => {
            await result.current.handleLoginForm({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(setIsAuthenticated).toHaveBeenCalledWith(true);
        expect(setAuthData).toHaveBeenCalledWith(
            { id: '1', message: 'ok', accessToken: 'token', userId: 'u1' }
        );
        expect(navigate).toHaveBeenCalledWith('/');
        expect(result.current.isAuthenticating).toBe(false);
    });

    it('should set error state on authenticate failure', async () => {
        mockAuthenticateUser.mockImplementation(async ({ onLoadFn, onErrorFn }) => {
            onLoadFn();
            onErrorFn(new Error('auth failed'));
        });

        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        await act(async () => {
            await result.current.handleLoginForm({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(resetAuthData).toHaveBeenCalled();
        expect(result.current.isError).toBe(true);
        expect(result.current.error).toEqual(new Error('auth failed'));
        expect(result.current.isAuthenticating).toBe(false);
    });

    it('should sync formData from authState.formData on mount', () => {
        const authStateWithData = {
            page: AuthPages.LOGIN as const,
            formData: { email: 'prefilled@test.com', password: 'pass123' },
        };

        const { result } = renderHook(() => useLoginForm({ setAuthState, authState: authStateWithData }));

        expect(result.current.formData.email).toBe('prefilled@test.com');
    });
});
