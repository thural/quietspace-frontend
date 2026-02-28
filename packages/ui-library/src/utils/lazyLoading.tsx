/**
 * Lazy Loading Implementation - Performance optimization with error boundaries
 *
 * Provides lazy loading utilities for atoms, molecules, and organisms
 * with comprehensive error boundaries and loading states.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Performance Optimization
 */

import * as React from 'react';
import { Component, ReactNode, ComponentType, lazy } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Loading fallback props
 */
export interface ILoadingFallbackProps {
  /** Component type being loaded */
  componentType: 'atom' | 'molecule' | 'organism';

  /** Component name */
  componentName: string;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Error fallback props
 */
export interface IErrorFallbackProps {
  /** Component type that failed */
  componentType: 'atom' | 'molecule' | 'organism';

  /** Component name */
  componentName: string;

  /** Error that occurred */
  error: Error;

  /** Retry function */
  onRetry: () => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Lazy component configuration
 */
export interface ILazyComponentConfig {
  /** Import path */
  importPath: string;

  /** Component type */
  componentType: 'atom' | 'molecule' | 'organism';

  /** Component name */
  componentName: string;

  /** Fallback component */
  fallback?: ComponentType<ILoadingFallbackProps>;

  /** Error boundary component */
  errorBoundary?: ComponentType<IErrorFallbackProps>;

  /** Loading delay (ms) */
  loadingDelay?: number;
}

/**
 * Default loading fallback component
 */
class DefaultLoadingFallback extends Component<ILoadingFallbackProps> {
  private createLoadingStyles = () => {
    const { theme } = this.props;

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};

      .loading-spinner {
        width: 1rem;
        height: 1rem;
        border: 2px solid ${theme.colors.border.medium};
        border-top: 2px solid ${theme.colors.brand[500]};
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-right: 0.5rem;
      }

      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
  };

  override render(): ReactNode {
    const { componentType, componentName } = this.props;

    return (
      <div className={this.createLoadingStyles()}>
        <div className="loading-spinner" aria-hidden="true" />
        <span>
          Loading {componentType} {componentName}...
        </span>
      </div>
    );
  }
}

/**
 * Default error fallback component
 */
class DefaultErrorFallback extends Component<IErrorFallbackProps> {
  private createErrorStyles = () => {
    const { theme } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      border: 1px solid ${theme.colors.semantic.error};
      border-radius: ${theme.radius.md};
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};

      .error-icon {
        width: 2rem;
        height: 2rem;
        color: ${theme.colors.semantic.error};
        margin-bottom: 0.5rem;
      }

      .error-title {
        font-weight: 600;
        margin-bottom: 0.25rem;
      }

      .error-message {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        margin-bottom: 1rem;
        text-align: center;
      }

