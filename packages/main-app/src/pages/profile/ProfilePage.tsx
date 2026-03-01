/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock Outlet component
const MockOutlet = ({ context }: { context?: any }) => (
  <div>
    Profile Outlet Content
    {context && (
      <div className={css`
        font-size: 12px;
        color: #6b7280;
        margin-top: 8px;
        padding: 8px;
        background: #f3f4f6;
        border-radius: 4px;
      `}>
        Context: {JSON.stringify(context)}
      </div>
    )}
  </div>
);

interface IProfilePageProps {
  className?: string;
}

interface IProfilePageState {
  isLoading: boolean;
  error?: Error | null;
}

/**
 * ProfilePage Component
 * 
 * Profile page component that renders outlet for nested profile routes with context.
 * Handles profile functionality with proper error handling and loading states.
 */
class ProfilePage extends PureComponent<IProfilePageProps, IProfilePageState> {
  constructor(props: IProfilePageProps) {
    super(props);
    this.state = {
      isLoading: false,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.initializeProfilePage();
  }

  /**
   * Initialize profile page
   */
  private initializeProfilePage = (): void => {
    try {
      this.setState({ isLoading: true });
      
      // Profile page initialization logic would go here
      // For example: loading profile data, setting up context, etc.
      
      this.setState({ isLoading: false });
    } catch (error: unknown) {
      console.error('ProfilePage initialization failed:', error);
      this.setState({ 
        isLoading: false, 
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
          `}>Loading Profile...</div>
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
          `}>🚨 Profile Error</h1>
          
          <p className={css`
            font-size: 16px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            Failed to load profile page. Please try refreshing the page.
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
    const { isLoading, error } = this.state;

    if (isLoading) {
      return this.renderLoading();
    }

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={`profile-page ${className}`}>
        <div className={css`
          min-height: 100vh;
          background: #f9fafb;
        `}>
          <MockOutlet context={{ textContext: "context passed down to nested routes" }} />
        </div>
      </div>
    );
  }
}

export default ProfilePage;
