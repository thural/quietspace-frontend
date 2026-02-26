import React, { PureComponent, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

import { IAuthGuardProps, IAuthGuardState } from './interfaces/IAuthGuard';
import AuthGuard from './AuthGuard';

// TODO: Update import path - React hooks moved to main-app
// TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
// import { useFeatureAuth } from '@/core/hooks/useAuthentication';

// Mock implementation until import path is fixed
const useFeatureAuth = () => ({
  isAuthenticated: false,
  getCurrentUser: () => null,
  getPermissions: () => [],
  getRoles: () => [],
  authData: null,
  addEventListener: () => { },
  removeEventListener: () => { }
});

// Fallback components
const LoadingFallback = () => <div>Loading...</div>;
const ErrorFallback = ({ error, onRetry }: { error: Error; onRetry?: () => void }) => (
  <div>
    <p>Authentication error: {error.message}</p>
    {onRetry && <button onClick={onRetry}>Retry</button>}
  </div>
);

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
      const user = this.featureAuth.getCurrentUser?.();
      const permissions = this.featureAuth.getPermissions?.() || [];
      const roles = this.featureAuth.getRoles?.() || [];

      return {
        isAuthenticated,
        isLoading: false,
        isError: false,
        isInitialized: true,
        userRoles: permissions || [],
        userPermissions: roles || [],
        isAuthorized: isAuthenticated,
        location: window.location,
        isMounted: false,
        hasError: false,
        error: null,
        redirect: null
      };
    } catch (error) {
      this.handleError(error as Error);
      return {
        isAuthenticated: false,
        isLoading: false,
        isError: true,
        isInitialized: false,
        userRoles: [],
        userPermissions: [],
        isAuthorized: false,
        location: window.location,
        isMounted: false,
        hasError: true,
        error: error as Error,
        redirect: null
      };
    }
  }

  /**
   * Handle authentication state changes with reactive updates.
   * 
   * @param {Function} onStateChange - State change callback
   * @returns {Function} Cleanup function
   */
  public onAuthStateChange(onStateChange: (state: IAuthGuardState) => void): () => void {
    if (!this.featureAuth.addEventListener) {
      return () => { };
    }

    const handleAuthChange = () => {
      this.initializeAuthState().then(onStateChange);
    };

    this.featureAuth.addEventListener('authStateChanged', handleAuthChange);
    this.featureAuth.addEventListener('tokenRefreshed', handleAuthChange);
    this.featureAuth.addEventListener('logout', handleAuthChange);

    return () => {
      this.featureAuth.removeEventListener?.('authStateChanged', handleAuthChange);
      this.featureAuth.removeEventListener?.('tokenRefreshed', handleAuthChange);
      this.featureAuth.removeEventListener?.('logout', handleAuthChange);
    };
  }

  /**
   * Handle errors with enterprise logging and user feedback.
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
 * AuthGuard Container Component
 * 
 * Container component that manages all business logic for authentication guarding,
 * including state management, validation, and routing decisions.
 * Follows enterprise PureComponent pattern with comprehensive error handling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export class AuthGuardContainer extends PureComponent<IAuthGuardProps & { theme: ThemeTokens }, IAuthGuardState> {
  static displayName = 'AuthGuardContainer';

  static defaultProps: Partial<IAuthGuardProps> = {
    requireAuth: true,
    strictMode: false,
    redirectPath: '/signin'
  };

  private readonly authGuardService: AuthGuardService;
  private readonly featureAuth: any;
  private readonly location: Location;
  private authStateCleanup?: () => void;

  /**
   * Creates a new AuthGuardContainer instance.
   * 
   * @param {IAuthGuardProps & { theme: ThemeTokens }} props - Component props
   * @throws {Error} When required dependencies are missing
   */
  constructor(props: IAuthGuardProps & { theme: ThemeTokens }) {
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
      userRoles: [],
      userPermissions: [],
      isAuthorized: false,
      location: this.location,
      isMounted: false,
      hasError: false,
      error: null,
      redirect: null
    };
  }

  /**
   * Component did mount - initialize authentication state
   */
  componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeAuthentication();
  }

  /**
   * Component will unmount - cleanup subscriptions
   */
  componentWillUnmount(): void {
    this.setState({ isMounted: false });
    if (this.authStateCleanup) {
      this.authStateCleanup();
    }
  }

  /**
   * Initialize authentication state with error handling
   */
  private initializeAuthentication = async (): Promise<void> => {
    try {
      const authState = await this.authGuardService.initializeAuthState();

      if (this.state.isMounted) {
        this.setState(authState);
      }

      // Set up reactive state changes
      this.authStateCleanup = this.authGuardService.onAuthStateChange((newState) => {
        if (this.state.isMounted) {
          this.setState(newState);
        }
      });

    } catch (error) {
      this.authGuardService.handleError(error as Error);
      if (this.state.isMounted) {
        this.setState({
          isError: true,
          isLoading: false,
          error: error as Error
        });
      }
    }
  };

  /**
   * Handle retry action
   */
  private handleRetry = (): void => {
    this.setState({ isLoading: true, isError: false, error: null });
    this.initializeAuthentication();
  };

  /**
   * Main render method
   */
  render(): ReactNode {
    const { theme, children, requireAuth = true, requiredRoles, requiredPermissions, strictMode = false, redirectPath = '/signin', fallback, onUnauthorized } = this.props;
    const { isAuthenticated, userRoles = [], userPermissions = [], isLoading, isError, error } = this.state;

    if (!theme) {
      throw new Error('AuthGuardContainer requires a theme prop');
    }

    // Handle error state
    if (isError) {
      if (fallback) {
        return fallback;
      }
      return <ErrorFallback error={error || new Error('Authentication failed')} onRetry={this.handleRetry} />;
    }

    // Handle loading state
    if (isLoading) {
      return <LoadingFallback />;
    }

    // Check permissions and roles
    const hasRequiredPermissions = requiredPermissions ?
      this.authGuardService.hasPermissions(requiredPermissions, userPermissions) : true;

    const hasRequiredRoles = requiredRoles ?
      this.authGuardService.hasRoles(requiredRoles, userRoles) : true;

    // Handle authorization failure
    if (strictMode && (!hasRequiredPermissions || !hasRequiredRoles)) {
      if (fallback) {
        return fallback;
      }
      return <Navigate to="/unauthorized" replace />;
    }

    // Handle authentication redirect
    const redirectDecision = this.authGuardService.shouldRedirect(
      this.state,
      requireAuth,
      redirectPath
    );

    if (redirectDecision.shouldRedirect) {
      return <Navigate to={redirectDecision.to!} replace />;
    }

    // Render children if all checks pass
    return (
      <AuthGuard
        theme={theme}
        isAuthenticated={isAuthenticated}
        user={null}
        permissions={userPermissions}
        roles={userRoles}
        isLoading={isLoading}
        isError={isError}
        error={error?.message || 'Authentication failed'}
        requireAuth={requireAuth}
        requiredRoles={requiredRoles}
        requiredPermissions={requiredPermissions}
        strictMode={strictMode}
        redirectPath={redirectPath}
        fallback={fallback}
        onUnauthorized={onUnauthorized}
      >
        {children}
      </AuthGuard>
    );
  }
}

export default AuthGuardContainer;
