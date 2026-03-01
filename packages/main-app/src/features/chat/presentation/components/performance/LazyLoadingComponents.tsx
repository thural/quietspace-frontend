/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode, Suspense, lazy, ComponentType, Component } from 'react';
import { css } from '@emotion/css';

// Mock components for now - in real implementation these would be actual components
const MockContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
    background: #f9fafb;
    border-radius: 8px;
    border: 1px solid #e5e7eb;
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockFlexContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px;
    background: #fef2f2;
    border-radius: 8px;
    border: 1px solid #fecaca;
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockTypography = ({ children, className }: { 
  children: ReactNode; 
  className?: string;
}) => (
  <div className={`${css`
    font-size: 14px;
    color: #374151;
    line-height: 1.5;
  `} ${className || ''}`}>
    {children}
  </div>
);

// Mock icons
const MockLoaderIcon = () => (
  <div className={css`
    font-size: 24px;
    color: #3b82f6;
    animation: spin 1s linear infinite;
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `}>⚙️</div>
);

const MockAlertTriangleIcon = () => (
  <div className={css`
    font-size: 24px;
    color: #dc2626;
  `}>⚠️</div>
);

const MockRefreshIcon = () => (
  <div className={css`
    font-size: 16px;
    color: white;
  `}>🔄</div>
);

// Lazy loading configuration
interface ILazyLoadConfig {
  fallback?: ReactNode;
  errorFallback?: ReactNode;
  delay?: number;
  retryDelay?: number;
  maxRetries?: number;
  preload?: boolean;
  rootMargin?: string;
  threshold?: number;
}

// Default configuration
const DEFAULT_CONFIG: ILazyLoadConfig = {
  delay: 200,
  retryDelay: 1000,
  maxRetries: 3,
  preload: false,
  rootMargin: '50px',
  threshold: 0.1
};

/**
 * Default loading fallback component
 */
class DefaultLoadingFallback extends PureComponent {
  public override render(): ReactNode {
    return (
      <MockContainer>
        <div className={css`
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        `}>
          <MockLoaderIcon />
          <MockTypography>Loading component...</MockTypography>
        </div>
      </MockContainer>
    );
  }
}

/**
 * Default error fallback component
 */
class DefaultErrorFallback extends PureComponent {
  private handleReload = (): void => {
    window.location.reload();
  };

  public override render(): ReactNode {
    return (
      <MockContainer>
        <div className={css`
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        `}>
          <MockAlertTriangleIcon />
          <MockTypography className={css`
            color: #991b1b;
          `}>Failed to load component</MockTypography>
          <button
            onClick={this.handleReload}
            className={css`
              padding: 8px 16px;
              background: #dc2626;
              color: white;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              display: flex;
              align-items: center;
              gap: 8px;
              
              &:hover {
                background: #b91c1c;
              }
            `}
          >
            <MockRefreshIcon />
            <span>Retry</span>
          </button>
        </div>
      </MockContainer>
    );
  }
}

/**
 * Error boundary for lazy loaded components
 */
interface ILazyErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  retryCount: number;
}

interface ILazyErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  maxRetries?: number;
}

class LazyErrorBoundary extends PureComponent<ILazyErrorBoundaryProps, ILazyErrorBoundaryState> {
  constructor(props: ILazyErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, retryCount: 0 };
  }

  static getDerivedStateFromError(error: Error): ILazyErrorBoundaryState {
    return { hasError: true, error, retryCount: 0 };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Lazy loading error:', error, errorInfo);
  }

  private handleRetry = (): void => {
    const { maxRetries = 3 } = this.props;
    if (this.state.retryCount < maxRetries) {
      this.setState(prev => ({
        hasError: false,
        error: undefined,
        retryCount: prev.retryCount + 1
      }));
    }
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback || <DefaultErrorFallback />;
    }

    return this.props.children;
  }
}

/**
 * Lazy loading wrapper component
 */
interface ILazyLoadWrapperProps {
  children: ReactNode;
  config?: ILazyLoadConfig;
  className?: string;
}

