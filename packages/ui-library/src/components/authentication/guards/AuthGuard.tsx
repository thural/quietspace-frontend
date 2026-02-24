import React, { PureComponent, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

import { IAuthGuardProps, IAuthGuardState } from './interfaces/IAuthGuard';
import { createAuthGuardStyles } from './styles/AuthGuard.styles';

// TODO: Update import path - React hooks moved to main-app
// TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
import { useFeatureAuth } from '@/core/hooks/useAuthentication';
import LoadingFallback from '@/app/LoadingFallback';
import ErrorFallback from '@/shared/ui/components/feedback/ErrorFallback';

/**
 * Auth Guard Service - Handles authentication state management and validation
 * 
 * Enterprise service class that encapsulates authentication logic
 * following SOLID principles with proper separation of concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
class AuthGuardService {
  private readonly featureAuth: any;

  /**
   * Creates a new AuthGuardService instance.
   * 
   * @param {any} featureAuth - The authentication feature service
   * @throws {Error} When featureAuth is null or undefined
   */
  constructor(featureAuth: any) {
    if (!featureAuth) {
      throw new Error('FeatureAuth service is required');
    }
    this.featureAuth = featureAuth;
  }

  /**
   * Initialize authentication state with enterprise error handling.
   * 
   * @returns {Promise<IAuthGuardState>} The initialized authentication state
   * @throws {Error} When initialization fails
   */
  public async initializeAuthState(): Promise<IAuthGuardState> {
    try {
      const isAuthenticated = this.featureAuth.isAuthenticated;

      return {
        isAuthenticated,
        isLoading: false,
        isError: false,
        isInitialized: true,
        location: window.location as Location,
        isMounted: true,
        hasError: false,
        error: null,
        redirect: null,
        userRoles: [],
        userPermissions: [],
        isAuthorized: isAuthenticated
      };
    } catch (error) {
      console.error('AuthGuard initialization error:', error);
      return {
        isAuthenticated: false,
        isLoading: false,
        isError: true,
        isInitialized: true,
        location: window.location as Location,
        isMounted: true,
        hasError: true,
        error: error as Error,
        redirect: null,
        userRoles: [],
        userPermissions: [],
        isAuthorized: false
      };
    }
  }

  /**
   * Check authentication status with validation.
   * 
   * @returns {Promise<boolean>} True if authenticated, false otherwise
   */
  public async checkAuthentication(): Promise<boolean> {
    try {
      return Boolean(this.featureAuth.isAuthenticated);
    } catch (error) {
      console.error('Authentication check failed:', error);
      return false;
    }
  }

  /**
   * Handle authentication errors with proper logging.
   * 
   * @param {Error} error - The error to handle
   * @returns {void}
   */
  public handleError(error: Error): void {
    console.error('AuthGuard error:', error);
    // Additional error reporting could be added here
  }

  /**
   * Determine if redirect is needed based on authentication state.
   * 
   * @param {IAuthGuardState} state - Current authentication state
   * @param {boolean} requireAuth - Whether authentication is required
   * @param {string} [redirectTo] - Custom redirect path
   * @returns {{ shouldRedirect: boolean; to?: string }} Redirect decision
   */
  public shouldRedirect(
    state: IAuthGuardState,
    requireAuth: boolean,
    redirectTo?: string
  ): { shouldRedirect: boolean; to?: string } {
    // Authentication required but not authenticated
    if (requireAuth && !state.isAuthenticated) {
      return { shouldRedirect: true, to: redirectTo || '/signin' };
    }

    // Authentication not required but authenticated (for login/register pages)
    if (!requireAuth && state.isAuthenticated) {
      return { shouldRedirect: true, to: '/feed' };
    }

    return { shouldRedirect: false };
  }

  /**
   * Check if user has required permissions.
   * 
   * @param {string[]} requiredPermissions - Required permissions
   * @param {string[]} userPermissions - User's permissions
   * @returns {boolean} True if user has all required permissions
   */
  public hasPermissions(requiredPermissions: string[], userPermissions: string[]): boolean {
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }
    return requiredPermissions.every(permission => userPermissions.includes(permission));
  }

  /**
   * Check if user has required roles.
   * 
   * @param {string[]} requiredRoles - Required roles
   * @param {string[]} userRoles - User's roles
   * @returns {boolean} True if user has all required roles
   */
  public hasRoles(requiredRoles: string[], userRoles: string[]): boolean {
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    return requiredRoles.every(role => userRoles.includes(role));
  }
}

