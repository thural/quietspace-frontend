import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
// TODO: Update import path - React hooks moved to main-app
// TODO: Replace with: import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
import { useFeatureAuth } from '@/core/hooks/useAuthentication';
import LoadingFallback from '@/app/LoadingFallback';
import ErrorFallback from '@/shared/ui/components/feedback/ErrorFallback';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { IAuthGuardProps, IAuthGuardState } from './interfaces/AuthGuard';

/**
 * AuthGuard Service - Handles authentication state management and validation
 */
class AuthGuardService {
  private featureAuth: any;

  constructor(featureAuth: any) {
    this.featureAuth = featureAuth;
  }

  /**
   * Initialize authentication state
   */
  async initializeAuthState(): Promise<IAuthGuardState> {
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
        redirect: null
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
        redirect: null
      };
    }
  }

  /**
   * Check authentication status
   */
  async checkAuthentication(): Promise<boolean> {
    try {
      return this.featureAuth.isAuthenticated;
    } catch (error) {
      console.error('Authentication check failed:', error);
      return false;
    }
  }

  /**
   * Handle authentication errors
   */
  handleError(error: Error): void {
    console.error('AuthGuard error:', error);
  }

  /**
   * Determine if redirect is needed
   */
  shouldRedirect(state: IAuthGuardState, requireAuth: boolean): { shouldRedirect: boolean; to?: string } {
    // Authentication required but not authenticated
    if (requireAuth && !state.isAuthenticated) {
      return { shouldRedirect: true, to: '/signin' };
    }

    // Authentication not required but authenticated (for login/register pages)
    if (!requireAuth && state.isAuthenticated) {
      return { shouldRedirect: true, to: '/feed' };
    }

    return { shouldRedirect: false };
  }
}

/**
 * AuthGuard Component - Class-based implementation
 * 
 * Enterprise-grade authentication guard component that provides layered authentication
 * checking with proper fallbacks and enterprise-standard error handling.
 * 
 * Redirects:
 * - Unauthenticated users (requireAuth=true) → /signin
 * - Authenticated users on auth pages (requireAuth=false) → /feed
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class AuthGuard extends BaseClassComponent<IAuthGuardProps, IAuthGuardState> {
  private authGuardService: AuthGuardService;
  private featureAuth: any;
  private location: any;

  constructor(props: IAuthGuardProps) {
    super(props);

    this.featureAuth = useFeatureAuth();
    this.authGuardService = new AuthGuardService(this.featureAuth);
    this.location = useLocation();

    this.state = {
      isAuthenticated: false,
      isLoading: true,
      isError: false,
      isInitialized: false,
      location: null,
      isMounted: false,
      hasError: false,
      error: null,
      redirect: null
    };
  }

  override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeAuthentication();
  }

  override componentDidUpdate(prevProps: IAuthGuardProps): void {
    if (prevProps.requireAuth !== this.props.requireAuth) {
      this.checkRedirectConditions();
    }
  }

  override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Initialize authentication state
   */
  private initializeAuthentication = async (): Promise<void> => {
    try {
      this.setState({ isLoading: true, hasError: false, error: null });

      const authState = await this.authGuardService.initializeAuthState();

      this.setState({
        ...authState,
        isLoading: false
      });

    } catch (error) {
      this.authGuardService.handleError(error as Error);
      this.setState({
        isAuthenticated: false,
        isLoading: false,
        hasError: true,
        error: error as Error,
        isInitialized: true,
        location: window.location as any
      });
    }
  };

  /**
   * Check redirect conditions
   */
  private checkRedirectConditions = (): void => {
    const { requireAuth, redirectTo = '/signin' } = this.props;
    const redirectDecision = this.authGuardService.shouldRedirect(this.state, requireAuth || false);

    if (redirectDecision.shouldRedirect && redirectDecision.to) {
      // Handle redirect through state update
      this.setState({
        redirect: {
          to: redirectTo,
          state: { from: this.state.location || this.location }
        }
      });
    }
  };

  /**
   * Render loading state
   */
  private renderLoadingState = (): React.ReactNode => {
    return this.props.fallback || <LoadingFallback />;
  };

  /**
   * Render error state
   */
  private renderErrorState = (): React.ReactNode => {
    return this.props.fallback || <ErrorFallback error="Authentication service unavailable" />;
  };

  /**
   * Render redirect
   */
  private renderRedirect = (): React.ReactNode => {
    const { redirect } = this.state;
    if (redirect) {
      return <Navigate to={redirect.to} state={redirect.state} replace />;
    }
    return null;
  };

  /**
   * Main render method
   */
  override render(): React.ReactNode {
    const { children, requireAuth = true } = this.props;

    // Check for redirect first
    const redirectDecision = this.authGuardService.shouldRedirect(this.state, requireAuth);
    if (redirectDecision.shouldRedirect) {
      const to = this.props.redirectTo || redirectDecision.to || '/signin';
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

    // All checks passed - render children
    return <>{children}</>;
  }
}

export default AuthGuard;
