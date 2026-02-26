import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import EnterpriseRoutes from './EnterpriseRoutesPattern';
import { IEnterpriseRoutesProps } from './interfaces/EnterpriseRoutesPattern';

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
class EnterpriseRoutesService {
  /**
   * Get all route layers with their configurations
   * 
   * @returns {IRouteLayer[]} Array of route layer configurations
   */
  getRouteLayers() {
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
  validateRouteAccess(layer: any): boolean {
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
}

/**
 * EnterpriseRoutes Container Component
 * 
 * Container component that manages all business logic for enterprise routes,
 * including state management, validation, and initialization.
 * Follows enterprise PureComponent pattern with comprehensive error handling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export class EnterpriseRoutesContainer extends PureComponent<IEnterpriseRoutesProps & { theme: ThemeTokens }, {
  hasError: boolean;
  error: Error | null;
}> {
  static displayName = 'EnterpriseRoutesContainer';

  static defaultProps: Partial<IEnterpriseRoutesProps> = {
    // Add default props if needed
  };

  private readonly enterpriseRoutesService: EnterpriseRoutesService;

  /**
   * Creates a new EnterpriseRoutesContainer instance.
   * 
   * @param {IEnterpriseRoutesProps & { theme: ThemeTokens }} props - Component props
   * @throws {Error} When required dependencies are missing
   */
  constructor(props: IEnterpriseRoutesProps & { theme: ThemeTokens }) {
    super(props);

    if (!props.theme) {
      throw new Error('EnterpriseRoutesContainer requires a theme prop');
    }

    this.enterpriseRoutesService = new EnterpriseRoutesService();

    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount - initialize routes
   */
  componentDidMount(): void {
    this.initializeRoutes();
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
   * Handle initialization callback from pure component
   */
  private handleInitialize = (): void => {
    this.initializeRoutes();
  };

  /**
   * Main render method
   */
  render(): ReactNode {
    const { theme, children, ...restProps } = this.props;
    const { hasError, error } = this.state;

    if (!theme) {
      throw new Error('EnterpriseRoutesContainer requires a theme prop');
    }

    return (
      <EnterpriseRoutes
        {...restProps}
        theme={theme}
        hasError={hasError}
        error={error}
        onInitialize={this.handleInitialize}
      >
        {children}
      </EnterpriseRoutes>
    );
  }

  /**
   * Public API methods for external control
   */

  /**
   * Get current error state
   */
  public getErrorState = () => {
    return {
      hasError: this.state.hasError,
      error: this.state.error
    };
  };

  /**
   * Reinitialize routes
   */
  public reinitialize = (): void => {
    this.initializeRoutes();
  };

  /**
   * Clear error state
   */
  public clearError = (): void => {
    this.setState({ hasError: false, error: null });
  };
}

export default EnterpriseRoutesContainer;
