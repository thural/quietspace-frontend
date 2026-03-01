/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { Navigate, Location } from 'react-router-dom';
import { css } from '@emotion/css';

// Mock hook for now - in real implementation this would be replaced with HOC
const mockUseFeatureAuth = () => ({
  isAuthenticated: false,
  user: null,
  isLoading: false,
  error: null
});

interface IAuthGuardProps {
  children: ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
  fallback?: ReactNode;
}

interface IAuthGuardState {
  isAuthenticated: boolean;
  isLoading: boolean;
  isError: boolean;
  isInitialized: boolean;
  location: Location | null;
}

/**
 * Enterprise-grade authentication guard class component
 * 
 * Provides layered authentication checking with proper fallbacks
 * and enterprise-standard error handling.
 * 
 * Redirects:
 * - Unauthenticated users (requireAuth=true) → /signin
 * - Authenticated users on auth pages (requireAuth=false) → /feed
 */
export class AuthGuard extends PureComponent<IAuthGuardProps, IAuthGuardState> {
  private authHook: any = null;
  private locationHook: Location | null = null;

  constructor(props: IAuthGuardProps) {
    super(props);

    this.state = {
      isAuthenticated: false,
      isLoading: true,
      isError: false,
      isInitialized: false,
      location: null
    };
  }

  public override componentDidMount(): void {
    this.initializeAuthentication();
  }

  public override componentDidUpdate(prevProps: IAuthGuardProps): void {
    if (prevProps.requireAuth !== this.props.requireAuth) {
      this.checkAuthenticationRequirements();
    }
  }

  public override render(): ReactNode {
    const { children, requireAuth = true, redirectTo = '/signin', fallback } = this.props;
    const { state } = this;

    // Loading state during initialization
    if (!state.isInitialized) {
      return fallback || this.renderLoadingFallback();
    }

    // Loading state
    if (state.isLoading) {
      return fallback || this.renderLoadingFallback();
    }

    // Error state
    if (state.isError) {
      return fallback || this.renderErrorFallback();
    }

    // Authentication required but not authenticated
    if (requireAuth && !state.isAuthenticated) {
      return <Navigate to={redirectTo} state={{ from: state.location || this.locationHook }} replace />;
    }

    // Authentication not required but authenticated (for login/register pages)
    if (!requireAuth && state.isAuthenticated) {
      return <Navigate to="/feed" replace />;
    }

    // All checks passed - render children
    return <>{children}</>;
  }

  private initializeAuthentication(): void {
    try {
      // Initialize auth hook
      this.authHook = mockUseFeatureAuth();

      // Initialize location hook
      this.locationHook = window.location as unknown as Location;

      this.setState({
        isAuthenticated: this.authHook.isAuthenticated,
        isLoading: false,
        isError: false,
        isInitialized: true,
        location: this.locationHook
      });
    } catch (error) {
      console.error('AuthGuard initialization error:', error);
      this.setState({
        isAuthenticated: false,
        isLoading: false,
        isError: true,
        isInitialized: true,
        location: window.location as unknown as Location
      });
    }
  }

  private checkAuthenticationRequirements(): void {
    const { requireAuth = true } = this.props;
    const { isAuthenticated } = this.state;

    // This logic is handled in render method
    // State updates will trigger re-render
  }

  private renderLoadingFallback(): ReactNode {
    return (
      <div className={this.getLoadingStyles()}>
        <div className={this.getSpinnerStyles()} />
        <p>Checking authentication...</p>
      </div>
    );
  }

  private renderErrorFallback(): ReactNode {
    return (
      <div className={this.getErrorStyles()}>
        <div className={this.getErrorIconStyles()}>❌</div>
        <p>Authentication service unavailable</p>
      </div>
    );
  }

  // Style methods
  private getLoadingStyles = (): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    min-height: 200px;
  `;

  private getSpinnerStyles = (): string => css`
    width: 24px;
    height: 24px;
    border: 2px solid #e5e7eb;
    border-top: 2px solid #3b82f6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  private getErrorStyles = (): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    min-height: 200px;
    color: #dc2626;
  `;

  private getErrorIconStyles = (): string => css`
    font-size: 24px;
    margin-bottom: 16px;
  `;
}

export default AuthGuard;
