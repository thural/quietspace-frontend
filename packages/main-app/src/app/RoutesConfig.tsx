/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, Suspense } from 'react';
import { Route, Routes } from "react-router-dom";
import { css } from '@emotion/css';

// Mock components for lazy loading
const MockFeedContainer = () => <div>FeedContainer Component</div>;
const MockFeedPage = () => <div>FeedPage Component</div>;
const MockPostContainer = () => <div>PostContainer Component</div>;
const MockSearchPage = () => <div>SearchPage Component</div>;
const MockChatPage = () => <div>ChatPage Component</div>;
const MockChatPanel = () => <div>ChatPanel Component</div>;
const MockChatPlaceholder = () => <div>ChatPlaceholder Component</div>;
const MockProfilePage = () => <div>ProfilePage Component</div>;
const MockUserProfileContainer = () => <div>UserProfileContainer Component</div>;
const MockProfileContainer = () => <div>ProfileContainer Component</div>;
const MockNotificationPage = () => <div>NotificationPage Component</div>;
const MockNotificationList = () => <div>NotificationList Component</div>;
const MockSettingsPage = () => <div>SettingsPage Component</div>;
const MockErrorComponent = () => <div>ErrorComponent</div>;

// Mock ProtectedRoute component
const MockProtectedRoute = ({ children, requiredPermissions }: { 
  children: ReactNode; 
  requiredPermissions?: string[] 
}) => <>{children}</>;

// Mock permissions
const MockPermissions = {
  SEARCH_CONTENT: 'SEARCH_CONTENT',
  READ_MESSAGES: 'READ_MESSAGES',
  VIEW_PROFILES: 'VIEW_PROFILES',
  READ_NOTIFICATIONS: 'READ_NOTIFICATIONS',
  EDIT_PROFILE: 'EDIT_PROFILE',
  SYSTEM_ADMIN: 'SYSTEM_ADMIN'
};

interface IRoutesConfigProps {
  className?: string;
}

interface IRoutesConfigState {
  isLoading: boolean;
  error?: Error | null;
}

/**
 * RoutesConfig Component
 * 
 * Main routing configuration with lazy loading and protected routes.
 * Handles all application routes with permission-based access control.
 */
class RoutesConfig extends PureComponent<IRoutesConfigProps, IRoutesConfigState> {
  constructor(props: IRoutesConfigProps) {
    super(props);
    this.state = {
      isLoading: false,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.initializeRoutes();
  }

  /**
   * Initialize routes and handle any setup logic
   */
  private initializeRoutes = (): void => {
    try {
      this.setState({ isLoading: true });
      // Route initialization logic would go here
      this.setState({ isLoading: false });
    } catch (error: unknown) {
      console.error('Routes initialization failed:', error);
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
          `}>Loading Routes...</div>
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
          `}>🚨 Routes Error</h1>
          
          <p className={css`
            font-size: 16px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            Failed to initialize application routes. Please try refreshing the page.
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
      <div className={`routes-config ${className}`}>
        <Routes>
          {/* Protected routes */}
          <Route path="/" element={
            <MockProtectedRoute>
              <MockFeedPage />
            </MockProtectedRoute>
          } />

          <Route path="/feed/*" element={
            <MockProtectedRoute>
              <MockFeedPage />
            </MockProtectedRoute>
          }>
            <Route index element={<MockFeedContainer />} />
            <Route path=":postId" element={<MockPostContainer />} />
          </Route>

          <Route path="/dashboard/*" element={
            <MockProtectedRoute>
              <div className={css`
                padding: 20px;
                text-align: center;
                color: #6b7280;
              `}>Dashboard Content</div>
            </MockProtectedRoute>
          } />

          <Route path="/search/*" element={
            <MockProtectedRoute requiredPermissions={[MockPermissions.SEARCH_CONTENT]}>
              <MockSearchPage />
            </MockProtectedRoute>
          } />

          <Route path="/chat/*" element={
            <MockProtectedRoute requiredPermissions={[MockPermissions.READ_MESSAGES]}>
              <MockChatPage />
            </MockProtectedRoute>
          }>
            <Route index element={<MockChatPlaceholder />} />
            <Route path=":chatId" element={<MockChatPanel />} />
          </Route>

          <Route path="/profile/*" element={
            <MockProtectedRoute requiredPermissions={[MockPermissions.VIEW_PROFILES]}>
              <MockProfilePage />
            </MockProtectedRoute>
          }>
            <Route index element={<MockUserProfileContainer />} />
            <Route path=":userId" element={<MockProfileContainer />} />
          </Route>

          <Route path="/notification/*" element={
            <MockProtectedRoute requiredPermissions={[MockPermissions.READ_NOTIFICATIONS]}>
              <MockNotificationPage />
            </MockProtectedRoute>
          }>
            <Route path=":category" element={<MockNotificationList />} />
          </Route>

          <Route path="/settings/*" element={
            <MockProtectedRoute requiredPermissions={[MockPermissions.EDIT_PROFILE]}>
              <MockSettingsPage />
            </MockProtectedRoute>
          } />

          {/* Admin routes */}
          <Route path="/admin/*" element={
            <MockProtectedRoute requiredPermissions={[MockPermissions.SYSTEM_ADMIN]}>
              <div className={css`
                padding: 20px;
                text-align: center;
                color: #6b7280;
              `}>Admin Dashboard</div>
            </MockProtectedRoute>
          } />

          {/* 404 catch-all */}
          <Route path="*" element={<MockErrorComponent message="error 404 page not found" />} />
        </Routes>
      </div>
    );
  }
}

export default RoutesConfig;
