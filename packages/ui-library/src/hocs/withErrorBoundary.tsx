import { ReactNode, ErrorInfo } from 'react';
import { BaseClassComponent, IBaseComponentProps } from '../components/base/BaseClassComponent';

/**
 * Props for withErrorBoundary HOC
 */
export interface IWithErrorBoundaryProps {
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  enableRetry?: boolean;
}

/**
 * State for withErrorBoundary HOC
 */
export interface IWithErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Higher-order component that provides error boundary functionality
 * Wraps a component with error catching and fallback rendering
 */
export function withErrorBoundary<P extends IBaseComponentProps>(
  WrappedComponent: React.ComponentType<P>
) {
  return class WithErrorBoundary extends BaseClassComponent<
    P & IWithErrorBoundaryProps,
    IWithErrorBoundaryState
  > {
    protected override getInitialState(): Partial<IWithErrorBoundaryState> {
      return {
        hasError: false,
        error: null,
        errorInfo: null
      };
    }

    public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
      this.setState({
        hasError: true,
        error,
        errorInfo
      });

      // Call error handler if provided
      if (this.props.onError) {
        this.props.onError(error, errorInfo);
      }
    }

    /**
     * Handle retry action
     */
    private handleRetry = (): void => {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null
      });
    };

    public override render(): ReactNode {
      if (this.state.hasError) {
        // Render fallback UI
        if (this.props.fallback) {
          return this.props.fallback;
        }

        // Default error UI
        return (
          <div style={{ padding: '1rem', border: '1px solid #ff6b6b', borderRadius: '4px', backgroundColor: '#ffe0e0' }}>
            <h3 style={{ color: '#d63031', margin: '0 0 0.5rem 0' }}>Something went wrong</h3>
            <p style={{ color: '#636e72', margin: '0 0 1rem 0' }}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            {this.props.enableRetry && (
              <button
                onClick={this.handleRetry}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#0984e3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Try Again
              </button>
            )}
          </div>
        );
      }

      return <WrappedComponent {...this.props} />;
    }
  };
}

export default withErrorBoundary;
