import React, { Suspense, PureComponent, ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import AuthGuard from './AuthGuard';
import ProtectedRoute from './ProtectedRoute';
import { IEnterpriseRoutesProps, IRouteLayer, IEnterpriseRoutesService } from './interfaces/EnterpriseRoutesPattern';

/**
 * EnterpriseRoutes Service - Handles route layer management and validation
 * 
 * Enterprise service class that encapsulates route management logic
 * following SOLID principles with proper separation of concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
class EnterpriseRoutesService implements IEnterpriseRoutesService {
  /**
   * Get all route layers with their configurations
   * 
   * @returns {IRouteLayer[]} Array of route layer configurations
   */
  getRouteLayers(): IRouteLayer[] {
    return [
      {
        id: 'public',
        name: 'Public Routes',
        description: 'No authentication required - accessible by anyone',
        requiresAuth: false
      },
      {
        id: 'auth',
        name: 'Auth Routes',
        description: 'Only for users NOT logged in - redirect authenticated users to dashboard',
        requiresAuth: false
      },
      {
        id: 'protected',
        name: 'Protected Routes',
        description: 'Only for authenticated users - redirect unauthenticated to login',
        requiresAuth: true
      },
      {
        id: 'role-based',
        name: 'Role-Based Routes',
        description: 'Require specific permissions - show unauthorized if insufficient permissions',
        requiresAuth: true,
        requiredPermissions: ['system:admin']
      },
      {
        id: 'error',
        name: 'Error Routes',
        description: 'Handle 404, unauthorized, etc. - provide user-friendly error pages',
        requiresAuth: false
      }
    ];
  }

  /**
   * Validate route access for a given layer
   * 
   * @param {IRouteLayer} layer - Route layer to validate
   * @returns {boolean} True if route access is valid
   */
  validateRouteAccess(layer: IRouteLayer): boolean {
    // For now, all routes are considered valid
    // In a real implementation, this would check user permissions
    return true;
  }

  /**
   * Handle route errors with enterprise logging
   * 
   * @param {Error} error - The error to handle
   * @returns {void}
   */
  handleError(error: Error): void {
    console.error('EnterpriseRoutes error:', error);
    // Additional error reporting could be added here
  }

  /**
   * Get fallback component for Suspense
   * 
   * @returns {React.ReactNode} Fallback component
   */
  getFallbackComponent(): React.ReactNode {
    return <div>Loading...</div>;
  }

  /**
   * Render public routes
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {React.ReactNode} Rendered public routes
   */
  renderPublicRoutes(theme: ThemeTokens): React.ReactNode {
    return (
      <>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/about" element={<div>About Page</div>} />
        <Route path="/contact" element={<div>Contact Page</div>} />
      </>
    );
  }

  /**
   * Render auth routes (unauthenticated only)
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {React.ReactNode} Rendered auth routes
   */
  renderAuthRoutes(theme: ThemeTokens): React.ReactNode {
    return (
      <Route
        path="/auth"
        element={
          <AuthGuard requireAuth={false} theme={theme}>
            <Routes>
              <Route path="login" element={<div>Login Page</div>} />
              <Route path="register" element={<div>Register Page</div>} />
              <Route path="forgot-password" element={<div>Forgot Password Page</div>} />
              <Route path="*" element={<Navigate to="/auth/login" replace />} />
            </Routes>
          </AuthGuard>
        }
      />
    );
  }

  /**
   * Render protected routes (authentication required)
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {React.ReactNode} Rendered protected routes
   */
  renderProtectedRoutes(theme: ThemeTokens): React.ReactNode {
    return (
      <Route
        path="/app"
        element={
          <AuthGuard requireAuth={true} theme={theme}>
            <Routes>
              <Route path="dashboard" element={<div>Dashboard</div>} />
              <Route path="profile" element={<div>Profile</div>} />
              <Route path="settings" element={<div>Settings</div>} />
              <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
            </Routes>
          </AuthGuard>
        }
      />
    );
  }

  /**
   * Render role-based routes
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {React.ReactNode} Rendered role-based routes
   */
  renderRoleBasedRoutes(theme: ThemeTokens): React.ReactNode {
    return (
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredPermissions={['system:admin']} theme={theme}>
            <Routes>
              <Route path="panel" element={<div>Admin Panel</div>} />
              <Route path="users" element={<div>User Management</div>} />
              <Route path="settings" element={<div>System Settings</div>} />
              <Route path="*" element={<Navigate to="/admin/panel" replace />} />
            </Routes>
          </ProtectedRoute>
        }
      />
    );
  }

  /**
   * Render error routes
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {React.ReactNode} Rendered error routes
   */
  renderErrorRoutes(theme: ThemeTokens): React.ReactNode {
    return (
      <>
        <Route path="/unauthorized" element={<div>Unauthorized Access</div>} />
        <Route path="/404" element={<div>Page Not Found</div>} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </>
    );
  }
}