class LazyLoadWrapper extends PureComponent<ILazyLoadWrapperProps> {
  public override render(): ReactNode {
    const { children, config = DEFAULT_CONFIG, className = '' } = this.props;
    const { maxRetries } = config;

    return (
      <LazyErrorBoundary
        fallback={config.errorFallback}
        maxRetries={maxRetries}
      >
        <Suspense fallback={config.fallback}>
          <div className={className}>
            {children}
          </div>
        </Suspense>
      </LazyErrorBoundary>
    );
  }
}

/**
 * Higher-order component for lazy loading
 */
export function withLazyLoad<P extends object>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  config: ILazyLoadConfig = {}
) {
  const LazyComponent = lazy(importFunc);

  return React.forwardRef<any, P>((props, ref) => (
    <LazyLoadWrapper config={config}>
      <LazyComponent {...props} ref={ref} />
    </LazyLoadWrapper>
  ));
}

/**
 * Create a lazy loaded component with custom configuration
 */
export function createLazyComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  config: ILazyLoadConfig = {}
) {
  return lazy(importFunc);
}

/**
 * Intersection Observer Hook for lazy loading
 */
export function useIntersectionObserver(
  ref: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
): boolean {
  const [isIntersecting, setIsIntersecting] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref, options]);

  return isIntersecting;
}

/**
 * Lazy loading hook with intersection observer
 */
interface ILazyLoadResult {
  isLoaded: boolean;
  isLoading: boolean;
  error: Error | null;
  load: () => Promise<void>;
}

export function useLazyLoad(
  shouldLoad: boolean,
  loadFunc: () => Promise<void>,
  options: IntersectionObserverInit = {}
): ILazyLoadResult {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const load = React.useCallback(async () => {
    if (isLoaded || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      await loadFunc();
      setIsLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [shouldLoad, isLoaded, isLoading, loadFunc]);

  React.useEffect(() => {
    if (shouldLoad && !isLoaded && !isLoading) {
      load();
    }
  }, [shouldLoad, isLoaded, isLoading, load]);

  return { isLoaded, isLoading, error, load };
}

/**
 * Lazy loading component with intersection observer
 */
interface ILazyLoadOnScrollProps {
  children: ReactNode;
  fallback?: ReactNode;
  rootMargin?: string;
  threshold?: number;
  className?: string;
}

class LazyLoadOnScroll extends PureComponent<ILazyLoadOnScrollProps, { shouldLoad: boolean }> {
  constructor(props: ILazyLoadOnScrollProps) {
    super(props);
    this.state = { shouldLoad: false };
  }

  private elementRef = React.createRef<HTMLDivElement>();

  public override componentDidMount(): void {
    const { rootMargin = '50px', threshold = 0.1 } = this.props;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.setState({ shouldLoad: true });
        }
      },
      { rootMargin, threshold }
    );

    if (this.elementRef.current) {
      observer.observe(this.elementRef.current);
    }
  }

  public override render(): ReactNode {
    const { children, fallback = <DefaultLoadingFallback />, className = '' } = this.props;
    const { shouldLoad } = this.state;

    return (
      <div ref={this.elementRef} className={className}>
        {shouldLoad ? (
          <Suspense fallback={fallback}>
            {children}
          </Suspense>
        ) : (
          fallback
        )}
      </div>
    );
  }
}

/**
 * Preload component utility
 */
export function preloadComponent(importFunc: () => Promise<{ default: any }>): void {
  // Start loading component in background
  importFunc();
}

/**
 * Batch preload multiple components
 */
export function preloadComponents(importFuncs: Array<() => Promise<{ default: any }>>): void {
  importFuncs.forEach(importFunc => {
    // Start loading each component with a small delay to avoid overwhelming network
    setTimeout(importFunc, Math.random() * 1000);
  });
}

/**
 * Lazy loading with retry mechanism
 */
interface ILazyLoadWithRetryProps {
  children: ReactNode;
  importFunc: () => Promise<{ default: any }>;
  maxRetries?: number;
  retryDelay?: number;
  fallback?: ReactNode;
  errorFallback?: ReactNode;
}

