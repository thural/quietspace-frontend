import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AuthGuard from './AuthGuard';
import ProtectedRoute from './ProtectedRoute';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IEnterpriseRoutesProps, IEnterpriseRoutesState, IRouteLayer, IEnterpriseRoutesService } from './interfaces/EnterpriseRoutesPattern';

/**
 * EnterpriseRoutes Service - Handles route layer management and validation
 */
class EnterpriseRoutesService {
  /**
   * Get all route layers with their configurations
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
   */
  validateRouteAccess(layer: IRouteLayer): boolean {
    // For now, all routes are considered valid
    // In a real implementation, this would check user permissions
    return true;
  }

  /**
   * Handle route errors
   */
  handleError(error: Error): void {
    console.error('EnterpriseRoutes error:', error);
  }

  /**
   * Get fallback component for Suspense
   */
  getFallbackComponent(): React.ReactNode {
    return <div>Loading...</div>;
  }

  /**
   * Render public routes
   */
  renderPublicRoutes(): React.ReactNode {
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
   */
  renderAuthRoutes(): React.ReactNode {
    return (
      <Route
        path="/auth"
        element={
          <AuthGuard requireAuth={false}>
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
   */
  renderProtectedRoutes(): React.ReactNode {
    return (
      <Route
        path="/app"
        element={
          <AuthGuard requireAuth={true}>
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
   */
  renderRoleBasedRoutes(): React.ReactNode {
    return (
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredPermissions={['system:admin']}>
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
   */
  renderErrorRoutes(): React.ReactNode {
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
 * EnterpriseRoutes Component - Class-based implementation
 * 
 * Enterprise-grade route configuration with layered authentication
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
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class EnterpriseRoutes extends BaseClassComponent<IEnterpriseRoutesProps, IEnterpriseRoutesState> {
  private enterpriseRoutesService: EnterpriseRoutesService;

  constructor(props: IEnterpriseRoutesProps) {
    super(props);

    this.enterpriseRoutesService = new EnterpriseRoutesService();

    this.state = {
      isMounted: false,
      hasError: false,
      error: null
    };
  }

  override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeRoutes();
  }

  override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Initialize routes and validate configuration
   */
  private initializeRoutes = (): void => {
    try {
      const routeLayers = this.enterpriseRoutesService.getRouteLayers();

      // Validate all route layers
      for (const layer of routeLayers) {
        if (!this.enterpriseRoutesService.validateRouteAccess(layer)) {
          throw new Error(`Invalid route layer configuration: ${layer.id}`);
        }
      }

      this.setState({ hasError: false, error: null });

    } catch (error) {
      this.enterpriseRoutesService.handleError(error as Error);
      this.setState({ hasError: true, error: error as Error });
    }
  };

  /**
   * Render error state
   */
  private renderErrorState = (): React.ReactNode => {
    return (
      <div>
        <h2>Route Configuration Error</h2>
        <p>There was an error loading the application routes.</p>
        <p>Please refresh the page or contact support.</p>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): React.ReactNode {
    // Error state
    if (this.state.hasError) {
      return this.renderErrorState();
    }

    return (
      <Suspense fallback={this.enterpriseRoutesService.getFallbackComponent()}>
        <Routes>
          {/* === LAYER 1: PUBLIC ROUTES === */}
          {this.enterpriseRoutesService.renderPublicRoutes()}

          {/* === LAYER 2: AUTH ROUTES (Unauthenticated Only) === */}
          {this.enterpriseRoutesService.renderAuthRoutes()}

          {/* === LAYER 3: PROTECTED ROUTES (Authentication Required) === */}
          {this.enterpriseRoutesService.renderProtectedRoutes()}

          {/* === LAYER 4: ROLE-BASED ROUTES === */}
          {this.enterpriseRoutesService.renderRoleBasedRoutes()}

          {/* === LAYER 5: ERROR ROUTES === */}
          {this.enterpriseRoutesService.renderErrorRoutes()}
        </Routes>
      </Suspense>
    );
  }
}

export default EnterpriseRoutes;