/**
 * EnterpriseRoutes Component - Pure Presentational Implementation
 * 
 * Pure presentational component that renders enterprise route configuration.
 * This component only handles UI rendering based on props passed from container.
 * 
 * Architecture Pattern:
 * 
 * 1. PUBLIC ROUTES
 *    - No authentication required
 *    - Accessible by anyone
 *    - Examples: Home, About, Contact
 * 
 * 2. AUTH ROUTES (Unauthenticated Only)
 *    - Only for users NOT logged in
 *    - Redirect authenticated users to dashboard
 *    - Examples: Login, Register, Forgot Password
 * 
 * 3. PROTECTED ROUTES (Authentication Required)
 *    - Only for authenticated users
 *    - Redirect unauthenticated to login
 *    - Examples: Dashboard, Profile, Settings
 * 
 * 4. ROLE-BASED ROUTES
 *    - Require specific permissions
 *    - Show unauthorized if insufficient permissions
 *    - Examples: Admin Panel, User Management
 * 
 * 5. ERROR ROUTES
 *    - Handle 404, unauthorized, etc.
 *    - Provide user-friendly error pages
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 * 
 * @param {IEnterpriseRoutesProps} props - Component props
 * @param {ThemeTokens} props.theme - Theme tokens for styling
 * @param {boolean} props.hasError - Error state from container
 * @param {Error | null} props.error - Error object from container
 * @param {Function} props.onInitialize - Initialize handler from container
 * @returns {JSX.Element} - Enterprise routes component
 */
class EnterpriseRoutes extends PureComponent<IEnterpriseRoutesProps & {
  theme: ThemeTokens;
  hasError: boolean;
  error: Error | null;
  onInitialize: () => void;
}> {
  static displayName = 'EnterpriseRoutes';

  private readonly enterpriseRoutesService: EnterpriseRoutesService;

  /**
   * Creates a new EnterpriseRoutes instance.
   * 
   * @param {IEnterpriseRoutesProps & { theme: ThemeTokens; hasError: boolean; error: Error | null; onInitialize: Function }} props - Component props
   */
  constructor(props: IEnterpriseRoutesProps & {
    theme: ThemeTokens;
    hasError: boolean;
    error: Error | null;
    onInitialize: () => void;
  }) {
    super(props);
    this.enterpriseRoutesService = new EnterpriseRoutesService();
  }

  /**
   * Component did mount - initialize routes
   */
  componentDidMount(): void {
    this.props.onInitialize();
  }

  /**
   * Render error state
   * 
   * @returns {React.ReactNode} Error state component
   */
  private renderErrorState = (): ReactNode => {
    const { theme, error } = this.props;

    return (
      <div style={{
        padding: theme.spacing?.lg || '24px',
        textAlign: 'center',
        color: theme.colors?.text?.primary || '#333'
      }}>
        <h2>Route Configuration Error</h2>
        <p>There was an error loading application routes.</p>
        <p>Please refresh the page or contact support.</p>
        {error && (
          <details style={{ marginTop: theme.spacing?.md || '16px' }}>
            <summary>Error Details</summary>
            <pre style={{
              textAlign: 'left',
              fontSize: '12px',
              color: theme.colors?.text?.secondary || '#666'
            }}>
              {error.message}
            </pre>
          </details>
        )}
      </div>
    );
  };

  /**
   * Main render method - pure presentational rendering
   * 
   * @returns {ReactNode} Rendered component
   */
  override render(): ReactNode {
    const { theme, hasError, error } = this.props;

    if (!theme) {
      throw new Error('EnterpriseRoutes component requires a theme prop');
    }

    // Error state
    if (hasError) {
      return this.renderErrorState();
    }

    return (
      <Suspense fallback={this.enterpriseRoutesService.getFallbackComponent()}>
        <Routes>
          {/* === LAYER 1: PUBLIC ROUTES === */}
          {this.enterpriseRoutesService.renderPublicRoutes(theme)}

          {/* === LAYER 2: AUTH ROUTES (Unauthenticated Only) === */}
          {this.enterpriseRoutesService.renderAuthRoutes(theme)}

          {/* === LAYER 3: PROTECTED ROUTES (Authentication Required) === */}
          {this.enterpriseRoutesService.renderProtectedRoutes(theme)}

          {/* === LAYER 4: ROLE-BASED ROUTES === */}
          {this.enterpriseRoutesService.renderRoleBasedRoutes(theme)}

          {/* === LAYER 5: ERROR ROUTES === */}
          {this.enterpriseRoutesService.renderErrorRoutes(theme)}
        </Routes>
      </Suspense>
    );
  }
}

export default EnterpriseRoutes;
