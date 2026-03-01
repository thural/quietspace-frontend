/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode, ComponentType } from 'react';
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

// Mock components for now - in real implementation these would be converted class components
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

const MockErrorComponent = ({ message }: { message: string }) => (
  <div className={css`
    padding: 20px;
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
    border-radius: 4px;
    text-align: center;
  `}>
    {message}
  </div>
);

interface IWithAuthProps {
  requiredPermissions?: string[];
  fallback?: ComponentType;
  showError?: boolean;
}

/**
 * withAuth Higher-Order Component Class
 * 
 * Higher-order component for component-level authentication guards.
 * Wraps components with authentication and authorization checks.
 * Renders fallback component or error if user is not authenticated/authorized.
 * 
 * @param {IWithAuthProps} options - Authentication options
 * @returns {Function} HOC function that wraps target component
 */
export const withAuth = <P extends object>(
  Component: ComponentType<P>,
  options: IWithAuthProps = {}
) => {
  const {
    requiredPermissions = [],
    fallback: FallbackComponent,
    showError = false
  } = options;

  return class AuthenticatedComponent extends PureComponent<P> {
    private featureAuth: any = null;

    constructor(props: P) {
      super(props);
      this.featureAuth = mockUseFeatureAuth();
    }

    public override render(): ReactNode {
      const { isAuthenticated, authData } = this.featureAuth;

      // Show loading spinner while checking authentication
      // Note: useFeatureAuth doesn't have isLoading, so we assume auth state is ready
      if (!authData && !isAuthenticated) {
        return <MockLoadingSpinner size="md" />;
      }

      // Show fallback component if provided and not authenticated
      if (!isAuthenticated && FallbackComponent) {
        return <FallbackComponent />;
      }

      // Show error if not authenticated and showError is true
      if (!isAuthenticated && showError) {
        return <MockErrorComponent message="Authentication required" />;
      }

      // Check permissions if required
      if (requiredPermissions.length > 0) {
        const hasPermission = requiredPermissions.every(permission =>
          authData?.user?.permissions?.includes(permission)
        );

        if (!hasPermission) {
          return <MockErrorComponent message="Insufficient permissions" />;
        }
      }

      // Render original component if authenticated and authorized
      return <Component {...this.props} />;
    }
  };
};

/**
 * useAuth Hook Class Implementation
 * 
 * Note: This is a mock implementation. In a real class-based architecture,
 * this would be replaced with a proper HOC or service injection.
 * 
 * @param {string[]} requiredPermissions - Optional permissions to check
 * @returns {Object} Authentication status and helper functions
 */
export const useAuth = (requiredPermissions: string[] = []) => {
  const featureAuth = mockUseFeatureAuth();

  const hasPermission = requiredPermissions.every(permission =>
    featureAuth.authData?.user?.permissions?.includes(permission)
  );

  const isAuthorized = featureAuth.isAuthenticated && hasPermission;

  return {
    isAuthenticated: featureAuth.isAuthenticated,
    isLoading: false, // useFeatureAuth doesn't provide loading state
    isAuthorized,
    hasPermission,
    user: featureAuth.authData?.user,
    isError: false,
    error: null
  };
};

/**
 * Permission Gate Class Component
 * 
 * Permission-based component renderer
 * 
 * @param {Object} props - Component props
 * @param {string[]} props.permissions - Required permissions
 * @param {ReactNode} props.children - Children to render if authorized
 * @param {ReactNode} props.fallback - Fallback to render if not authorized
 */
interface IPermissionGateProps {
  permissions: string[];
  children: ReactNode;
  fallback?: ReactNode;
}

interface IPermissionGateState {
  isAuthorized: boolean;
}

export class PermissionGate extends PureComponent<IPermissionGateProps, IPermissionGateState> {
  constructor(props: IPermissionGateProps) {
    super(props);
    
    const { permissions } = props;
    const authResult = useAuth(permissions);
    
    this.state = {
      isAuthorized: authResult.isAuthorized
    };
  }

  public override componentDidUpdate(prevProps: IPermissionGateProps): void {
    if (prevProps.permissions !== this.props.permissions) {
      const { permissions } = this.props;
      const authResult = useAuth(permissions);
      
      this.setState({
        isAuthorized: authResult.isAuthorized
      });
    }
  }

  public override render(): ReactNode {
    const { children, fallback = null } = this.props;
    const { isAuthorized } = this.state;

    return isAuthorized ? <>{children}</> : <>{fallback}</>;
  }
}

export default withAuth;
