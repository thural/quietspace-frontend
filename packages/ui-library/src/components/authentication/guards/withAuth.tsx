import React, { PureComponent, ReactNode, ComponentType } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

// TODO: Update import path - React hooks moved to main-app
// TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
import { LoadingSpinner } from "@/shared/ui/components";
import ErrorComponent from "@/shared/errors/ErrorComponent";
import { createWithAuthStyles } from './styles/withAuth.styles';

/**
 * With Auth Props Interface
 * 
 * Enterprise higher-order component props with comprehensive
 * authentication and authorization support.
 */
export interface IWithAuthProps {
    /** Required permissions for access */
    requiredPermissions?: string[];
    /** Fallback component to render when unauthorized */
    fallback?: ComponentType;
    /** Whether to show error message when unauthorized */
    showError?: boolean;
    /** Theme tokens for styling */
    theme: ThemeTokens;
    /** Additional CSS class name */
    className?: string;
    /** Test ID for testing */
    testId?: string;
}

/**
 * Enhanced Auth Hook Return Type
 * 
 * Enterprise authentication hook return type with comprehensive
 * authentication and authorization state.
 */
export interface IUseAuthReturn {
    /** Authentication status */
    isAuthenticated: boolean;
    /** Loading state */
    isLoading: boolean;
    /** Authorization status */
    isAuthorized: boolean;
    /** Permission check result */
    hasPermission: boolean;
    /** User data */
    user: any;
    /** Error state */
    isError: boolean;
    /** Error object */
    error: Error | null;
}

