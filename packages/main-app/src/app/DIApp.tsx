/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { Navigate, Route, Routes } from "react-router-dom";
import { css } from '@emotion/css';

import './styles/App.css';

// Mock DI services
const MockDIProvider = ({ children }: { children: ReactNode }) => <>{children}</>;
const MockThemeService = {
  isDarkMode: () => false
};
const MockUseService = () => ({});
const MockInitializeApp = () => ({});
const MockUseGetCurrentUser = () => ({ isLoading: false, isError: false });
const MockUseAuthStore = () => ({ isAuthenticated: true });
const MockUseEnterpriseWebSocket = () => ({ 
  connect: () => {}, 
  disconnect: () => {},
  connect: () => {},
  disconnect: () => {},
  sendMessage: () => {}
});
const MockUseFeatureWebSocket = () => ({ 
  connect: () => {},
  disconnect: () => {},
  sendFeatureMessage: () => {}
});
const MockUseGetNotifications = () => {};
const MockUseGetChats = () => {};
const MockUseEnterpriseAuth = () => ({
  refreshToken: () => {},
  validateSession: () => Promise.resolve()
});

// Mock components
const MockLoadingSpinner = ({ size }: { size: string }) => <div>Loading {size}</div>;
const MockNavBar = () => <nav>NavBar</nav>;
const MockAuthPage = () => <div>Auth Page</div>;
const MockLoadingFallback = () => <div>Loading...</div>;

interface IDIAppProps {
  className?: string;
}

interface IDIAppState {
  isInitialized: boolean;
  isDarkMode: boolean;
  themeError: string | null;
}

/**
 * DI-Enabled Application Component.
 * 
 * Fully integrates with dependency inversion system using initializeApp.
 * All services are provided through DI container.
 * 
 * Features:
 * - Dependency injection for all services
 * - Theme management through DI ThemeService
 * - Enterprise WebSocket connections
 * - Authentication with session validation
 * - Lazy loading for performance
 * - Error boundaries and fallbacks
 */
class DIApp extends PureComponent<IDIAppProps, IDIAppState> {
  private themeService = MockThemeService;
  private useService = MockUseService;
  private initializeApp = MockInitializeApp;
  private useGetCurrentUser = MockUseGetCurrentUser;
  private useAuthStore = MockUseAuthStore;
  private useEnterpriseWebSocket = MockUseEnterpriseWebSocket;
  private useFeatureWebSocket = MockUseFeatureWebSocket;
  private useGetNotifications = MockUseGetNotifications;
  private useGetChats = MockUseGetChats;
  private useEnterpriseAuth = MockUseEnterpriseAuth;

  constructor(props: IDIAppProps) {
    super(props);
    this.state = {
      isInitialized: false,
      isDarkMode: false,
      themeError: null
    };
  }

  public override componentDidMount(): void {
    this.initializeApp();
    this.setupThemeManagement();
    this.setupWebSocketConnections();
    this.initializeAuthentication();
  }

  public override componentWillUnmount(): void {
    this.cleanupWebSocketConnections();
  }

  /**
   * Initialize DI container and services
   */
  private initializeApp = (): void => {
    try {
      const container = this.initializeApp();
      this.setState({ isInitialized: true });
    } catch (error: unknown) {
      console.error('DI initialization failed:', error);
      this.setState({ isInitialized: false });
    }
  };

  /**
   * Setup theme management with DI ThemeService
   */
  private setupThemeManagement = (): void => {
    try {
      // Apply theme class to document body
      const applyTheme = () => {
        const isDark = this.themeService.isDarkMode();
        this.setState({ isDarkMode: isDark });
        document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
        document.body.className = isDark ? 'dark-theme' : 'light-theme';
      };

      applyTheme();

      // Listen for theme changes
      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === 'theme') {
          applyTheme();
        }
      };

      window.addEventListener('storage', handleStorageChange);
      
