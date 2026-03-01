/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { css } from '@emotion/css';

// Mock hook for now - in real implementation this would be replaced with HOC
const mockUseFeatureAuth = () => ({
  isAuthenticated: false,
  authData: {
    user: {
      permissions: ['user:read', 'user:write']
    }
  }
});

// Mock component for now - in real implementation this would be the converted class component
const MockLoadingSpinner = ({ size }: { size: string }) => (
  <div className={css`
    display: inline-block;
    width: ${size === 'sm' ? '16px' : size === 'md' ? '24px' : '32px'};
    height: ${size === 'sm' ? '16px' : size === 'md' ? '24px' : '32px'};
    border: 2px solid #f3f3f3;
    border-top: 2px solid #007bff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `} />
);

interface IProtectedRouteProps {
  children: ReactNode;
  requiredPermissions?: string[];
  fallback?: string;
}

interface IProtectedRouteState {
  isAuthenticated: boolean;
  authData: any;
  location: any;
  isLoading: boolean;
}

/**
 * Protected Route Class Component
 * 
 * Protects routes by checking authentication status and optional permissions.
 * Redirects unauthenticated users to signin page.
 * 
 * @param {IProtectedRouteProps} props - Component props
 * @param {ReactNode} props.children - Child components to render if authenticated
 * @param {string[]} props.requiredPermissions - Optional permissions required
 * @param {string} props.fallback - Optional redirect path (defaults to /signin)
 * @returns {JSX.Element} - Protected route component
 */
export class ProtectedRoute extends PureComponent<IProtectedRouteProps, IProtectedRouteState> {
  private featureAuth: any = null;

  constructor(props: IProtectedRouteProps) {
    super(props);
    
    this.featureAuth = mockUseFeatureAuth();
    
    this.state = {
      isAuthenticated: this.featureAuth.isAuthenticated,
      authData: this.featureAuth.authData,
      location: null, // Will be set in componentDidMount
      isLoading: false
    };
  }

  public override componentDidMount(): void {
    // Get location using React Router hooks
    // In a real implementation, this would be handled differently for class components
    this.setState({
      location: window.location
    });
  }

  public override componentDidUpdate(prevProps: IProtectedRouteProps): void {
    // Re-check authentication if needed
    const { isAuthenticated, authData } = this.featureAuth;
    
    if (isAuthenticated !== this.state.isAuthenticated || 
        authData !== this.state.authData) {
      this.setState({
        isAuthenticated,
        authData
      });
    }
  }

  public override componentWillUnmount(): void {
    // Component cleanup logic
  }

  public override render(): ReactNode {
    const { children, requiredPermissions = [], fallback = '/signin' } = this.props;
    const { isAuthenticated, authData, location, isLoading } = this.state;

    // Show loading spinner while checking authentication
    // Note: useFeatureAuth doesn't have isLoading, so we assume auth state is ready
    if (!authData && !isAuthenticated) {
      return <MockLoadingSpinner size="md" />;
    }

    // Redirect to signin if not authenticated
    if (!isAuthenticated) {
      return (
        <Navigate 
          to={fallback} 
          state={{ from: location }} 
          replace 
        />
      );
    }

    // Check permissions if required
    if (requiredPermissions.length > 0) {
      const hasPermission = requiredPermissions.every(permission =>
        authData?.user?.permissions?.includes(permission)
      );

      if (!hasPermission) {
        return <Navigate to="/unauthorized" replace />;
      }
    }

    // Render children if authenticated and authorized
    return <>{children}</>;
  }
}

export default ProtectedRoute;
