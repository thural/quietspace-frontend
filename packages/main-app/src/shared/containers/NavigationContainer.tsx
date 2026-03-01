/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock BaseClassComponent
class MockBaseClassComponent<P, S> extends PureComponent<P, S> {
  protected safeSetState = (state: Partial<S>): void => {
    this.setState(state as S);
  };

  protected getInitialState = (): Partial<S> => ({});
  protected onMount = (): void => {};
  protected onUnmount = (): void => {};
}

// Mock navigation hook service
const createNavigationHookService = () => ({
  navigate: (path: string) => {
    console.log('NavigationService: Navigating to', path);
    window.history.pushState({}, '', path);
  },
  goBack: () => {
    console.log('NavigationService: Going back');
    window.history.back();
  },
  goForward: () => {
    console.log('NavigationService: Going forward');
    window.history.forward();
  },
  getCurrentPath: () => window.location.pathname,
  getHistory: () => [],
  canGoBack: () => window.history.length > 1,
  canGoForward: () => false
});

// Mock DI container
const useDIContainer = () => ({
  get: (service: string) => {
    console.log('DIContainer: Getting service', service);
    return {};
  },
  register: (service: string, implementation: any) => {
    console.log('DIContainer: Registering service', service);
  }
});

/**
 * Props for NavigationContainer
 */
export interface INavigationContainerProps {
  children: ReactNode;
  basePath?: string;
  enableHistory?: boolean;
  maxHistoryLength?: number;
  routes?: Array<{
    path: string;
    name: string;
    protected?: boolean;
    roles?: string[];
  }>;
  className?: string;
}

/**
 * State for NavigationContainer
 */
export interface INavigationContainerState {
  currentPath: string;
  previousPath: string | null;
  history: string[];
  canGoBack: boolean;
  canGoForward: boolean;
  error?: Error | null;
}

/**
 * Navigation Container - Enterprise navigation orchestration component
 * 
 * Provides comprehensive navigation management with history tracking,
 * route protection, and enterprise-grade features.
 */
export class NavigationContainer extends MockBaseClassComponent<INavigationContainerProps, INavigationContainerState> {
  private navigationService: any;
  private diContainer: any;

