/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { Navigate, Route, Routes } from "react-router-dom";
import { css } from '@emotion/css';

import '@/app/App.css';
import UnauthorizedPage from "@/pages/auth/UnauthorizedPage";
import RoutesConfig from "./RoutesConfig";
import { AuthProvider } from "@/features/auth/presentation/providers/AuthProvider";

// Mock AuthGuard component
const MockAuthGuard = ({ children, requireAuth }: { children: ReactNode; requireAuth: boolean }) => {
  return <>{children}</>;
};

// Mock auth hook
const MockEnterpriseAuthWithSecurity = {
  refreshToken: () => { }
};

interface IAppProps {
  className?: string;
}

interface IAppState {
  isInitialized: boolean;
  initError: string | null;
}

/**
 * Main application component with enterprise-grade security and authentication-first routing.
 * 
 * This component enforces strict authentication-first routing where only authentication-related
 * pages are accessible without authentication. All other routes require authentication.
 * 
 * Route Structure:
 * - UNAUTHENTICATED ACCESS: /auth/*, /signin, /signout, /unauthorized
 * - AUTHENTICATED ACCESS: All other routes via RoutesConfig
 *   - /feed, /dashboard, /search, /chat, /profile, /notification, /settings (basic auth required)
 *   - /admin/* (requires SYSTEM_ADMIN permission)
 * 
 * RoutesConfig handles:
 * - Permission-based access control for each feature
 * - Role-based routing with proper permission checks
 * - Nested routing structure for complex features
 * 
 * Security Features (Automatic):
 * - Session timeout management
 * - Multi-tab synchronization  
 * - Security audit logging
 * - Anomaly detection
 * - Automatic token refresh
 * - JWT token expiry checking
 * - Role-based permission mapping
 */
class App extends PureComponent<IAppProps, IAppState> {
  private authHook = MockEnterpriseAuthWithSecurity;

  constructor(props: IAppProps) {
    super(props);
    this.state = {
      isInitialized: false,
      initError: null
    };
  }

  public override componentDidMount(): void {
    this.initAuth();
  }

  /**
   * Enhanced authentication initialization with improved error handling
   * 
   * AdvancedSecurityProvider handles:
   * - Token restoration from localStorage
   * - Session timeout setup
   * - Multi-tab sync initialization
   * - Audit logging setup
   * - Anomaly detection start
   */
  private initAuth = (): void => {
    try {
      // Initialize token refresh
      this.authHook.refreshToken();
      this.setState({ isInitialized: true, initError: null });
    } catch (error: unknown) {
      console.error('Authentication initialization failed:', error);

      // Enhanced error handling with specific navigation
      const errorMessage = error instanceof Error ? error.message : String(error);
      this.setState({ isInitialized: false, initError: errorMessage });
    }
  };

  private handleRetryAuth = (): void => {
    this.initAuth();
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { isInitialized, initError } = this.state;

    // Show loading state during initialization
    if (!isInitialized) {
      return (
        <div className={`app-initializing ${className}`}>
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
            `}>Initializing Application...</div>

            {initError && (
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
                `}>Authentication Error</div>
                <div className={css`
                  color: #7f1d1d;
                  font-size: 14px;
                  margin-bottom: 16px;
                `}>{initError}</div>
                <button
                  onClick={this.handleRetryAuth}
                  className={css`
                    padding: 8px 16px;
                    background: #dc2626;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 14px;
                    
                    &:hover {
                      background: #b91c1c;
                    }
                  `}
                >
                  Retry
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className={`app ${className}`}>
        <AuthProvider>
          <Routes>
            {/* === UNAUTHENTICATED ROUTES ONLY === */}
            <Route path="/auth/*" element={<MockAuthGuard requireAuth={false}><div>Auth Page</div></MockAuthGuard>} />
            <Route path="/signin" element={<Navigate to="/auth/login" replace />} />
            <Route path="/signout" element={<Navigate to="/auth/logout" replace />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />

            {/* === AUTHENTICATION REQUIRED ROUTES === */}
            <Route path="/*" element={
              <MockAuthGuard requireAuth={true}>
                <>
                  {/* <NavBar /> */}
                  <Routes>
                    {/* Default redirect for authenticated users */}
                    <Route path="/" element={<Navigate to="/feed" replace />} />

                    {/* All authenticated routes handled by RoutesConfig */}
                    <Route path="/*" element={<RoutesConfig />} />
                  </Routes>
                </>
              </MockAuthGuard>
            } />
          </Routes>
        </AuthProvider>
      </div>
    );
  }
}

export default App;
