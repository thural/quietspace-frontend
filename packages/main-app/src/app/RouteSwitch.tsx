/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { BrowserRouter } from "react-router-dom";
import { css } from '@emotion/css';

// Mock App component
const MockApp = () => <div>App Component</div>;

// Mock withErrorBoundary HOC
const MockWithErrorBoundary = (Component: any) => (props: any) => <Component {...props} />;

interface IRouteSwitchProps {
  className?: string;
}

interface IRouteSwitchState {
  hasError: boolean;
  error?: Error | null;
}

/**
 * RouteSwitch Component
 * 
 * Handles routing setup with error boundary protection.
 * Wraps the main App component with BrowserRouter and error boundary.
 */
class RouteSwitch extends PureComponent<IRouteSwitchProps, IRouteSwitchState> {
  constructor(props: IRouteSwitchProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('RouteSwitch caught an error:', error, errorInfo);
    this.setState({
      hasError: true,
      error: error
    });
  }

  private handleRetry = (): void => {
    this.setState({
      hasError: false,
      error: null
    });
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { hasError, error } = this.state;

    if (hasError) {
      return (
        <div className={`route-switch-error ${className}`}>
          <div className={css`
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: #fef2f2;
            border: 1px solid #fecaca;
            padding: 40px;
          `}>
            <div className={css`
              text-align: center;
              max-width: 500px;
            `}>
              <h1 className={css`
                font-size: 24px;
                font-weight: bold;
                color: #dc2626;
                margin: 0 0 16px 0;
              `}>🚨 Routing Error</h1>

              <p className={css`
                font-size: 16px;
                color: #7f1d1d;
                margin: 0 0 16px 0;
                line-height: 1.5;
              `}>
                Something went wrong with the application routing. Please try refreshing the page.
              </p>

              {error && (
                <div className={css`
                  background: #fee2e2;
                  border: 1px solid #fecaca;
                  border-radius: 6px;
                  padding: 16px;
                  margin: 16px 0;
                  font-family: monospace;
                  font-size: 14px;
                  color: #991b1b;
                  overflow-x: auto;
                `}>
                  <strong className={css`
                    display: block;
                    margin-bottom: 8px;
                    color: #dc2626;
                  `}>Error Details:</strong>
                  <pre className={css`
                    white-space: pre-wrap;
                    word-break: break-word;
                  `}>{error.message}</pre>
                </div>
              )}

              <div className={css`
                display: flex;
                gap: 12px;
                justify-content: center;
                margin-top: 24px;
              `}>
                <button
                  onClick={this.handleRetry}
                  className={css`
                    padding: 12px 24px;
                    background: #3b82f6;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    font-size: 16px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background-color 0.2s ease;
                    
                    &:hover {
                      background: #2563eb;
                    }
                    
                    &:active {
                      background: #1d4ed8;
                    }
                  `}
                >
                  🔄 Retry
                </button>

                <button
                  onClick={() => window.location.reload()}
                  className={css`
                    padding: 12px 24px;
                    background: #6b7280;
                    color: white;
                    border: 1px solid #4b5563;
                    border-radius: 6px;
                    font-size: 16px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background-color 0.2s ease;
                    
                    &:hover {
                      background: #4b5563;
                    }
                    
                    &:active {
                      background: #374151;
                    }
                  `}
                >
                  🔄 Reload Page
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`route-switch ${className}`}>
        <BrowserRouter>
          <MockApp />
        </BrowserRouter>
      </div>
    );
  }
}

// Wrap with error boundary HOC
const RouteSwitchWithErrorBoundary = MockWithErrorBoundary(RouteSwitch);

export default RouteSwitchWithErrorBoundary;
