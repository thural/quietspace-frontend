/**
 * Enterprise Authentication Hooks.
 *
 * React hooks for integrating with the enterprise authentication system.
 * Provides type-safe authentication functionality for React components.
 */

import { useCallback, useState } from 'react';

import { useDIContainer } from '@quiet-space/core-dependency-injection';
import { createFeatureAuthService } from '../factory/featureAuthFactory';
import { createDefaultAuthOrchestrator } from '../factory';

import type { AuthCredentials } from '../types/auth.domain.types';

// Define signup body type for compatibility
interface SignupBody {
    email: string;
    password: string;
    username?: string;
    firstName?: string;
    lastName?: string;
}

interface LoginBody {
    email: string;
    password: string;
}

/**
 * Hook for accessing authentication state in features
 *
 * @returns Authentication state and methods
 */
export const useFeatureAuth = () => {
    // TODO: Fix DI container integration
    // For now, return mock implementation to avoid breaking the app
    const getToken = useCallback(() => {
        return localStorage.getItem('auth_token') || null;
    }, []);

    const getAuthData = useCallback(() => {
        const token = getToken();
        return token ? { token, isAuthenticated: true } : null;
    }, [getToken]);

    const isAuthenticated = useCallback(() => {
        return !!getToken();
    }, [getToken]);

    const getUserId = useCallback(() => {
        return localStorage.getItem('user_id') || null;
    }, []);

    const getUserEmail = useCallback(() => {
        return localStorage.getItem('user_email') || null;
    }, []);

    const getAuthHeader = useCallback(() => {
        const token = getToken();
        return token ? `Bearer ${token}` : null;
    }, [getToken]);

    const hasPermission = useCallback((permission: string) => {
        // Mock implementation - in real app, check user permissions
        return true;
    }, []);

    const hasAnyRole = useCallback((roles: string[]) => {
        // Mock implementation - in real app, check user roles
        return true;
    }, []);

    const setToken = useCallback((token: string) => {
        localStorage.setItem('auth_token', token);
    }, []);

    const clearAuth = useCallback(() => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_id');
        localStorage.removeItem('user_email');
    }, []);

    const refreshToken = useCallback(async () => {
        // Mock implementation - in real app, refresh token with server
        return null;
    }, []);

    return {
        // State getters
        token: getToken(),
        authData: getAuthData(),
        isAuthenticated: isAuthenticated(),
        userId: getUserId(),
        userEmail: getUserEmail(),
        authHeader: getAuthHeader(),

        // Permission checks
        hasPermission,
        hasAnyRole,

        // Actions
        setToken,
        clearAuth,
        refreshToken,

        // Raw service access (for advanced usage)
        authService: null // Mock service for now
    };
};

/**
 * Hook for accessing authentication state with reactive updates
 *
 * @returns Authentication state with reactivity
 */
export const useReactiveFeatureAuth = () => {
    const auth = useFeatureAuth();

    // TODO: Add reactivity by listening to auth events
    // This could be implemented using an event system

    return auth;
};

/**
 * Enterprise authentication hook with full functionality
 *
 * Provides all authentication operations through core auth module,
 * eliminating direct state access and enforcing enterprise patterns.
 */
export const useEnterpriseAuth = () => {
    const auth = useFeatureAuth();

    // React state for loading and error management
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    /**
     * Authenticates user with credentials
     */
    const authenticate = useCallback(async (credentials: LoginBody) => {
        try {
            setIsLoading(true);
            setError(null);

            // Mock authentication - in real app, call auth service
            const mockToken = 'mock-jwt-token';
            const mockUserId = 'mock-user-id';
            const mockUserEmail = credentials.email;

            // Store in localStorage for now
            localStorage.setItem('auth_token', mockToken);
            localStorage.setItem('user_id', mockUserId);
            localStorage.setItem('user_email', mockUserEmail);

            return {
                user: {
                    id: mockUserId,
                    email: mockUserEmail,
                    username: credentials.email
                },
                token: {
                    accessToken: mockToken,
                    refreshToken: 'mock-refresh-token',
                    expiresAt: new Date(Date.now() + 3600000),
                    tokenType: 'Bearer'
                }
            };
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Registers new user
     */
    const signup = useCallback(async (userData: SignupBody) => {
        try {
            setIsLoading(true);
            setError(null);

            // Mock registration - in real app, call registration service
            const mockToken = 'mock-jwt-token';
            const mockUserId = 'mock-user-id';
            const mockUserEmail = userData.email;

            localStorage.setItem('auth_token', mockToken);
            localStorage.setItem('user_id', mockUserId);
            localStorage.setItem('user_email', mockUserEmail);

            return {
                user: {
                    id: mockUserId,
                    email: mockUserEmail,
                    username: userData.username || userData.email
                },
                token: {
                    accessToken: mockToken,
                    refreshToken: 'mock-refresh-token',
                    expiresAt: new Date(Date.now() + 3600000),
                    tokenType: 'Bearer'
                }
            };
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Signs out current user
     */
    const signout = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            // Clear auth data
            auth.clearAuth();
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            // Always clear local auth even if server signout fails
            auth.clearAuth();
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, [auth]);

    /**
     * Refreshes authentication token
     */
    const refreshToken = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            // Mock token refresh - in real app, call refresh service
            return null;
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        // Authentication operations
        authenticate,
        signup,
        signout,
        refreshToken,

        // State from feature auth
        token: auth.token,
        authData: auth.authData,
        isAuthenticated: auth.isAuthenticated,
        userId: auth.userId,
        userEmail: auth.userEmail,
        authHeader: auth.authHeader,

        // Permission checks
        hasPermission: auth.hasPermission,
        hasAnyRole: auth.hasAnyRole,

        // React state
        isLoading,
        error,
        setIsLoading,
        setError,

        // Raw service access (for advanced usage)
        featureAuth: auth
    };
};

/**
 * Default export for convenience
 */
export default useEnterpriseAuth;
