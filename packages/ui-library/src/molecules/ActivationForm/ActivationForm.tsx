import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for ActivationForm component
 */
export interface IActivationFormProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** User email for activation */
    email: string;

    /** Activation service interface */
    activationService?: {
        getActivationData(email: string): Promise<any>;
        activate(email: string, code: string): Promise<void>;
        resendActivationCode(email: string): Promise<void>;
    };

    /** Success callback for activation */
    onActivationSuccess?: () => void;

    /** Success callback for resend */
    onResendSuccess?: () => void;

    /** Show header section */
    showHeader?: boolean;

    /** Show countdown timer */
    showTimer?: boolean;

    /** Show resend button */
    showResend?: boolean;

    /** Custom title */
    title?: string;

    /** Additional CSS class name */
    className?: string;

    /** Test ID for testing */
    testId?: string;

    /** Additional children */
    children?: ReactNode;
}

/**
 * State for ActivationForm component
 */
interface IActivationFormState {
    activationData: any;
    isLoading: boolean;
    isError: boolean;
    error: string | null;
    activationCode: string;
    isResending: boolean;
    timeRemaining: number;
    countdownActive: boolean;
}

/**
 * Creates styles for ActivationForm component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
const createActivationFormStyles = (theme: ThemeTokens): string => css`
    font-family: ${theme.typography.fontFamily.sans[0]};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    min-height: 400px;
`;

/**
 * ActivationForm Component - Enterprise Class-Based Implementation
 * 
 * ActivationForm component for account activation with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class ActivationForm extends PureComponent<IActivationFormProps, IActivationFormState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IActivationFormProps> = {
        showHeader: true,
        showTimer: true,
        showResend: true,
        className: '',
        testId: 'activation-form'
    };

    /**
     * Countdown timer interval
     */
    private countdownInterval: NodeJS.Timeout | null = null;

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
    public componentDidMount(): void {
        // Validate props
        this.validateProps();

        // Load activation data
        this.loadActivationData();

        // Start countdown timer
        this.startCountdown();
    }

    /**
     * Component will unmount lifecycle
     */
    public componentWillUnmount(): void {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
    }

    /**
     * Component did update lifecycle
     */
    public componentDidUpdate(prevProps: IActivationFormProps): void {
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
     * Starts countdown timer
     */
    private startCountdown = (): void => {
        this.countdownInterval = setInterval(() => {
            this.setState(prevState => {
                if (prevState.timeRemaining <= 1) {
                    this.handleCountdownComplete();
                    return { timeRemaining: 0, countdownActive: false };
                }
                return { timeRemaining: prevState.timeRemaining - 1, countdownActive: true };
            });
        }, 1000);
    };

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

            // Restart countdown
            this.startCountdown();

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
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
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
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: `3px solid ${theme.colors.border.light}`,
                    borderTop: `3px solid ${theme.colors.brand[500]}`,
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }} />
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
                <h3 style={{
                    color: theme.colors.semantic.error,
                    margin: 0
                }}>
                    Activation Error
                </h3>
                <p style={{
                    color: theme.colors.text.secondary,
                    margin: 0,
                    textAlign: 'center'
                }}>
                    {this.state.error || 'An error occurred during activation'}
                </p>
                <button
                    onClick={this.handleRetry}
                    style={{
                        padding: theme.spacing.sm,
                        background: theme.colors.brand[500],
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
            <div style={{
                padding: theme.spacing.lg,
                borderBottom: `1px solid ${theme.colors.border.light}`,
                textAlign: 'center'
            }}>
                <h2 style={{
                    fontSize: theme.typography.fontSize.xl,
                    fontWeight: theme.typography.fontWeight.bold,
                    margin: 0,
                    color: theme.colors.text.primary
                }}>
                    {title || 'Activate Account'}
                </h2>
            </div>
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
                <p style={{
                    fontSize: theme.typography.fontSize.sm,
                    color: theme.colors.text.secondary,
                    margin: 0
                }}>
                    Code expires in: {minutes}:{seconds.toString().padStart(2, '0')}
                </p>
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
            <div style={{ padding: theme.spacing.lg }}>
                <form onSubmit={this.handleSubmit}>
                    <div style={{ marginBottom: theme.spacing.lg }}>
                        <h3 style={{
                            fontSize: theme.typography.fontSize.lg,
                            fontWeight: theme.typography.fontWeight.medium,
                            marginBottom: theme.spacing.md,
                            margin: 0,
                            color: theme.colors.text.primary
                        }}>
                            Enter Activation Code
                        </h3>
                        <p style={{
                            fontSize: theme.typography.fontSize.sm,
                            color: theme.colors.text.secondary,
                            marginBottom: theme.spacing.md,
                            margin: 0
                        }}>
                            We've sent a 6-digit activation code to your email address.
                            Please enter it below to activate your account.
                        </p>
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
                                color: theme.colors.text.primary,
                                boxSizing: 'border-box'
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
                            <p style={{ margin: 0 }}>
                                {this.state.error}
                            </p>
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
                                    : theme.colors.brand[500],
                                color: theme.colors.text.inverse,
                                border: 'none',
                                borderRadius: theme.radius.md,
                                cursor: isLoading || activationCode.length !== 6 ? 'not-allowed' : 'pointer',
                                minWidth: '120px',
                                fontSize: theme.typography.fontSize.sm,
                                fontWeight: theme.typography.fontWeight.medium
                            }}
                        >
                            {isLoading ? 'Activating...' : 'Activate'}
                        </button>

                        {this.props.showResend && (
                            <button
                                type="button"
                                disabled={isResending}
                                onClick={this.handleResendCode}
                                style={{
                                    padding: theme.spacing.sm,
                                    background: 'transparent',
                                    color: theme.colors.brand[500],
                                    border: `1px solid ${theme.colors.brand[500]}`,
                                    borderRadius: theme.radius.md,
                                    cursor: isResending ? 'not-allowed' : 'pointer',
                                    minWidth: '120px',
                                    fontSize: theme.typography.fontSize.sm,
                                    fontWeight: theme.typography.fontWeight.medium
                                }}
                            >
                                {isResending ? 'Sending...' : 'Resend Code'}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { theme, className, testId, children } = this.props;
        const { isLoading, isError } = this.state;

        const containerStyles = createActivationFormStyles(theme);

        if (isLoading) {
            return this.renderLoading();
        }

        if (isError) {
            return this.renderError();
        }

        return (
            <div className={css(containerStyles, className)} data-testid={testId}>
                {this.renderHeader()}
                {this.renderCountdown()}
                {this.renderActivationForm()}
                {children}
            </div>
        );
    }
}

export default ActivationForm;
