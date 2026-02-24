/**
 * AuthContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for authentication functionality that orchestrates
 * the pure UI authentication components with auth services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all authentication business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles auth flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IAuthContainerProps,
  IAuthContainerState
} from './interfaces/IAuthContainer';
import { createAuthContainerStyles } from './styles/AuthContainer.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * AuthContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for authentication:
 * - Service integration and auth calls
 * - State management for auth flow
 * - Error handling and validation
 * - Mock auth for development
 */
class AuthContainer extends PureComponent<IAuthContainerProps, IAuthContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IAuthContainerProps> = {
    showHeader: true,
    showSecurityMonitor: false,
    className: '',
    testId: 'auth-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IAuthContainerProps} props - Component props
   */
  constructor(props: IAuthContainerProps) {
    super(props);

    this.state = {
      currentView: 'login',
      isLoading: false,
      isError: false,
      error: null,
      user: null,
      securityStatus: 'secure'
    };

    // Explicit method binding for enterprise patterns
    this.handleLogin = this.handleLogin.bind(this);
    this.handleSignup = this.handleSignup.bind(this);
    this.handleActivation = this.handleActivation.bind(this);
    this.handleLogout = this.handleLogout.bind(this);
    this.handleViewChange = this.handleViewChange.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Check current authentication state
    this.checkAuthState();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IAuthContainerProps): void {
    // Handle prop changes
    if (prevProps.initialView !== this.props.initialView) {
      this.setState({ currentView: this.props.initialView || 'login' });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('AuthContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Checks current authentication state
   */
  private checkAuthState = (): void => {
    const { authService, onAuthStateChange } = this.props;

    try {
      if (authService) {
        const currentUser = authService.getCurrentUser();
        this.setState({ user: currentUser });

        if (onAuthStateChange) {
          onAuthStateChange(currentUser);
        }
      } else {
        // Mock auth check for development
        const mockUser = this.mockGetCurrentUser();
        this.setState({ user: mockUser });

        if (onAuthStateChange) {
          onAuthStateChange(mockUser);
        }
      }
    } catch (error) {
      console.error('Auth state check failed:', error);
    }
  };

  /**
   * Handles login process
   * @param {Object} credentials - Login credentials
   */
  private handleLogin = async (credentials: { email: string; password: string }): Promise<void> => {
    const { authService, onLogin } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      let user;

      if (authService) {
        user = await authService.login(credentials);
      } else {
        // Mock login for development
        user = await this.mockLogin(credentials);
      }

      this.setState({
        user,
        isLoading: false,
        currentView: 'authenticated'
      });

      // Callbacks
      if (onLogin) {
        onLogin(user);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles signup process
   * @param {Object} userData - User registration data
   */
  private handleSignup = async (userData: { email: string; password: string; name: string }): Promise<void> => {
    const { authService, onSignup } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      let user;

      if (authService) {
        user = await authService.signup(userData);
      } else {
        // Mock signup for development
        user = await this.mockSignup(userData);
      }

      this.setState({
        user,
        isLoading: false,
        currentView: 'activation'
      });

      // Callbacks
      if (onSignup) {
        onSignup(user);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Signup failed';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles account activation
   * @param {string} activationCode - Activation code
   */
  private handleActivation = async (activationCode: string): Promise<void> => {
    const { authService, onActivation } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      let user;

      if (authService) {
        user = await authService.activate(activationCode);
      } else {
        // Mock activation for development
        user = await this.mockActivation(activationCode);
      }

      this.setState({
        user,
        isLoading: false,
        currentView: 'authenticated'
      });

      // Callbacks
      if (onActivation) {
        onActivation(user);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Activation failed';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles logout process
   */
  private handleLogout = async (): Promise<void> => {
    const { authService, onLogout } = this.props;

    try {
      if (authService) {
        await authService.logout();
      } else {
        // Mock logout for development
        this.mockLogout();
      }

      this.setState({
        user: null,
        currentView: 'login'
      });

      // Callbacks
      if (onLogout) {
        onLogout();
      }

    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  /**
   * Handles view changes
   * @param {string} view - New view to display
   */
  private handleViewChange = (view: string): void => {
    this.setState({ currentView: view });

    // Notify parent of view change
    if (this.props.onViewChange) {
      this.props.onViewChange(view);
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.checkAuthState();
  };

  /**
   * Mock login for development
   * @param {Object} credentials - Login credentials
   * @returns {Promise<Object>} Mock user data
   */
  private mockLogin = async (credentials: { email: string; password: string }): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock validation
    if (credentials.email === 'test@example.com' && credentials.password === 'password') {
      return {
        id: 'user-1',
        email: credentials.email,
        name: 'Test User',
        isActive: true,
        createdAt: new Date().toISOString()
      };
    }

    throw new Error('Invalid credentials');
  };

  /**
   * Mock signup for development
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Mock user data
   */
  private mockSignup = async (userData: { email: string; password: string; name: string }): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      id: 'user-' + Date.now(),
      email: userData.email,
      name: userData.name,
      isActive: false,
      createdAt: new Date().toISOString()
    };
  };

  /**
   * Mock activation for development
   * @param {string} activationCode - Activation code
   * @returns {Promise<Object>} Mock user data
   */
  private mockActivation = async (activationCode: string): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (activationCode === '123456') {
      return {
        id: 'user-1',
        email: 'test@example.com',
        name: 'Test User',
        isActive: true,
        createdAt: new Date().toISOString()
      };
    }

    throw new Error('Invalid activation code');
  };

  /**
   * Mock logout for development
   */
  private mockLogout = (): void => {
    // Mock logout - just clear state
    console.log('Mock logout completed');
  };

  /**
   * Mock get current user for development
   * @returns {Object | null} Mock user data
   */
  private mockGetCurrentUser = (): any => {
    // Check if user is "logged in" via localStorage or similar
    try {
      const storedUser = localStorage.getItem('mockUser');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h3" color="error">
          Authentication Error
        </Text>
        <Text variant="body2" color="secondary">
          {this.state.error || 'An error occurred during authentication'}
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, showHeader, title } = this.props;

    if (!showHeader) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        textAlign: 'center'
      }}>
        <Text variant="h2" size="xl">
          {title || 'Authentication'}
        </Text>
      </Container>
    );
  }

  /**
   * Renders main content based on current view
   * @returns {ReactNode} Content component
   */
  private renderContent(): ReactNode {
    const { theme } = this.props;
    const { currentView, user } = this.state;

    if (user && currentView === 'authenticated') {
      return (
        <Container variant="default" style={{
          padding: theme.spacing.xl,
          textAlign: 'center'
        }}>
          <Text variant="h3" size="lg">
            Welcome back, {user.name}!
          </Text>
          <button
            onClick={this.handleLogout}
            style={{
              padding: theme.spacing.sm,
              background: theme.colors.brand['500'],
              color: theme.colors.text.inverse,
              border: 'none',
              borderRadius: theme.radius.md,
              cursor: 'pointer',
              marginTop: theme.spacing.md
            }}
          >
            Logout
          </button>
        </Container>
      );
    }

    // Render appropriate auth form based on current view
    switch (currentView) {
      case 'login':
        return (
          <Container variant="default" style={{ padding: theme.spacing.lg }}>
            <Text variant="h3" size="lg" style={{ marginBottom: theme.spacing.md }}>
              Login
            </Text>
            <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.lg }}>
              Login form would be rendered here with PureLoginForm component
            </Text>
            <button
              onClick={() => this.handleViewChange('signup')}
              style={{
                padding: theme.spacing.sm,
                background: 'transparent',
                color: theme.colors.brand['500'],
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Need an account? Sign up
            </button>
          </Container>
        );

      case 'signup':
        return (
          <Container variant="default" style={{ padding: theme.spacing.lg }}>
            <Text variant="h3" size="lg" style={{ marginBottom: theme.spacing.md }}>
              Sign Up
            </Text>
            <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.lg }}>
              Signup form would be rendered here with PureSignupForm component
            </Text>
            <button
              onClick={() => this.handleViewChange('login')}
              style={{
                padding: theme.spacing.sm,
                background: 'transparent',
                color: theme.colors.brand['500'],
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Already have an account? Login
            </button>
          </Container>
        );

      case 'activation':
        return (
          <Container variant="default" style={{ padding: theme.spacing.lg }}>
            <Text variant="h3" size="lg" style={{ marginBottom: theme.spacing.md }}>
              Activate Account
            </Text>
            <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.lg }}>
              Activation form would be rendered here with PureActivationForm component
            </Text>
          </Container>
        );

      default:
        return null;
    }
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, isLoading, children } = this.props;
    const { isError, error } = this.state;

    const containerStyles = createAuthContainerStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderContent()}
        {children}
      </div>
    );
  }
}

export default AuthContainer;
