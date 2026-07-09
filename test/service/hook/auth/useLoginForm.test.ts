jest.mock('@/services/hook/auth/useJwtAuth', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
    useNavigate: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useLoginForm } from '@/services/hook/auth/useLoginForm';
import useJwtAuth from '@/services/hook/auth/useJwtAuth';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/services/store/zustand';
import { AuthPages } from '@/types/authTypes';

const mockUseJwtAuth = useJwtAuth as jest.Mock;
const mockUseNavigate = useNavigate as jest.Mock;
const mockUseAuthStore = useAuthStore as unknown as jest.Mock;

describe('useLoginForm', () => {
    const navigate = jest.fn();
    const setAuthData = jest.fn();
    const resetAuthData = jest.fn();
    const setIsAuthenticated = jest.fn();
    const authenticate = jest.fn();

    const setAuthState = jest.fn();
    const authState = { page: AuthPages.LOGIN as const, formData: { email: '', password: '' } };

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseNavigate.mockReturnValue(navigate);
        mockUseAuthStore.mockReturnValue({ setAuthData, resetAuthData, setIsAuthenticated });
        mockUseJwtAuth.mockReturnValue({ authenticate });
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

    it('should call authenticate on handleLoginForm', () => {
        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            result.current.handleFormChange({
                target: { name: 'email', value: 'user@test.com' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        act(() => {
            result.current.handleLoginForm({ preventDefault: jest.fn() } as unknown as Event);
        });

        expect(authenticate).toHaveBeenCalledWith({
            username: 'user@test.com',
            password: '',
        });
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

    it('should set isAuthenticating true on onLoadFn', () => {
        let capturedOnLoadFn: () => void;
        mockUseJwtAuth.mockImplementation(({ onLoadFn }: any) => {
            capturedOnLoadFn = onLoadFn;
            return { authenticate };
        });

        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            capturedOnLoadFn!();
        });

        expect(result.current.isAuthenticating).toBe(true);
    });

    it('should set auth data and navigate on onSuccessFn', () => {
        let capturedOnSuccessFn: (data: any) => void;
        mockUseJwtAuth.mockImplementation(({ onSuccessFn }: any) => {
            capturedOnSuccessFn = onSuccessFn;
            return { authenticate };
        });

        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        const authResponse = { id: '1', message: 'ok', accessToken: 'token', userId: 'u1' };
        act(() => {
            capturedOnSuccessFn!(authResponse);
        });

        expect(result.current.isAuthenticating).toBe(false);
        expect(setIsAuthenticated).toHaveBeenCalledWith(true);
        expect(setAuthData).toHaveBeenCalledWith(authResponse);
        expect(navigate).toHaveBeenCalledWith('/');
    });

    it('should set error state on onErrorFn', () => {
        let capturedOnErrorFn: (error: Error) => void;
        mockUseJwtAuth.mockImplementation(({ onErrorFn }: any) => {
            capturedOnErrorFn = onErrorFn;
            return { authenticate };
        });

        const { result } = renderHook(() => useLoginForm({ setAuthState, authState }));

        act(() => {
            capturedOnErrorFn!(new Error('auth failed'));
        });

        expect(result.current.isAuthenticating).toBe(false);
        expect(resetAuthData).toHaveBeenCalled();
        expect(result.current.isError).toBe(true);
        expect(result.current.error).toEqual(new Error('auth failed'));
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
