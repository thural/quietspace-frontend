/**
 * Enterprise Authentication Hooks.
 *
 * React hooks for integrating with enterprise authentication system.
 * Provides type-safe authentication functionality for React components.
 */

import { useCallback, useState, useEffect } from 'react';
import { authService, AuthEvent } from '../../services/AuthenticationService';
import type { AuthCredentials, AuthSession } from '@quiet-space/core-authentication/essentials';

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
    // React state for reactive updates
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [session, setSession] = useState<AuthSession | null>(null);

    // Initialize auth service on mount
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                setIsLoading(true);
                await authService.initialize();
                setSession(authService.getCurrentSession());
            } catch (err) {
                setError(err instanceof Error ? err : new Error(String(err)));
            } finally {
                setIsLoading(false);
            }
        };

        initializeAuth();
    }, []);

    // Listen to authentication events for reactive updates
    useEffect(() => {
        const handleAuthEvent = (event: AuthEvent) => {
            switch (event.type) {
                case 'auth:login':
                case 'auth:token_refresh':
                    setSession(authService.getCurrentSession());
                    break;
                case 'auth:logout':
                    setSession(null);
                    break;
                case 'auth:error':
                    setError(event.error || null);
                    break;
            }
        };

        // Add event listeners
        authService.addEventListener('auth:login', handleAuthEvent);
        authService.addEventListener('auth:logout', handleAuthEvent);
        authService.addEventListener('auth:token_refresh', handleAuthEvent);
        authService.addEventListener('auth:error', handleAuthEvent);

        // Cleanup
        return () => {
            authService.removeEventListener('auth:login', handleAuthEvent);
            authService.removeEventListener('auth:logout', handleAuthEvent);
            authService.removeEventListener('auth:token_refresh', handleAuthEvent);
            authService.removeEventListener('auth:error', handleAuthEvent);
        };
    }, []);

    // Authentication methods
    const authenticate = useCallback(async (credentials: LoginBody | AuthCredentials, providerName?: string) => {
        try {
            setIsLoading(true);
            setError(null);

            // Convert LoginBody to AuthCredentials if needed
            const authCredentials: AuthCredentials = 'email' in credentials ?
                { email: credentials.email, password: credentials.password ?? undefined, token: undefined, apiKey: undefined } :
                { email: credentials.email, password: credentials.password ?? undefined, username: credentials.username, token: undefined, apiKey: undefined };

            const result = await authService.authenticate(authCredentials, providerName);
            return result;
        } catch (err) {
            const authError = err instanceof Error ? err : new Error(String(err));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(async () => {
        try {
            setIsLoading(true);
            await authService.logout();
        } catch (err) {
            setError(err instanceof Error ? err : new Error(String(err)));
        } finally {
            setIsLoading(false);
        }
    }, []);

    const refreshAuthToken = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const result = await authService.refreshToken();
            return result;
        } catch (err) {
            const authError = err instanceof Error ? err : new Error(String(err));
            setError(authError);
            throw authError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Utility methods
    const getToken = useCallback(() => {
        return authService.getCurrentToken();
    }, []);

    const getAuthData = useCallback(() => {
        const currentSession = authService.getCurrentSession();
        return currentSession ? {
            token: currentSession.token?.accessToken || null,
            isAuthenticated: authService.isAuthenticated(),
            user: currentSession.user,
            session: currentSession
        } : null;
    }, []);

    const isAuthenticated = useCallback(() => {
        return authService.isAuthenticated();
    }, []);

    const getUserId = useCallback(() => {
        return authService.getCurrentUser()?.id || null;
    }, []);

    const getUserEmail = useCallback(() => {
        return authService.getCurrentUser()?.email || null;
    }, []);

    const clearAuth = useCallback(async () => {
        await logout();
    }, [logout]);

    const getAuthHeader = useCallback(() => {
        const token = getToken();
        return token ? `Bearer ${token}` : null;
    }, [getToken]);

    const hasPermission = useCallback((_permission: string) => {
        // Mock implementation - in real app, check user permissions
        return true;
    }, []);

    const hasAnyRole = useCallback((_roles: string[]) => {
        // Mock implementation - in real app, check user roles
        return true;
    }, []);

    const setToken = useCallback((_token: string) => {
        // This would be handled by the auth service in real implementation
        console.warn('setToken should be handled by auth service');
    }, []);

    return {
        // State
        isLoading,
        error,
        session,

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
        authenticate,
        logout,
        refreshAuthToken,
        setToken,
        clearAuth,

        // Raw service access (for advanced usage)
        authService: authService.getAuthOrchestrator()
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
    const [enterpriseLoading, setEnterpriseLoading] = useState(false);
    const [enterpriseError, setEnterpriseError] = useState<Error | null>(null);

    /**
     * Authenticates user with credentials
     */
    const authenticate = useCallback(async (credentials: LoginBody) => {
        try {
            setEnterpriseLoading(true);
            setEnterpriseError(null);

            // Use the core auth service
            const result = await auth.authenticate(credentials);
            return result;
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setEnterpriseError(authError);
            throw authError;
        } finally {
            setEnterpriseLoading(false);
        }
    }, [auth]);

    /**
     * Registers new user
     */
    const signup = useCallback(async (userData: SignupBody) => {
        try {
            setEnterpriseLoading(true);
            setEnterpriseError(null);

            // Mock registration - in real app, call registration service
            console.warn('Signup not yet implemented with core auth service');
            return null;
        } catch (error) {
            const authError = error instanceof Error ? error : new Error(String(error));
            setEnterpriseError(authError);
            throw authError;
        } finally {
            setEnterpriseLoading(false);
        }
    }, []);

    return {
        // Base auth state
        ...auth,

        // Enterprise-specific state
        isLoading: enterpriseLoading || auth.isLoading,
        error: enterpriseError || auth.error,

        // Enterprise actions
        authenticate,
        signup
    };
};