      .retry-button {
        padding: 0.5rem 1rem;
        background-color: ${theme.colors.brand[500]};
        color: #ffffff;
        border: none;
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        font-size: ${theme.typography.fontSize.sm};
        font-weight: 500;
        transition: background-color 0.2s ease-in-out;

        &:hover {
          background-color: ${theme.colors.brand[600]};
        }

        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }
      }
    `;
  };

  override render(): ReactNode {
    const { componentType, componentName, error, onRetry } = this.props;

    return (
      <div className={this.createErrorStyles()}>
        <div className="error-icon" aria-hidden="true">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>

        <div className="error-title">
          Failed to load {componentType}
        </div>

        <div className="error-message">
          Could not load {componentName}. {error.message}
        </div>

        <button
          type="button"
          className="retry-button"
          onClick={onRetry}
        >
          Try Again
        </button>
      </div>
    );
  }
}

/**
 * Enhanced error boundary for lazy components
 */
class LazyComponentErrorBoundary extends Component<
  {
    children: ReactNode;
    fallback: ComponentType<IErrorFallbackProps>;
    componentType: 'atom' | 'molecule' | 'organism';
    componentName: string;
    theme: ThemeTokens;
  },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error(`Lazy loading error for ${this.props.componentType} ${this.props.componentName}:`, error, errorInfo);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  override render(): ReactNode {
    const { hasError, error } = this.state;
    const { children, fallback: Fallback, componentType, componentName, theme } = this.props;

    if (hasError && error) {
      return (
        <Fallback
          componentType={componentType}
          componentName={componentName}
          error={error}
          onRetry={this.handleRetry}
          theme={theme}
        />
      );
    }

    return children;
  }
}

/**
 * Lazy loading manager class
 */
class LazyLoadingManager {
  private lazyComponents = new Map<string, ComponentType<any>>();
  private loadingStates = new Map<string, boolean>();

  /**
   * Create lazy component with error boundary
   */
  createLazyComponent(config: ILazyComponentConfig, theme: ThemeTokens) {
    const {
      importPath,
      componentType,
      componentName,
      fallback: LoadingFallback = DefaultLoadingFallback,
      errorBoundary: ErrorFallback = DefaultErrorFallback,
      loadingDelay = 100
    } = config;

    const componentKey = `${componentType}-${componentName}`;

    // Create lazy component if not already created
    if (!this.lazyComponents.has(componentKey)) {
      const LazyComponent = lazy(() =>
        import(/* @vite-ignore */ importPath).catch(error => {
          console.error(`Failed to load ${componentType} ${componentName}:`, error);
          // Return a fallback component that throws the error
          return {
            default: () => {
              throw new Error(`Failed to load ${componentType} ${componentName}: ${error.message}`);
            }
          };
        })
      );

      this.lazyComponents.set(componentKey, LazyComponent);
    }

    const LazyComponent = this.lazyComponents.get(componentKey)!;

    // Create component with error boundary and loading fallback
    const LazyComponentWithBoundary = (props: any) => (
      <LazyComponentErrorBoundary
        componentType={componentType}
        componentName={componentName}
        fallback={ErrorFallback}
        theme={theme}
      >
        <React.Suspense
          fallback={
            <LoadingFallback
              componentType={componentType}
              componentName={componentName}
              theme={theme}
            />
          }
        >
          <LazyComponent {...props} />
        </React.Suspense>
      </LazyComponentErrorBoundary>
    );

    LazyComponentWithBoundary.displayName = `Lazy${componentType.charAt(0).toUpperCase() + componentType.slice(1)}${componentName}`;

    return LazyComponentWithBoundary;
  }

  /**
   * Preload component
   */
  async preloadComponent(config: ILazyComponentConfig): Promise<void> {
    const { importPath, componentType, componentName } = config;
    const componentKey = `${componentType}-${componentName}`;

    if (this.loadingStates.get(componentKey)) {
      return; // Already loading
    }

    this.loadingStates.set(componentKey, true);

    try {
      await import(/* @vite-ignore */ importPath);
    } catch (error) {
      console.error(`Failed to preload ${componentType} ${componentName}:`, error);
    } finally {
      this.loadingStates.set(componentKey, false);
    }
  }

  /**
   * Check if component is loaded
   */
  isComponentLoaded(componentType: string, componentName: string): boolean {
    const componentKey = `${componentType}-${componentName}`;
    return this.lazyComponents.has(componentKey);
  }

  /**
   * Get loading state
   */
  isComponentLoading(componentType: string, componentName: string): boolean {
    const componentKey = `${componentType}-${componentName}`;
    return this.loadingStates.get(componentKey) || false;
  }

  /**
   * Clear loaded components (for testing)
   */
  clearLoadedComponents(): void {
    this.lazyComponents.clear();
    this.loadingStates.clear();
  }
}

// Export singleton instance
const lazyLoadingManager = new LazyLoadingManager();

// Export utilities
export default lazyLoadingManager;
export {
  LazyLoadingManager,
  DefaultLoadingFallback,
  DefaultErrorFallback,
  LazyComponentErrorBoundary
};
