/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { css } from '@emotion/css';

// Mock RouteSwitch component
const MockRouteSwitch = () => <div>RouteSwitch Component</div>;

// Mock createPlatformContainer
const MockCreatePlatformContainer = () => ({});

interface IMainProps {
  className?: string;
}

interface IMainState {
  isInitialized: boolean;
  error?: Error | null;
}

/**
 * Main Application Entry Point
 * 
 * Handles application initialization and rendering with DI container setup.
 * Creates the React root and renders the main application component.
 */
class Main extends PureComponent<IMainProps, IMainState> {
  constructor(props: IMainProps) {
    super(props);
    this.state = {
      isInitialized: false,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.initializeApp();
  }

  /**
   * Initialize application with DI container and platform setup
   */
  private initializeApp = (): void => {
    try {
      this.setState({ isInitialized: true });

      // Initialize platform-specific DI container with build-time configuration
      this.createPlatformContainer();

      // TODO: Remove after kubernetes service tests
      // fetch("http://locahost:8080/hello")
      //     .then(response => response.json())
      //     .then(data => {
      //         // Handle the data here
      //         console.log( "http://locahost:8080/hello",data);
      //     }).catch(err => console.log(err));

      // fetch("http://backend-service:8080/hello")
      //     .then(response => response.json())
      //     .then(data => {
      //         // Handle the data here
      //         console.log( "http://backend-service:8080/hello",data);
      //     }).catch(err => console.log(err));

      // fetch("http://backend-service/hello")
      //     .then(response => response.json())
      //     .then(data => {
      //         // Handle the data here
      //         console.log( "http://backend-service/hello",data);
      //     }).catch(err => console.log(err));

    } catch (error: unknown) {
      console.error('Application initialization failed:', error);
      this.setState({
        isInitialized: false,
        error: error instanceof Error ? error : new Error(String(error))
      });
    }
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        background: #f9fafb;
      `}>
        <div className={css`
          text-align: center;
        `}>
          <div className={css`
            width: 40px;
            height: 40px;
            border: 4px solid #e5e7eb;
            border-top: 4px solid #3b82f6;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 16px;
          `}></div>
          <div className={css`
            font-size: 18px;
            color: #6b7280;
            font-weight: 500;
          `}>Initializing Application...</div>
        </div>
      </div>
    );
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
        min-height: 100vh;
        background: #fef2f2;
        border: 1px solid #fecaca;
      `}>
        <div className={css`
          text-align: center;
          max-width: 500px;
          padding: 40px;
        `}>
          <h1 className={css`
            font-size: 24px;
            font-weight: bold;
            color: #dc2626;
            margin: 0 0 16px 0;
          `}>🚨 Application Error</h1>

          <p className={css`
            font-size: 16px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            Failed to initialize the application. Please try refreshing the page.
          </p>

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

          <button
            onClick={() => window.location.reload()}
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
            🔄 Reload Page
          </button>
        </div>
      </div>
    );
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { isInitialized, error } = this.state;

    if (!isInitialized) {
      return this.renderLoading();
    }

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={`main-app ${className}`}>
        <div className={css`
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
            sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        `}>
          <MockRouteSwitch />
        </div>
      </div>
    );
  }
}

// Create and render the application
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<Main />);
} else {
  console.error('Root element not found');
}