/**
 * AuthGuard Component - Enterprise class-based implementation
 * 
 * Enterprise-grade authentication guard component that provides layered authentication
 * checking with proper fallbacks, theme integration, and enterprise-standard error handling.
 * 
 * Features:
 * - Authentication state management with reactive updates
 * - Role and permission-based authorization
 * - Theme integration with @emotion/css
 * - Enterprise error boundaries and recovery
 * - Accessibility-first design with ARIA support
 * - Performance optimization with PureComponent
 * 
 * Redirects:
 * - Unauthenticated users (requireAuth=true) → /signin
 * - Authenticated users on auth pages (requireAuth=false) → /feed
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
class AuthGuard extends PureComponent<IAuthGuardProps, IAuthGuardState> {
  static displayName = 'AuthGuard';

  static defaultProps: Partial<IAuthGuardProps> = {
    requireAuth: true,
    strictMode: false,
    redirectPath: '/signin'
  };

  private readonly authGuardService: AuthGuardService;
  private readonly featureAuth: any;
  private readonly location: Location;

  /**
   * Creates a new AuthGuard instance.
   * 
   * @param {IAuthGuardProps} props - Component props
   * @throws {Error} When required dependencies are missing
   */
  constructor(props: IAuthGuardProps) {
    super(props);

    // Initialize dependencies with proper error handling
    try {
      this.featureAuth = useFeatureAuth();
      if (!this.featureAuth) {
        throw new Error('FeatureAuth service is required');
      }
    } catch (error) {
      console.error('Failed to initialize FeatureAuth:', error);
      throw error;
    }

    this.authGuardService = new AuthGuardService(this.featureAuth);

    // Get location safely - fallback to window.location if needed
    try {
      this.location = window.location;
    } catch {
      this.location = {
        pathname: window.location?.pathname || '/',
        search: window.location?.search || '',
        hash: window.location?.hash || '',
        state: null,
        href: window.location?.href || '',
        origin: window.location?.origin || '',
        host: window.location?.host || '',
        hostname: window.location?.hostname || '',
        port: window.location?.port || '',
        protocol: window.location?.protocol || '',
        assign: window.location?.assign || (() => { }),
        replace: window.location?.replace || (() => { }),
        reload: window.location?.reload || (() => { }),
        ancestorOrigins: {}
      } as unknown as Location;
    }

    this.state = {
      isAuthenticated: false,
      isLoading: true,
      isError: false,
      isInitialized: false,
      location: this.location,
      isMounted: false,
      hasError: false,
      error: null,
      redirect: null,
      userRoles: [],
      userPermissions: [],
      isAuthorized: false
    };
  }

  /**
   * Component lifecycle: Initialize authentication state
   */
  public componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeAuthentication();
  }

  /**
   * Component lifecycle: Handle prop updates
   */
  public componentDidUpdate(prevProps: IAuthGuardProps): void {
    const { requireAuth, requiredRoles, requiredPermissions } = this.props;
    const {
      requireAuth: prevRequireAuth,
      requiredRoles: prevRequiredRoles,
      requiredPermissions: prevRequiredPermissions
    } = prevProps;

    // Check if authentication requirements changed
    if (
      requireAuth !== prevRequireAuth ||
      JSON.stringify(requiredRoles) !== JSON.stringify(prevRequiredRoles) ||
      JSON.stringify(requiredPermissions) !== JSON.stringify(prevRequiredPermissions)
    ) {
      this.checkAuthorizationConditions();
    }
  }

  /**
   * Component lifecycle: Cleanup on unmount
   */
  public componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Initialize authentication state with enterprise error handling.
   * 
   * @private
   * @returns {Promise<void>}
   */
  private initializeAuthentication = async (): Promise<void> => {
    if (!this.state.isMounted) return;

    try {
      this.setState({
        isLoading: true,
        hasError: false,
        error: null
      });

      const authState = await this.authGuardService.initializeAuthState();

      if (this.state.isMounted) {
        this.setState({
          ...authState,
          isLoading: false
        });
      }

    } catch (error) {
      this.authGuardService.handleError(error as Error);

      if (this.state.isMounted) {
        this.setState({
          isAuthenticated: false,
          isLoading: false,
          hasError: true,
          error: error as Error,
          isInitialized: true,
          location: this.location,
          userRoles: [],
          userPermissions: [],
          isAuthorized: false
        });
      }
    }
  };

  /**
   * Check authorization conditions including roles and permissions.
   * 
   * @private
   * @returns {void}
   */
  private checkAuthorizationConditions = (): void => {
    const { requireAuth, requiredRoles = [], requiredPermissions = [] } = this.props;
    const { isAuthenticated, userRoles = [], userPermissions = [] } = this.state;

    // Check authentication first
    if (requireAuth && !isAuthenticated) {
      this.handleRedirect();
      return;
    }

    // Check roles if authenticated
    if (isAuthenticated && requiredRoles.length > 0) {
      const hasRequiredRoles = this.authGuardService.hasRoles(requiredRoles, userRoles);
      if (!hasRequiredRoles) {
        this.handleUnauthorized('Insufficient roles');
        return;
      }
    }

    // Check permissions if authenticated
    if (isAuthenticated && requiredPermissions.length > 0) {
      const hasRequiredPermissions = this.authGuardService.hasPermissions(requiredPermissions, userPermissions);
      if (!hasRequiredPermissions) {
        this.handleUnauthorized('Insufficient permissions');
        return;
      }
    }

    // Update authorization status
    this.setState({ isAuthorized: true });
  };

  /**
   * Handle redirect to authentication page.
   * 
   * @private
   * @returns {void}
   */
  private handleRedirect = (): void => {
    const { redirectTo } = this.props;
    const redirectDecision = this.authGuardService.shouldRedirect(
      this.state,
      true,
      redirectTo
    );

    if (redirectDecision.shouldRedirect && redirectDecision.to) {
      this.setState({
        redirect: {
          to: redirectDecision.to,
          state: { from: this.state.location || this.location }
        }
      });
    }
  };

  /**
   * Handle unauthorized access.
   * 
   * @private
   * @param {string} reason - Reason for unauthorized access
   * @returns {void}
   */
  private handleUnauthorized = (reason: string): void => {
    const { onUnauthorized, fallback } = this.props;

    console.warn(`AuthGuard: ${reason}`);

    // Call unauthorized callback if provided
    if (onUnauthorized) {
      try {
        onUnauthorized();
      } catch (error) {
        console.error('AuthGuard: Error in onUnauthorized callback:', error);
      }
    }

    // Update state to show unauthorized
    this.setState({
      isAuthorized: false,
      hasError: true,
      error: new Error(reason)
    });
  };

  /**
   * Render loading state with theme integration.
   * 
   * @private
   * @returns {ReactNode} Loading component
   */
  private renderLoadingState = (): ReactNode => {
    const { fallback, theme } = this.props;

    if (fallback) {
      return fallback;
    }

    return (
      <div
        className={cx(createAuthGuardStyles(theme).container)}
        role="status"
        aria-label="Loading authentication"
      >
        <LoadingFallback />
      </div>
    );
  };

  /**
   * Render error state with theme integration.
   * 
   * @private
   * @returns {ReactNode} Error component
   */
  private renderErrorState = (): ReactNode => {
    const { fallback, theme, error: errorProp } = this.props;
    const { error } = this.state;

    const errorMessage = errorProp || error?.message || 'Authentication service unavailable';

    if (fallback) {
      return fallback;
    }

    return (
      <div
        className={cx(createAuthGuardStyles(theme).container)}
        role="alert"
        aria-live="polite"
      >
        <ErrorFallback error={errorMessage} />
      </div>
    );
  };

  /**
   * Render redirect component.
   * 
   * @private
   * @returns {ReactNode} Navigate component or null
   */
  private renderRedirect = (): ReactNode => {
    const { redirect } = this.state;

    if (redirect) {
      return (
        <Navigate
          to={redirect.to}
          state={redirect.state}
          replace
        />
      );
    }

    return null;
  };

  /**
   * Main render method with enterprise theme integration and accessibility.
   * 
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const {
      children,
      requireAuth = true,
      className,
      testId = 'auth-guard',
      theme,
      ...rest
    } = this.props;

    // Validate theme requirement
    if (!theme) {
      throw new Error('AuthGuard component requires a theme prop');
    }

    const styles = createAuthGuardStyles(theme);

    // Check for redirect first
    const redirectDecision = this.authGuardService.shouldRedirect(
      this.state,
      requireAuth,
      this.props.redirectPath
    );

    if (redirectDecision.shouldRedirect) {
      const to = this.props.redirectPath || redirectDecision.to || '/signin';
      return (
        <Navigate
          to={to}
          state={{ from: this.state.location || this.location }}
          replace
        />
      );
    }

    // Loading state during initialization
    if (!this.state.isInitialized || this.state.isLoading) {
      return this.renderLoadingState();
    }

    // Error state
    if (this.state.hasError) {
      return this.renderErrorState();
    }

    // Authorization check for authenticated users
    if (this.state.isAuthenticated) {
      const { requiredRoles = [], requiredPermissions = [] } = this.props;
      const { userRoles = [], userPermissions = [] } = this.state;

      // Check roles
      if (requiredRoles.length > 0) {
        const hasRequiredRoles = this.authGuardService.hasRoles(requiredRoles, userRoles);
        if (!hasRequiredRoles) {
          return this.renderErrorState();
        }
      }

      // Check permissions
      if (requiredPermissions.length > 0) {
        const hasRequiredPermissions = this.authGuardService.hasPermissions(requiredPermissions, userPermissions);
        if (!hasRequiredPermissions) {
          return this.renderErrorState();
        }
      }
    }

    // All checks passed - render children with theme wrapper
    return (
      <div
        className={cx(styles.container, className)}
        data-testid={testId}
        data-authenticated={this.state.isAuthenticated}
        data-authorized={this.state.isAuthorized}
        role="region"
        aria-label="Protected content"
        {...rest}
      >
        {children}
      </div>
    );
  }
}

export default AuthGuard;
