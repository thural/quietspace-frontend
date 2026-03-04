import React, { PureComponent, ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

import { IProtectedRouteProps, IProtectedRouteState } from './interfaces/ProtectedRoute';
import ProtectedRoute from './ProtectedRoute';

// TODO: Update import path - React hooks moved to main-app
// TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
// import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
// import { LoadingSpinner } from "@/shared/ui/components";

// Fallback loading component
const LoadingFallback = () => (
  <div className="loading-spinner" role="status" aria-label="Loading...">
    <div className="spinner"></div>
  </div>
);

/**
 * ProtectedRoute Service - Handles route protection logic and validation
 * 
 * Enterprise service class that encapsulates route protection logic
 * following SOLID principles with proper separation of concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
class ProtectedRouteService {
  private readonly featureAuth: any;

  /**
   * Creates a new ProtectedRouteService instance.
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
   * Check authentication status with enterprise error handling.
   * 
   * @returns {Promise<boolean>} True if authenticated, false otherwise
   * @throws {Error} When authentication check fails
   */
  public async checkAuthentication(): Promise<boolean> {
    try {
      return this.featureAuth.isAuthenticated;
    } catch (error) {
      this.handleError(error as Error);
      return false;
    }
  }

  /**
   * Check if user has required permissions.
   * 
   * @param {any} authData - Authentication data
   * @param {string[]} requiredPermissions - Required permissions
   * @returns {boolean} True if user has all required permissions
   */
  public checkPermissions(authData: any, requiredPermissions: string[]): boolean {
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    return requiredPermissions.every(permission =>
      authData?.user?.permissions?.includes(permission)
    );
  }

  /**
   * Handle errors with enterprise logging.
   * 
   * @param {Error} error - The error to handle
   * @returns {void}
   */
  public handleError(error: Error): void {
    console.error('ProtectedRoute error:', error);
    // Additional error reporting could be added here
  }

  /**
   * Determine if redirect is needed based on authentication and permission status.
   * 
   * @param {boolean} isAuthenticated - Authentication status
   * @param {boolean} hasPermission - Permission status
   * @param {string} [fallbackPath] - Custom fallback path
   * @returns {{ shouldRedirect: boolean; to?: string }} Redirect decision
   */
  public shouldRedirect(
    isAuthenticated: boolean,
    hasPermission: boolean,
    fallbackPath?: string
  ): { shouldRedirect: boolean; to?: string } {
    // Redirect to signin if not authenticated
    if (!isAuthenticated) {
      return { shouldRedirect: true, to: fallbackPath || '/signin' };
    }

    // Redirect to unauthorized if no permission
    if (!hasPermission) {
      return { shouldRedirect: true, to: '/unauthorized' };
    }

    return { shouldRedirect: false };
  }

  /**
   * Check if loading state should be shown.
   * 
   * @param {any} authData - Authentication data
   * @param {boolean} isAuthenticated - Authentication status
   * @returns {boolean} True if loading should be shown
   */
  public shouldShowLoading(authData: any, isAuthenticated: boolean): boolean {
    // Show loading spinner while checking authentication
    // Note: useFeatureAuth doesn't have isLoading, so we assume auth state is ready
    return !authData && !isAuthenticated;
  }
}