class LazyLoadWithRetry extends PureComponent<ILazyLoadWithRetryProps, { 
  retryCount: number; 
  error: Error | null;
  LazyComponent: any;
}> {
  constructor(props: ILazyLoadWithRetryProps) {
    super(props);
    this.state = { 
      retryCount: 0, 
      error: null,
      LazyComponent: this.createLazyComponent()
    };
  }

  private createLazyComponent = () => {
    const { importFunc } = this.props;
    
    return lazy(() => {
      return importFunc().catch(err => {
        this.setState({ error: err instanceof Error ? err : new Error('Import failed') });
        throw err;
      });
    });
  };

  private handleRetry = (): void => {
    const { maxRetries = 3 } = this.props;
    if (this.state.retryCount < maxRetries) {
      this.setState(prev => ({ 
        retryCount: prev.retryCount + 1,
        error: null,
        LazyComponent: this.createLazyComponent()
      }));
      // Force re-import by creating a new lazy component
      window.location.reload();
    }
  };

  public override componentDidUpdate(prevProps: ILazyLoadWithRetryProps): void {
    if (prevProps.importFunc !== this.props.importFunc) {
      this.setState({ 
        LazyComponent: this.createLazyComponent(),
        error: null,
        retryCount: 0
      });
    }
  }

  public override componentDidMount(): void {
    const { error, retryCount, maxRetries = 3, retryDelay = 1000 } = this.props;
    
    if (error && retryCount < maxRetries) {
      const timer = setTimeout(() => {
        this.handleRetry();
      }, retryDelay * Math.pow(2, retryCount)); // Exponential backoff

      // Note: In a real implementation, we'd store the timer ID for cleanup
    }
  }

  public override render(): ReactNode {
    const { 
      children, 
      maxRetries = 3, 
      retryDelay = 1000,
      fallback = <DefaultLoadingFallback />, 
      errorFallback = <DefaultErrorFallback /> 
    } = this.props;
    const { retryCount, error, LazyComponent } = this.state;

    if (error) {
      return (
        <MockFlexContainer>
          <MockAlertTriangleIcon />
          <MockTypography className={css`
            color: #991b1b;
            margin-bottom: 12px;
          `}>Failed to load component</MockTypography>
          <MockTypography className={css`
            font-size: 14px;
            color: #6b7280;
            margin-bottom: 16px;
          `}>{error.message}</MockTypography>
          <MockTypography className={css`
            font-size: 14px;
            color: #6b7280;
            margin-bottom: 16px;
          `}>Retry {retryCount} of {maxRetries}</MockTypography>
          <button
            onClick={this.handleRetry}
            className={css`
              padding: 8px 16px;
              background: #dc2626;
              color: white;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              display: flex;
              align-items: center;
              gap: 8px;
              
              &:hover {
                background: #b91c1c;
              }
            `}
          >
            <MockRefreshIcon />
            <span>Retry</span>
          </button>
        </MockFlexContainer>
      );
    }

    return (
      <Suspense fallback={fallback}>
        <LazyComponent />
      </Suspense>
    );
  }
}

/**
 * Performance monitoring for lazy loading
 */
interface ILazyLoadMetrics {
  loadTime: number;
  componentCount: number;
  successCount: number;
  errorCount: number;
  averageLoadTime: number;
}

export function useLazyLoadPerformance() {
  const [metrics, setMetrics] = React.useState<ILazyLoadMetrics>({
    loadTime: 0,
    componentCount: 0,
    successCount: 0,
    errorCount: 0,
    averageLoadTime: 0
  });

  const recordLoadStart = React.useCallback((componentName: string) => {
    const startTime = performance.now();
    return () => {
      const loadTime = performance.now() - startTime;

      setMetrics(prev => ({
        ...prev,
        loadTime,
        componentCount: prev.componentCount + 1,
        successCount: prev.successCount + 1,
        averageLoadTime: ((prev.averageLoadTime * prev.successCount) + loadTime) / (prev.successCount + 1)
      }));

      console.log(`Lazy load ${componentName}: ${loadTime.toFixed(2)}ms`);
    };
  }, []);

  const recordError = React.useCallback((componentName: string, error: Error) => {
    setMetrics(prev => ({
      ...prev,
      componentCount: prev.componentCount + 1,
      errorCount: prev.errorCount + 1
    }));

    console.error(`Lazy load error ${componentName}:`, error);
  }, []);

  return {
    metrics,
    recordLoadStart,
    recordError
  };
}

