/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock DI services
const MockDIProvider = ({ children }: { children: ReactNode }) => <>{children}</>;
const MockUseService = (service: any) => new service();
const MockUseDIContainer = () => ({ getStats: () => ({ registeredServices: 1 }) });
const MockContainer = {
  create: () => ({
    registerSingleton: () => { }
  })
};

// Simple test service
class AppLoggerService {
  log(message: string): void {
    console.log(`[AppLogger] ${message}`);
  }
}

interface ITestComponentProps {
  className?: string;
}

interface ITestComponentState {
  clickCount: number;
}

/**
 * Test component demonstrating DI integration
 */
class TestComponent extends PureComponent<ITestComponentProps, ITestComponentState> {
  private useService = MockUseService;
  private useDIContainer = MockUseDIContainer;

  constructor(props: ITestComponentProps) {
    super(props);
    this.state = {
      clickCount: 0
    };
  }

  public override componentDidMount(): void {
    const container = this.useDIContainer();
    const logger = this.useService(AppLoggerService);
    logger.log('TestComponent mounted');
  }

  private handleTestClick = (): void => {
    const logger = this.useService(AppLoggerService);
    logger.log('Test button clicked');
    this.setState(prev => ({ clickCount: prev.clickCount + 1 }));
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { clickCount } = this.state;
    const container = this.useDIContainer();
    const logger = this.useService(AppLoggerService);

    return (
      <div className={`test-component ${className}`}>
        <div className={css`
          padding: 20px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          background: #f9fafb;
        `}>
          <h2 className={css`
            font-size: 24px;
            font-weight: bold;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>DI Integration Test</h2>

          <div className={css`
            display: grid;
            gap: 12px;
            margin-bottom: 20px;
          `}>
            <p className={css`
              margin: 0;
              color: #6b7280;
              font-size: 14px;
            `}>
              Container services: {container.getStats().registeredServices}
            </p>
            <p className={css`
              margin: 0;
              color: #6b7280;
              font-size: 14px;
            `}>
              Button clicks: {clickCount}
            </p>
          </div>

          <button
            onClick={this.handleTestClick}
            className={css`
              padding: 10px 16px;
              background: #3b82f6;
              color: white;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              font-size: 14px;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #2563eb;
              }
              
              &:active {
                background: #1d4ed8;
              }
            `}
          >
            Test DI
          </button>
        </div>
      </div>
    );
  }
}

interface IAppIntegrationTestProps {
  className?: string;
}

interface IAppIntegrationTestState {
  isInitialized: boolean;
}

/**
 * Test wrapper component demonstrating DI container setup
 */
class AppIntegrationTest extends PureComponent<IAppIntegrationTestProps, IAppIntegrationTestState> {
  private Container = MockContainer;

  constructor(props: IAppIntegrationTestProps) {
    super(props);
    this.state = {
      isInitialized: false
    };
  }

  public override componentDidMount(): void {
    this.initializeDI();
  }

  private initializeDI = (): void => {
    try {
      const container = this.Container.create();
      container.registerSingleton(AppLoggerService);
      this.setState({ isInitialized: true });
    } catch (error: unknown) {
      console.error('DI initialization failed:', error);
      this.setState({ isInitialized: false });
    }
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { isInitialized } = this.state;

    if (!isInitialized) {
      return (
        <div className={`app-integration-test-loading ${className}`}>
          <div className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 200px;
            background: #f9fafb;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
          `}>
            <div className={css`
              font-size: 16px;
              color: #6b7280;
            `}>Initializing DI Container...</div>
          </div>
        </div>
      );
    }

    const container = this.Container.create();
    container.registerSingleton(AppLoggerService);

    return (
      <div className={`app-integration-test ${className}`}>
        <div className={css`
          padding: 20px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          background: white;
        `}>
          <h1 className={css`
            font-size: 28px;
            font-weight: bold;
            color: #1f2937;
            margin: 0 0 20px 0;
          `}>DI Integration Test Suite</h1>

          <MockDIProvider>
            <TestComponent />
          </MockDIProvider>
        </div>
      </div>
    );
  }
}

export { AppIntegrationTest, TestComponent, AppLoggerService };