/**
 * Enterprise Higher-Order Component for Authentication
 * 
 * Wraps components with authentication and authorization checks.
 * Renders fallback component or error if user is not authenticated/authorized.
 * 
 * Features:
 * - Enterprise error handling and logging
 * - Theme integration with @emotion/css
 * - Accessibility-first design with ARIA support
 * - Performance optimization with PureComponent
 * - Comprehensive permission checking
 * 
 * @param {IWithAuthProps} options - Authentication options
 * @returns {Function} HOC function that wraps target component
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export const withAuth = <P extends object>(
    Component: ComponentType<P>,
    options: IWithAuthProps
) => {
    const {
        requiredPermissions = [],
        fallback: FallbackComponent,
        showError = false,
        theme,
        className,
        testId = 'with-auth'
    } = options;

    // Validate theme requirement
    if (!theme) {
        throw new Error('withAuth HOC requires a theme prop');
    }

    return class AuthenticatedComponent extends PureComponent<P, { hasError: boolean; error: Error | null }> {
        static displayName = `withAuth(${Component.displayName || Component.name})`;

        public readonly featureAuth: any;
        public readonly styles: { container: string };

        constructor(props: P) {
            super(props);

            // Initialize authentication service
            try {
                this.featureAuth = useFeatureAuth();
                if (!this.featureAuth) {
                    throw new Error('FeatureAuth service is required');
                }
            } catch (error) {
                console.error('Failed to initialize FeatureAuth in withAuth:', error);
                throw error;
            }

            // Initialize styles
            this.styles = createWithAuthStyles(theme);

            this.state = {
                hasError: false,
                error: null
            };
        }

        /**
         * Check if user has required permissions.
         * 
         * @public
         * @returns {boolean} True if user has all required permissions
         */
        public checkPermissions = (): boolean => {
            const { isAuthenticated, authData } = this.featureAuth;

            // If not authenticated, no permissions
            if (!isAuthenticated) {
                return false;
            }

            // If no permissions required, grant access
            if (requiredPermissions.length === 0) {
                return true;
            }

            // Check each required permission
            return requiredPermissions.every(permission =>
                authData?.user?.permissions?.includes(permission)
            );
        };

        /**
         * Handle authentication errors with enterprise logging.
         * 
         * @public
         * @param {Error} error - The error to handle
         * @returns {void}
         */
        public handleError = (error: Error): void => {
            console.error('withAuth authentication error:', error);
            this.setState({
                hasError: true,
                error
            });
        };

        /**
         * Render loading state with theme integration.
         * 
         * @public
         * @returns {ReactNode} Loading component
         */
        public renderLoading = (): ReactNode => {
            return (
                <div
                    className={cx(this.styles.container, className)}
                    data-testid={testId}
                    data-state="loading"
                    role="status"
                    aria-label="Loading authentication"
                >
                    <LoadingSpinner size="md" />
                </div>
            );
        };

        /**
         * Render fallback component when unauthorized.
         * 
         * @public
         * @returns {ReactNode} Fallback component
         */
        public renderFallback = (): ReactNode => {
            if (FallbackComponent) {
                return (
                    <div
                        className={cx(this.styles.container, className)}
                        data-testid={testId}
                        data-state="fallback"
                        role="alert"
                        aria-live="polite"
                    >
                        <FallbackComponent />
                    </div>
                );
            }

            return null;
        };

        /**
         * Render error component when authentication fails.
         * 
         * @public
         * @returns {ReactNode} Error component
         */
        public renderError = (): ReactNode => {
            if (!showError) {
                return this.renderFallback();
            }

            return (
                <div
                    className={cx(this.styles.container, className)}
                    data-testid={testId}
                    data-state="error"
                    role="alert"
                    aria-live="assertive"
                >
                    <ErrorComponent message="Authentication required" />
                </div>
            );
        };

        /**
         * Main render method with enterprise error handling.
         * 
         * @public
         * @returns {ReactNode} Rendered component
         */
        public render(): ReactNode {
            const { hasError, error } = this.state;

            // Handle error state
            if (hasError && error) {
                return this.renderError();
            }

            try {
                const { isAuthenticated, authData } = this.featureAuth;

                // Show loading spinner while checking authentication
                if (!authData && !isAuthenticated) {
                    return this.renderLoading();
                }

                // Show fallback component if provided and not authenticated
                if (!isAuthenticated && FallbackComponent) {
                    return this.renderFallback();
                }

                // Show error if not authenticated and showError is true
                if (!isAuthenticated && showError) {
                    return this.renderError();
                }

                // Check permissions if required
                if (requiredPermissions.length > 0) {
                    const hasPermission = this.checkPermissions();

                    if (!hasPermission) {
                        return this.renderError();
                    }
                }

                // Render original component if authenticated and authorized
                return (
                    <div
                        className={cx(this.styles.container, className)}
                        data-testid={testId}
                        data-authenticated={isAuthenticated}
                        data-authorized={this.checkPermissions()}
                        role="region"
                        aria-label="Authenticated content"
                    >
                        <Component {...this.props} />
                    </div>
                );

            } catch (error) {
                this.handleError(error as Error);
                return this.renderError();
            }
        }
    }
};

/**
 * Hook for checking authentication status and permissions
 * 
 * Enterprise authentication hook with comprehensive state management
 * following class-based patterns and theme integration.
 * 
 * @param {string[]} requiredPermissions - Optional permissions to check
 * @returns {IUseAuthReturn} Authentication status and helper functions
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export const useAuth = (requiredPermissions: string[] = []): IUseAuthReturn => {
    const { isAuthenticated, authData } = useFeatureAuth();

    // Check each required permission
    const hasPermission = requiredPermissions.every(permission =>
        authData?.user?.permissions?.includes(permission)
    );

    const isAuthorized = isAuthenticated && hasPermission;

    return {
        isAuthenticated,
        isLoading: false, // useFeatureAuth doesn't provide loading state
        isAuthorized,
        hasPermission,
        user: authData?.user,
        isError: false,
        error: null
    };
};

/**
 * Permission-based component renderer
 * 
 * Enterprise permission-based component with theme integration
 * and accessibility support.
 * 
 * @param {Object} props - Component props
 * @returns {ReactNode} Rendered permission gate
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export const PermissionGate = ({
    permissions,
    children,
    fallback = null
}: {
    permissions: string[];
    children: ReactNode;
    fallback?: ReactNode;
}): ReactNode => {
    const { isAuthorized } = useAuth(permissions);

    return isAuthorized ? <>{children}</> : <>{fallback}</>;
};

export default withAuth;
