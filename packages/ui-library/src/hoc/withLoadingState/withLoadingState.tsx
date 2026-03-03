import React, { ReactNode } from 'react';
import Container from '../../atoms/Container';
import { Loader } from '../../atoms/Loader';
import Text from '../../atoms/Text';

/**
 * Props for withLoadingState HOC
 */
export interface IWithLoadingStateProps {
  isLoading?: boolean;
  loadingComponent?: ReactNode;
  loadingText?: string;
  delay?: number;
  minLoadingTime?: number;
}

/**
 * State for withLoadingState HOC
 */
export interface IWithLoadingStateState {
  showLoading: boolean;
  loadingStartTime: number | null;
}

/**
 * Higher-order component that provides loading state functionality
 * Wraps a component with loading indicators and delayed loading
 */
export function withLoadingState<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return class WithLoadingState extends React.Component<
    P & IWithLoadingStateProps,
    IWithLoadingStateState
  > {
    public loadingTimer: number | null = null;

    constructor(props: P & IWithLoadingStateProps) {
      super(props);
      this.state = {
        showLoading: false,
        loadingStartTime: null
      };
    }

    componentDidUpdate(prevProps: P & IWithLoadingStateProps): void {
      const { isLoading, delay = 0, minLoadingTime = 0 } = this.props;
      const { isLoading: prevIsLoading } = prevProps;

      // Handle loading state changes
      if (isLoading !== prevIsLoading) {
        if (isLoading) {
          this.startLoading(delay);
        } else {
          this.stopLoading(minLoadingTime);
        }
      }
    }

    componentWillUnmount(): void {
      this.clearLoadingTimer();
    }

    public startLoading(delay: number): void {
      this.clearLoadingTimer();

      if (delay > 0) {
        // Delay showing loading state
        this.loadingTimer = window.setTimeout(() => {
          this.setState({
            showLoading: true,
            loadingStartTime: Date.now()
          });
        }, delay);
      } else {
        // Show loading immediately
        this.setState({
          showLoading: true,
          loadingStartTime: Date.now()
        });
      }
    }

    public stopLoading(minLoadingTime: number): void {
      this.clearLoadingTimer();

      if (this.state.loadingStartTime) {
        const loadingDuration = Date.now() - this.state.loadingStartTime;

        if (loadingDuration < minLoadingTime) {
          // Ensure minimum loading time
          const remainingTime = minLoadingTime - loadingDuration;
          this.loadingTimer = window.setTimeout(() => {
            this.setState({
              showLoading: false,
              loadingStartTime: null
            });
          }, remainingTime);
        } else {
          // Hide loading immediately
          this.setState({
            showLoading: false,
            loadingStartTime: null
          });
        }
      } else {
        // No loading was shown, hide immediately
        this.setState({
          showLoading: false,
          loadingStartTime: null
        });
      }
    }

    public clearLoadingTimer(): void {
      if (this.loadingTimer) {
        clearTimeout(this.loadingTimer);
        this.loadingTimer = null;
      }
    }

    public renderDefaultLoading(): ReactNode {
      const { loadingText = 'Loading...' } = this.props;

      return (
        <Container
          className="loading-indicator"
          testId="loading-indicator"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '24px'
          }}
        >
          <Loader size="md" />
          <Text variant="body2" style={{ color: '#666' }}>
            {loadingText}
          </Text>
        </Container>
      );
    }

    render(): ReactNode {
      const { showLoading } = this.state;
      const {
        isLoading,
        loadingComponent,
        loadingText,
        delay,
        minLoadingTime,
        ...restProps
      } = this.props;

      if (showLoading) {
        return loadingComponent || this.renderDefaultLoading();
      }

      return <WrappedComponent {...(restProps as P)} />;
    }
  };
}

export default withLoadingState;
