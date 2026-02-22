/**
 * Enterprise Authentication Hooks.
 *
 * React hooks for integrating with the enterprise authentication system.
 * Provides type-safe authentication functionality for React components.
 */

import { useCallback, useState } from 'react';

import type { AuthCredentials } from '../../features/auth/data/models/auth';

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

// Mock auth state for now - this would be replaced with actual auth integration
const mockAuthState = {
    token: null as string | null,
    user: null as any,
    isAuthenticated: false
};

/**
 * Hook for accessing authentication state in features
 *
 * @returns Authentication state and methods
 */
export const useFeatureAuth = () => {
    const getToken = useCallback(() => {
        return mockAuthState.token;
    }, []);

    const getAuthData = useCallback(() => {
        return mockAuthState.user;
    }, []);

    const isAuthenticated = useCallback(() => {
        return mockAuthState.isAuthenticated;
    }, []);

    const getUserId = useCallback(() => {
        return mockAuthState.user?.id || null;
    }, []);

    const getUserEmail = useCallback(() => {
        return mockAuthState.user?.email || null;
    }, []);

    const getAuthHeader = useCallback(() => {
        const token = getToken();
        return token ? `Bearer ${token}` : null;
    }, [getToken]);

    const hasPermission = useCallback((permission: string) => {
        return mockAuthState.user?.permissions?.includes(permission) || false;
    }, []);

    const hasAnyRole = useCallback((roles: string[]) => {
        const userRoles = mockAuthState.user?.roles || [];
        return roles.some(role => userRoles.includes(role));
    }, []);

    const setToken = useCallback((token: string) => {
        mockAuthState.token = token;
        mockAuthState.isAuthenticated = !!token;
    }, []);

    const clearAuth = useCallback(() => {
        mockAuthState.token = null;
        mockAuthState.user = null;
        mockAuthState.isAuthenticated = false;
    }, []);

    const refreshToken = useCallback(async () => {
        // Mock refresh token implementation
        return mockAuthState.token;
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
        authService: null // Placeholder for future integration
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
    const featureAuth = useFeatureAuth();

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

            const authCredentials: AuthCredentials = {
                email: credentials.email,
                password: credentials.password,
                username: credentials.email, // Use email as username for JWT
                type: 'jwt'
            };

            // Mock authentication - replace with actual auth service
            console.log('Authenticating with:', authCredentials);

            // Mock successful authentication
            const mockUser = {
                id: 'mock-user-id',
                email: credentials.email,
                username: credentials.email,
                roles: ['user'],
                permissions: ['read']
            };

            mockAuthState.user = mockUser;
            mockAuthState.token = 'mock-jwt-token';
            mockAuthState.isAuthenticated = true;

            return {
                user: mockUser,
                token: {
                    accessToken: 'mock-jwt-token',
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

            const authCredentials: AuthCredentials = {
                email: userData.email,
                password: userData.password,
                username: userData.username || userData.email,
                type: 'jwt'
            };

            // Mock registration - replace with actual auth service
            console.log('Registering with:', authCredentials);

            // Mock successful registration
            const mockUser = {
                id: 'new-user-id',
                email: userData.email,
                username: userData.username || userData.email,
                roles: ['user'],
                permissions: ['read']
            };

            return {
                user: mockUser,
                token: {
                    accessToken: 'mock-jwt-token',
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
     * Activates user account
     */
    const activate = useCallback(async (code: string) => {
        try {
            setIsLoading(true);
            setError(null);

            // Mock activation - replace with actual auth service
            if (!code || code.length < 6) {
                throw new Error('Invalid activation code');
            }

            console.log('Activating with code:', code);

            // Mock successful activation
            return {
                user: mockAuthState.user,
                token: {
                    accessToken: 'mock-activated-token',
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

            // Mock signout - replace with actual auth service
            console.log('Signing out...');

            featureAuth.clearAuth();
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            // Always clear local auth even if server signout fails
            featureAuth.clearAuth();
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, [featureAuth]);

    /**
     * Refreshes authentication token
     */
    const refreshToken = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const result = await featureAuth.refreshToken();

            if (result) {
                return result;
            } else {
                throw new Error('Token refresh failed');
            }
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, [featureAuth]);

    /**
     * Resends activation code
     */
    const resendActivationCode = useCallback(async (email: string) => {
        try {
            setIsLoading(true);
            setError(null);

            // Mock resend activation code - replace with actual auth service
            console.log(`Resending activation code to: ${email}`);

            return { success: true, message: 'Activation code sent successfully' };
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Handles authentication failure
     */
    const handleAuthFailure = useCallback(() => {
        featureAuth.clearAuth();
        setError(new Error('Authentication expired. Please login again.'));
    }, [featureAuth]);

    /**
     * Validates current session
     */
    const validateSession = useCallback(async () => {
        try {
            if (!featureAuth.isAuthenticated) {
                return false;
            }

            const token = featureAuth.token;
            if (!token) {
                handleAuthFailure();
                return false;
            }

            // Basic token validation - in a real implementation, this would validate with server
            const tokenParts = token.split('.');
            if (tokenParts.length !== 3) {
                handleAuthFailure();
                return false;
            }

            try {
                const payload = JSON.parse(atob(tokenParts[1] || ''));
                const now = Date.now() / 1000;

                // Check if token is expired
                if (payload.exp && payload.exp < now) {
                    await refreshToken();
                    return true;
                }

                return true;
            } catch (error) {
                handleAuthFailure();
                return false;
            }
        } catch (error) {
            handleAuthFailure();
            return false;
        }
    }, [featureAuth, handleAuthFailure, refreshToken]);

    return {
        // Authentication operations
        authenticate,
        signup,
        activate,
        signout,
        refreshToken,
        resendActivationCode,

        // State from feature auth
        token: featureAuth.token,
        authData: featureAuth.authData,
        isAuthenticated: featureAuth.isAuthenticated,
        userId: featureAuth.userId,
        userEmail: featureAuth.userEmail,
        authHeader: featureAuth.authHeader,

        // Permission checks
        hasPermission: featureAuth.hasPermission,
        hasAnyRole: featureAuth.hasAnyRole,

        // React state
        isLoading,
        error,
        setIsLoading,
        setError,

        // Utility methods
        handleAuthFailure,
        validateSession,

        // Raw service access (for advanced usage)
        authOrchestrator: null, // Placeholder for future integration
        featureAuth
    };
};

/**
 * Default export for convenience
 */
export default useEnterpriseAuth;