/**
 * Lazy loading configuration provider
 */
interface ILazyLoadConfigContextType {
  config: ILazyLoadConfig;
  updateConfig: (config: Partial<ILazyLoadConfig>) => void;
}

const LazyLoadConfigContext = React.createContext<ILazyLoadConfigContextType | null>(null);

interface ILazyLoadConfigProviderProps {
  children: ReactNode;
  config?: Partial<ILazyLoadConfig>;
}

class LazyLoadConfigProvider extends PureComponent<ILazyLoadConfigProviderProps, { config: ILazyLoadConfig }> {
  constructor(props: ILazyLoadConfigProviderProps) {
    super(props);
    this.state = {
      config: {
        ...DEFAULT_CONFIG,
        ...props.config
      }
    };
  }

  private updateConfig = (newConfig: Partial<ILazyLoadConfig>): void => {
    this.setState(prev => ({ 
      config: { ...prev.config, ...newConfig } 
    }));
  };

  public override componentDidUpdate(prevProps: ILazyLoadConfigProviderProps): void {
    if (prevProps.config !== this.props.config) {
      this.setState(prev => ({
        config: { ...prev.config, ...this.props.config }
      }));
    }
  }

  public override render(): ReactNode {
    const { children } = this.props;
    const { config } = this.state;

    return (
      <LazyLoadConfigContext.Provider value={{ config, updateConfig: this.updateConfig }}>
        {children}
      </LazyLoadConfigContext.Provider>
    );
  }
}

export const useLazyLoadConfig = (): ILazyLoadConfigContextType => {
  const context = React.useContext(LazyLoadConfigContext);
  if (!context) {
    throw new Error('useLazyLoadConfig must be used within LazyLoadConfigProvider');
  }
  return context;
};

/**
 * Utility function to create lazy loaded components with consistent configuration
 */
export function createLazyComponentFactory(defaultConfig: Partial<ILazyLoadConfig> = {}) {
  return {
    create: <T extends ComponentType<any>>(
      importFunc: () => Promise<{ default: T }>,
      config: Partial<ILazyLoadConfig> = {}
    ) => {
      const finalConfig = { ...DEFAULT_CONFIG, ...defaultConfig, ...config };
      return createLazyComponent(importFunc, finalConfig);
    },

    withHOC: <P extends object>(
      importFunc: () => Promise<{ default: ComponentType<P> }>,
      config: Partial<ILazyLoadConfig> = {}
    ) => {
      const finalConfig = { ...DEFAULT_CONFIG, ...defaultConfig, ...config };
      return withLazyLoad(importFunc, finalConfig);
    }
  };
}

// Export commonly used lazy loading patterns
export const LazyLoadingPatterns = {
  // For heavy components
  heavy: {
    fallback: <DefaultLoadingFallback />,
    delay: 500,
    rootMargin: '100px'
  },

  // For critical components
  critical: {
    fallback: <DefaultLoadingFallback />,
    delay: 100,
    rootMargin: '25px',
    preload: true
  },

  // For non-critical components
  nonCritical: {
    fallback: <DefaultLoadingFallback />,
    delay: 1000,
    rootMargin: '200px'
  },

  // For image components
  image: {
    fallback: <DefaultLoadingFallback />,
    delay: 300,
    rootMargin: '50px'
  }
};

export default {
  LazyLoadWrapper,
  withLazyLoad,
  createLazyComponent,
  LazyLoadOnScroll,
  LazyLoadWithRetry,
  LazyLoadConfigProvider,
  useLazyLoadConfig,
  createLazyComponentFactory,
  LazyLoadingPatterns,
  preloadComponent,
  preloadComponents,
  useIntersectionObserver,
  useLazyLoad,
  useLazyLoadPerformance
};
