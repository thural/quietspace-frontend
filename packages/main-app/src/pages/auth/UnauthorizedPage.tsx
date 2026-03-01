/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock components
const MockContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);

const MockFlexContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);

const MockTypography = ({ type, size, className, children }: { 
  type?: string; 
  size?: string; 
  className?: string; 
  children: ReactNode 
}) => {
  const Tag = type === 'h1' ? 'h1' : type === 'h2' ? 'h2' : 'p';
  return <Tag className={className}>{children}</Tag>;
};

const MockOutlineButton = ({ name, onClick }: { name: string; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={css`
      padding: 8px 16px;
      border: 2px solid #3b82f6;
      background: transparent;
      color: #3b82f6;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: #3b82f6;
        color: white;
      }
      
      &:active {
        background: #2563eb;
        border-color: #2563eb;
      }
    `}
  >
    {name}
  </button>
);

// Mock useNavigate hook
const MockUseNavigate = () => (to: number | string) => {
  console.log('Navigate to:', to);
};

interface IUnauthorizedPageProps {
  className?: string;
}

interface IUnauthorizedPageState {
  error?: Error | null;
}

/**
 * Unauthorized Page Component
 * 
 * Displays an access denied page for users without proper permissions.
 * Provides navigation options to go back or return home.
 */
class UnauthorizedPage extends PureComponent<IUnauthorizedPageProps, IUnauthorizedPageState> {
  private navigate = MockUseNavigate();

  constructor(props: IUnauthorizedPageProps) {
    super(props);
    this.state = {
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('UnauthorizedPage caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle navigation back
   */
  private handleGoBack = (): void => {
    try {
      this.navigate(-1);
    } catch (error: unknown) {
      console.error('Go back failed:', error);
      this.setState({ 
        error: error instanceof Error ? error : new Error(String(error)) 
      });
    }
  };

  /**
   * Handle navigation to home
   */
  private handleGoHome = (): void => {
    try {
      this.navigate("/");
    } catch (error: unknown) {
      console.error('Go home failed:', error);
      this.setState({ 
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
          `}>🚨 Page Error</h1>
          
          <p className={css`
            font-size: 16px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            An error occurred on the unauthorized page. Please try refreshing.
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
    const { error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={`unauthorized-page ${className}`}>
        <MockContainer className={css`
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: 32px;
        `}>
          <MockTypography 
            type="h1" 
            className={css`
              font-size: 96px;
              font-weight: bold;
              color: #ef4444;
              margin: 0 0 16px 0;
            `}
          >
            403
          </MockTypography>
          
          <MockTypography 
            type="h2" 
            className={css`
              font-size: 32px;
              font-weight: 600;
              margin: 0 0 16px 0;
              color: #374151;
            `}
          >
            Access Denied
          </MockTypography>
          
          <MockTypography 
            size="lg" 
            className={css`
              font-size: 18px;
              color: #6b7280;
              text-align: center;
              margin: 0 0 32px 0;
              line-height: 1.5;
            `}
          >
            You don't have permission to access this page.
          </MockTypography>

          <MockFlexContainer className={css`
            display: flex;
            gap: 16px;
          `}>
            <MockOutlineButton name="Go Back" onClick={this.handleGoBack} />
            <MockOutlineButton name="Go Home" onClick={this.handleGoHome} />
          </MockFlexContainer>
        </MockContainer>
      </div>
    );
  }
}

export default UnauthorizedPage;