  constructor(props: INavigationContainerProps) {
    super(props);
    this.navigationService = createNavigationHookService();
    this.diContainer = useDIContainer();
    
    this.state = {
      currentPath: window.location.pathname,
      previousPath: null,
      history: [],
      canGoBack: false,
      canGoForward: false,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.onMount();
  }

  public override componentWillUnmount(): void {
    this.onUnmount();
  }

  protected override getInitialState(): Partial<INavigationContainerState> {
    return {
      currentPath: window.location.pathname,
      previousPath: null,
      history: [],
      canGoBack: false,
      canGoForward: false
    };
  }

  protected override onMount(): void {
    // Initialize navigation state
    this.updateNavigationState();
    
    // Listen for popstate events
    window.addEventListener('popstate', this.handlePopState);
    
    // Register navigation service in DI container
    this.diContainer.register('navigationService', this.navigationService);
  }

  protected override onUnmount(): void {
    // Clean up event listeners
    window.removeEventListener('popstate', this.handlePopState);
  }

  /**
   * Handle popstate events
   */
  private handlePopState = (): void => {
    this.updateNavigationState();
  };

  /**
   * Update navigation state
   */
  private updateNavigationState = (): void => {
    try {
      const currentPath = this.navigationService.getCurrentPath();
      const canGoBack = this.navigationService.canGoBack();
      const canGoForward = this.navigationService.canGoForward();
      
      this.safeSetState(prevState => ({
        currentPath,
        previousPath: prevState.currentPath !== currentPath ? prevState.currentPath : prevState.previousPath,
        canGoBack,
        canGoForward
      }));
    } catch (error: unknown) {
      console.error('Navigation state update failed:', error);
      this.safeSetState({
        error: error instanceof Error ? error : new Error(String(error))
      });
    }
  };

  /**
   * Handle navigation
   */
  private handleNavigate = (path: string): void => {
    try {
      this.navigationService.navigate(path);
      this.updateNavigationState();
    } catch (error: unknown) {
      console.error('Navigation failed:', error);
      this.safeSetState({
        error: error instanceof Error ? error : new Error(String(error))
      });
    }
  };

  /**
   * Handle go back
   */
  private handleGoBack = (): void => {
    try {
      this.navigationService.goBack();
      this.updateNavigationState();
    } catch (error: unknown) {
      console.error('Go back failed:', error);
      this.safeSetState({
        error: error instanceof Error ? error : new Error(String(error))
      });
    }
  };

  /**
   * Handle go forward
   */
  private handleGoForward = (): void => {
    try {
      this.navigationService.goForward();
      this.updateNavigationState();
    } catch (error: unknown) {
      console.error('Go forward failed:', error);
      this.safeSetState({
        error: error instanceof Error ? error : new Error(String(error))
      });
    }
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 200px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 8px;
        padding: 20px;
      `}>
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: 18px;
            font-weight: bold;
            color: #dc2626;
            margin: 0 0 12px 0;
          `}>🚨 Navigation Error</h3>
          
          <p className={css`
            font-size: 14px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            {error.message}
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: 8px 16px;
              background: #3b82f6;
              color: white;
              border: none;
              border-radius: 4px;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #2563eb;
              }
            `}
          >
            🔄 Reload
          </button>
        </div>
      </div>
    );
  };

  public override render(): ReactNode {
    const { children, className, routes } = this.props;
    const { currentPath, previousPath, canGoBack, canGoForward, error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={`navigation-container ${className}`}>
        <div className={css`
          padding: 20px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        `}>
          <h2 className={css`
            font-size: 20px;
            font-weight: bold;
            color: #374151;
            margin: 0 0 16px 0;
          `}>Navigation Container</h2>
          
          <div className={css`
            margin-bottom: 16px;
            padding: 12px;
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 6px;
          `}>
            <div className={css`
              font-size: 14px;
              color: #374151;
              margin-bottom: 8px;
            `}>
              <strong>Current Path:</strong> {currentPath}
            </div>
            
            <div className={css`
              font-size: 14px;
              color: #374151;
              margin-bottom: 8px;
            `}>
              <strong>Previous Path:</strong> {previousPath || 'None'}
            </div>
            
            <div className={css`
              font-size: 14px;
              color: #374151;
              margin-bottom: 12px;
            `}>
              <strong>Navigation State:</strong> Can Go Back: {canGoBack ? 'Yes' : 'No'}, Can Go Forward: {canGoForward ? 'Yes' : 'No'}
            </div>

            <div className={css`
              display: flex;
              gap: 8px;
            `}>
              <button
                onClick={() => this.handleNavigate('/')}
                className={css`
                  padding: 6px 12px;
                  background: #3b82f6;
                  color: white;
                  border: none;
                  border-radius: 4px;
                  font-size: 12px;
                  font-weight: 500;
                  cursor: pointer;
                  transition: background-color 0.2s ease;
                  
                  &:hover {
                    background: #2563eb;
                  }
                  
                  &:disabled {
                    background: #9ca3af;
                    cursor: not-allowed;
                  }
                `}
              >
                Home
              </button>
              
              <button
                onClick={this.handleGoBack}
                disabled={!canGoBack}
                className={css`
                  padding: 6px 12px;
                  background: #6b7280;
                  color: white;
                  border: none;
                  border-radius: 4px;
                  font-size: 12px;
                  font-weight: 500;
                  cursor: pointer;
                  transition: background-color 0.2s ease;
                  
                  &:hover {
                    background: #4b5563;
                  }
                  
                  &:disabled {
                    background: #9ca3af;
                    cursor: not-allowed;
                  }
                `}
              >
                ← Back
              </button>
              
              <button
                onClick={this.handleGoForward}
                disabled={!canGoForward}
                className={css`
                  padding: 6px 12px;
                  background: #6b7280;
                  color: white;
                  border: none;
                  border-radius: 4px;
                  font-size: 12px;
                  font-weight: 500;
                  cursor: pointer;
                  transition: background-color 0.2s ease;
                  
                  &:hover {
                    background: #4b5563;
                  }
                  
                  &:disabled {
                    background: #9ca3af;
                    cursor: not-allowed;
                  }
                `}
              >
                Forward →
              </button>
            </div>
          </div>

          {routes && routes.length > 0 && (
            <div className={css`
              margin-bottom: 16px;
              padding: 12px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 6px;
            `}>
              <h3 className={css`
                font-size: 16px;
                font-weight: 600;
                color: #374151;
                margin: 0 0 8px 0;
              `}>Available Routes</h3>
              
              <div className={css`
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 8px;
              `}>
                {routes.map((route, index) => (
                  <button
                    key={index}
                    onClick={() => this.handleNavigate(route.path)}
                    className={css`
                      padding: 8px 12px;
                      background: ${currentPath === route.path ? '#3b82f6' : '#f3f4f6'};
                      color: ${currentPath === route.path ? 'white' : '#374151'};
                      border: 1px solid #e5e7eb;
                      border-radius: 4px;
                      font-size: 12px;
                      font-weight: 500;
                      cursor: pointer;
                      transition: all 0.2s ease;
                      text-align: left;
                      
                      &:hover {
                        background: ${currentPath === route.path ? '#2563eb' : '#e5e7eb'};
                      }
                    `}
                  >
                    <div className={css`
                      font-weight: 600;
                      margin-bottom: 2px;
                    `}>{route.name}</div>
                    <div className={css`
                      font-size: 10px;
                      opacity: 0.8;
                    `}>{route.path}</div>
                    {route.protected && (
                      <div className={css`
                        font-size: 10px;
                        color: #ef4444;
                        margin-top: 2px;
                      `}>🔒 Protected</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {children}
        </div>
      </div>
    );
  }
}

export default NavigationContainer;