/**
 * ProtectedRoute Container Component
 * 
 * Container component that manages all business logic for route protection,
 * including authentication checks, permission validation, and routing decisions.
 * Follows enterprise PureComponent pattern with comprehensive error handling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export class ProtectedRouteContainer extends PureComponent<IProtectedRouteProps & { theme: ThemeTokens }, IProtectedRouteState> {
  static displayName = 'ProtectedRouteContainer';

  static defaultProps: Partial<IProtectedRouteProps> = {
    requiredPermissions: [],
    fallback: '/signin'
  };

  private readonly protectedRouteService: ProtectedRouteService;
  private readonly featureAuth: any;
  private readonly location: any;

  /**
   * Creates a new ProtectedRouteContainer instance.
   * 
   * @param {IProtectedRouteProps & { theme: ThemeTokens }} props - Component props
   * @throws {Error} When required dependencies are missing
   */
  constructor(props: IProtectedRouteProps & { theme: ThemeTokens }) {
    super(props);

    // Initialize dependencies with proper error handling
    try {
      // TODO: Update import path - React hooks moved to main-app
      // TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
      // const featureAuth = useFeatureAuth();
      const featureAuth = null; // Placeholder until import path is fixed

      if (!featureAuth) {
        throw new Error('FeatureAuth service is required');
      }
      this.featureAuth = featureAuth;
    } catch (error) {
      console.error('Failed to initialize FeatureAuth:', error);
      throw error;
    }

    this.protectedRouteService = new ProtectedRouteService(this.featureAuth);

    // Get location safely - fallback to useLocation if available
    try {
      this.location = useLocation();
    } catch {
      this.location = {
        pathname: window.location?.pathname || '/',
        search: window.location?.search || '',
        hash: window.location?.hash || '',
        state: null
      };
    }

    this.state = {
      isAuthenticated: false,
      isLoading: true,
      hasPermission: false,
      authData: null,
      location: this.location,
      isMounted: false,
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount - initialize route protection
   */
  componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeRouteProtection();
  }

  /**
   * Component did update - check for permission changes
   */
  componentDidUpdate(prevProps: IProtectedRouteProps): void {
    if (prevProps.requiredPermissions !== this.props.requiredPermissions) {
      this.checkPermissions();
    }
  }

  /**
   * Component will unmount - cleanup
   */
  componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Initialize route protection with error handling
   */
  private initializeRouteProtection = async (): Promise<void> => {
    try {
      this.setState({ isLoading: true, hasError: false, error: null });

      const isAuthenticated = await this.protectedRouteService.checkAuthentication();
      const authData = this.featureAuth.authData;

      if (this.state.isMounted) {
        this.setState({
          isAuthenticated,
          authData,
          location: this.location,
          isLoading: false
        });

        // Check permissions after authentication is determined
        this.checkPermissions();
      }

    } catch (error) {
      this.protectedRouteService.handleError(error as Error);
      if (this.state.isMounted) {
        this.setState({
          isAuthenticated: false,
          hasPermission: false,
          isLoading: false,
          hasError: true,
          error: error as Error
        });
      }
    }
  };

  /**
   * Check permissions and update state
   */
  private checkPermissions = (): void => {
    const { requiredPermissions = [] } = this.props;
    const { authData } = this.state;

    const hasPermission = this.protectedRouteService.checkPermissions(authData, requiredPermissions);

    if (this.state.isMounted) {
      this.setState({ hasPermission });
    }
  };

  /**
   * Handle retry action
   */
  private handleRetry = (): void => {
    this.setState({ isLoading: true, hasError: false, error: null });
    this.initializeRouteProtection();
  };

  /**
   * Main render method
   */
  render(): ReactNode {
    const { theme, children, requiredPermissions = [], fallback = '/signin' } = this.props;
    const { isAuthenticated, hasPermission, authData, isLoading, hasError, error } = this.state;

    if (!theme) {
      throw new Error('ProtectedRouteContainer requires a theme prop');
    }

    // Handle error state
    if (hasError) {
      return (
        <div>
          <p>Route protection error: {error?.message}</p>
          <button onClick={this.handleRetry}>Retry</button>
        </div>
      );
    }

    // Show loading spinner while checking authentication
    if (isLoading || this.protectedRouteService.shouldShowLoading(authData, isAuthenticated)) {
      return <LoadingFallback />;
    }

    // Check for redirects
    const redirectDecision = this.protectedRouteService.shouldRedirect(
      isAuthenticated,
      hasPermission,
      fallback
    );

    if (redirectDecision.shouldRedirect) {
      const to = redirectDecision.to || fallback;
      const state = to === '/signin' ? { from: this.location } : undefined;
      return <Navigate to={to} state={state} replace />;
    }

    // Render children if authenticated and authorized
    return (
      <ProtectedRoute
        theme={theme}
        isAuthenticated={isAuthenticated}
        hasPermission={hasPermission}
        authData={authData}
        isLoading={isLoading}
        hasError={hasError}
        error={error}
        requiredPermissions={requiredPermissions}
        fallback={fallback}
      >
        {children}
      </ProtectedRoute>
    );
  }
}

export default ProtectedRouteContainer;
