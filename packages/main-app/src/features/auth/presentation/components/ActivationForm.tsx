/**
 * ActivationForm Component - Enterprise Business Logic Container
 * 
 * Business logic container for account activation functionality that orchestrates
 * the pure UI activation form components with activation services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all activation business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles activation flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IActivationFormProps,
  IActivationFormState
} from './interfaces/IActivationForm';
import { createActivationFormStyles } from './styles/ActivationForm.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * ActivationForm class component with enterprise patterns
 * 
 * This component contains ALL business logic for activation:
 * - Service integration and activation calls
 * - State management for activation flow
 * - Error handling and validation
 * - Mock activation for development
 */
class ActivationForm extends PureComponent<IActivationFormProps, IActivationFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IActivationFormProps> = {
    showHeader: true,
    showTimer: true,
    showResend: true,
    className: '',
    testId: 'activation-form'
  };

  /**
   * Constructor with proper initialization
   * @param {IActivationFormProps} props - Component props
   */
  constructor(props: IActivationFormProps) {
    super(props);

    this.state = {
      activationData: null,
      isLoading: false,
      isError: false,
      error: null,
      activationCode: '',
      isResending: false,
      timeRemaining: 300, // 5 minutes in seconds
      countdownActive: true
    };

    // Explicit method binding for enterprise patterns
    this.handleActivationCodeChange = this.handleActivationCodeChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleResendCode = this.handleResendCode.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.handleCountdownComplete = this.handleCountdownComplete.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load activation data
    this.loadActivationData();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IActivationFormProps): void {
    // Handle prop changes
    if (prevProps.email !== this.props.email) {
      this.loadActivationData();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, email } = this.props;

    if (!theme) {
      throw new Error('ActivationForm: theme prop is required for enterprise consistency');
    }

    if (!email) {
      throw new Error('ActivationForm: email prop is required for activation');
    }
  }

  /**
   * Loads activation data from service or mock
   */
  private loadActivationData = async (): Promise<void> => {
    const { email, activationService } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load activation data
      let activationData: any;

      if (activationService) {
        activationData = await activationService.getActivationData(email);
      } else {
        // Mock activation data for development
        activationData = await this.mockActivationData();
      }

      // Update state
      this.setState({
        activationData,
        isLoading: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load activation data';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles activation code input changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleActivationCodeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const value = event.target.value.replace(/\D/g, ''); // Only allow digits
    this.setState({ activationCode: value });
  };

  /**
   * Handles form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { activationCode } = this.state;
    const { email, activationService, onActivationSuccess } = this.props;

    if (activationCode.length !== 6) {
      this.setState({ error: 'Please enter a 6-digit activation code' });
      return;
    }

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      if (activationService) {
        await activationService.activate(email, activationCode);
      } else {
        // Mock activation for development
        await this.mockActivation(email, activationCode);
      }

      // Notify parent of successful activation
      if (onActivationSuccess) {
        onActivationSuccess();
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
   * Handles resend activation code
   */
  private handleResendCode = async (): Promise<void> => {
    const { email, activationService, onResendSuccess } = this.props;

    this.setState({ isResending: true, error: null });

    try {
      if (activationService) {
        await activationService.resendActivationCode(email);
      } else {
        // Mock resend for development
        await this.mockResendActivationCode(email);
      }

      // Reset countdown
      this.setState({
        isResending: false,
        timeRemaining: 300,
        countdownActive: true
      });

      // Notify parent of successful resend
      if (onResendSuccess) {
        onResendSuccess();
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to resend activation code';
      this.setState({
        isResending: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadActivationData();
  };

  /**
   * Handles countdown timer completion
   */
  private handleCountdownComplete = (): void => {
    this.setState({ countdownActive: false });
  };

  /**
   * Mock activation data for development
   * @returns {Promise<Object>} Mock activation data
   */
  private mockActivationData = async (): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      email: this.props.email,
      activationCode: '123456',
      expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      isActivated: false
    };
  };

  /**
   * Mock activation for development
   * @param {string} email - User email
   * @param {string} code - Activation code
   * @returns {Promise<void>} Promise that resolves on successful activation
   */
  private mockActivation = async (email: string, code: string): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (code === '123456') {
      console.log(`Mock activation successful for ${email}`);
    } else {
      throw new Error('Invalid activation code');
    }
  };

  /**
   * Mock resend activation code for development
   * @param {string} email - User email
   * @returns {Promise<void>} Promise that resolves on successful resend
   */
  private mockResendActivationCode = async (email: string): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Mock activation code resent to ${email}`);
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
          Activation Error
        </Text>
        <Text variant="body2" color="secondary">
          {this.state.error || 'An error occurred during activation'}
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
          {title || 'Activate Account'}
        </Text>
      </Container>
    );
  }

  /**
   * Renders countdown timer
   * @returns {ReactNode} Countdown component
   */
  private renderCountdown(): ReactNode {
    const { theme, showTimer } = this.props;
    const { timeRemaining, countdownActive } = this.state;

    if (!showTimer || !countdownActive) return null;

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    return (
      <div style={{
        textAlign: 'center',
        marginBottom: theme.spacing.lg
      }}>
        <Text variant="body2" color="secondary">
          Code expires in: {minutes}:{seconds.toString().padStart(2, '0')}
        </Text>
      </div>
    );
  }

  /**
   * Renders activation form
   * @returns {ReactNode} Form component
   */
  private renderActivationForm(): ReactNode {
    const { theme } = this.props;
    const { activationCode, isLoading, isResending } = this.state;

    return (
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: theme.spacing.lg }}>
            <Text variant="h3" size="lg" style={{ marginBottom: theme.spacing.md }}>
              Enter Activation Code
            </Text>
            <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.md }}>
              We've sent a 6-digit activation code to your email address.
              Please enter it below to activate your account.
            </Text>
          </div>

          <div style={{ marginBottom: theme.spacing.lg }}>
            <input
              type="text"
              value={activationCode}
              onChange={this.handleActivationCodeChange}
              placeholder="Enter 6-digit code"
              maxLength={6}
              style={{
                width: '100%',
                padding: theme.spacing.md,
                fontSize: theme.typography.fontSize.lg,
                textAlign: 'center',
                letterSpacing: '0.5em',
                border: `1px solid ${theme.colors.border.medium}`,
                borderRadius: theme.radius.md,
                background: theme.colors.background.secondary,
                color: theme.colors.text.primary
              }}
            />
          </div>

          {this.state.error && (
            <div style={{
              padding: theme.spacing.sm,
              background: theme.colors.semantic.error,
              color: theme.colors.text.inverse,
              borderRadius: theme.radius.md,
              marginBottom: theme.spacing.lg,
              textAlign: 'center'
            }}>
              <Text variant="body2">
                {this.state.error}
              </Text>
            </div>
          )}

          <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'center' }}>
            <button
              type="submit"
              disabled={isLoading || activationCode.length !== 6}
              style={{
                padding: theme.spacing.sm,
                background: isLoading || activationCode.length !== 6
                  ? theme.colors.text.secondary
                  : theme.colors.brand['500'],
                color: theme.colors.text.inverse,
                border: 'none',
                borderRadius: theme.radius.md,
                cursor: isLoading || activationCode.length !== 6 ? 'not-allowed' : 'pointer',
                minWidth: '120px'
              }}
            >
              {isLoading ? 'Activating...' : 'Activate'}
            </button>

            {this.state.showResend && (
              <button
                type="button"
                disabled={isResending}
                onClick={this.handleResendCode}
                style={{
                  padding: theme.spacing.sm,
                  background: 'transparent',
                  color: theme.colors.brand['500'],
                  border: `1px solid ${theme.colors.brand['500']}`,
                  borderRadius: theme.radius.md,
                  cursor: isResending ? 'not-allowed' : 'pointer',
                  minWidth: '120px'
                }}
              >
                {isResending ? 'Sending...' : 'Resend Code'}
              </button>
            )}
          </div>
        </form>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { isLoading, isError } = this.state;

    const containerStyles = createActivationFormStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderCountdown()}
        {this.renderActivationForm()}
        {children}
      </div>
    );
  }
}

export default ActivationForm;