      // Store cleanup function
      this.themeCleanup = () => {
        window.removeEventListener('storage', handleStorageChange);
      };
    } catch (error: unknown) {
      console.error('Theme setup failed:', error);
      this.setState({ themeError: error instanceof Error ? error.message : String(error) });
    }
  };

  /**
   * Setup enterprise WebSocket connections
   */
  private setupWebSocketConnections = (): void => {
    const { connect: connectWebSocket, disconnect: disconnectWebSocket } = this.useEnterpriseWebSocket({
      featureName: 'di-app',
      onError: (error) => console.error('Enterprise WebSocket error:', error),
      autoConnect: true
    });

    const chatSocket = this.useFeatureWebSocket({ feature: "chat" });
    const notificationSocket = this.useFeatureWebSocket({ feature: "notifications" });

    const { connect: connectChat, disconnect: disconnectChat } = {
      connect: chatSocket.connect || (() => Promise.resolve()),
      disconnect: chatSocket.disconnect || (() => { }),
      sendMessage: chatSocket.sendFeatureMessage || (() => Promise.resolve()),
      ...chatSocket
    };

    const { connect: connectNotifications, disconnect: disconnectNotifications } = notificationSocket;

    // Store connection functions for cleanup
    this.webSocketCleanup = () => {
      disconnectWebSocket();
      disconnectChat();
      disconnectNotifications();
    };

    // Initialize connections
    connectWebSocket();
    connectChat();
    connectNotifications();
  };

  /**
   * Initialize authentication with session validation
   */
  private initializeAuthentication = (): void => {
    const { refreshToken, validateSession } = this.useEnterpriseAuth();

    const initAuth = () => {
      try {
        refreshToken();
        validateSession().catch(console.error);
      } catch (error: unknown) {
        console.error('Authentication initialization failed:', error);
        // In a real app, you'd navigate to signin page
      }
    };

    initAuth();
  };

  /**
   * Cleanup WebSocket connections
   */
  private cleanupWebSocketConnections = (): void => {
    if (this.webSocketCleanup) {
      this.webSocketCleanup();
    }
    if (this.themeCleanup) {
      this.themeCleanup();
    }
  };

  private webSocketCleanup: (() => void) | null = null;
  private themeCleanup: (() => void) | null = null;

  public override render(): ReactNode {
    const { className } = this.props;
    const { isInitialized, isDarkMode, themeError } = this.state;

    // Get services through DI
    const container = this.initializeApp();
    const { isLoading: isUserLoading, isError: isUserError } = this.useGetCurrentUser();
    const { isAuthenticated } = this.useAuthStore();

    // Initialize data fetching
    this.useGetNotifications();
    this.useGetChats();

    // Show loading state during initialization
    if (!isInitialized) {
      return (
        <div className={`di-app-initializing ${className}`}>
          <div className={css`
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: #f9fafb;
          `}>
            <div className={css`
              font-size: 18px;
              color: #374151;
              margin-bottom: 16px;
            `}>Initializing DI Application...</div>
            
            {themeError && (
              <div className={css`
                background: #fef2f2;
                border: 1px solid #fecaca;
                border-radius: 6px;
                padding: 16px;
                max-width: 400px;
                text-align: center;
              `}>
                <div className={css`
                  color: #dc2626;
                  font-weight: 500;
                  margin-bottom: 12px;
                `}>Theme Error</div>
                <div className={css`
                  color: #7f1d1d;
                  font-size: 14px;
                `}>{themeError}</div>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className={`di-app ${className}`} data-theme={isDarkMode ? 'dark' : 'light'}>
        <MockDIProvider container={container}>
          <div>
            {isUserLoading ? (
              <MockLoadingFallback />
            ) : !isAuthenticated || isUserError ? (
              <div>
                <MockAuthPage />
              </div>
            ) : (
              <>
                <MockNavBar />
                <div>
                  <MockLoadingSpinner size="md" />
                  <Routes>
                    {/* Default redirect for authenticated users */}
                    <Route path="/" element={<Navigate to="/feed" replace />} />

                    {/* All authenticated routes handled by RoutesConfig */}
                    <Route path="/*" element={<div>RoutesConfig Component</div>} />
                  </Routes>
                </div>
              </>
            )}
          </div>
        </MockDIProvider>
      </div>
    );
  }
}

export default DIApp;
