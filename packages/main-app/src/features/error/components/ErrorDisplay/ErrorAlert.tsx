/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ErrorAlert as UIErrorAlert } from '../../../../../../ui-library/src/molecules';

// Define local interfaces to avoid import issues
interface IError {
    id: string;
    message: string;
    userMessage?: string;
    technicalDetails?: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    timestamp?: string;
}

interface IErrorContext {
    // Define as needed for compatibility
}

const ErrorSeverity = {
    LOW: 'LOW',
    MEDIUM: 'MEDIUM',
    HIGH: 'HIGH',
    CRITICAL: 'CRITICAL'
} as const;

type ErrorSeverity = typeof ErrorSeverity[keyof typeof ErrorSeverity];

interface ErrorAlertProps {
    error: IError;
    context?: IErrorContext;
    theme: ThemeTokens;
    onDismiss?: () => void;
    autoDismiss?: boolean;
    autoDismissDelay?: number;
    showIcon?: boolean | undefined;
    variant?: 'default' | 'filled' | 'outlined';
    size?: 'small' | 'medium' | 'large';
    className?: string;
    testId?: string;
}

interface ErrorAlertState {
    error?: Error | null;
}

/**
 * Error Alert Class Component
 * 
 * Enterprise error alert component using ErrorAlert molecule for
 * consistent styling and functionality. Follows class-based
 * architecture with proper error boundaries and theme integration.
 */
class ErrorAlert extends PureComponent<ErrorAlertProps, ErrorAlertState> {
    constructor(props: ErrorAlertProps) {
        super(props);
        this.state = { error: null };
    }

    public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.error('ErrorAlert caught an error:', error, errorInfo);
        this.setState({ error });
    }

    /**
     * Handle dismiss action
     */
    private handleDismiss = (): void => {
        if (this.props.onDismiss) {
            this.props.onDismiss();
        }
    };

    /**
     * Handle alert click
     */
    private handleAlertClick = (): void => {
        console.log('Error alert clicked:', this.props.error.id);
    };

    /**
     * Map error severity to molecule severity
     */
    private mapSeverity = (severity: ErrorSeverity): 'info' | 'warning' | 'error' | 'critical' => {
        switch (severity) {
            case ErrorSeverity.LOW:
                return 'info';
            case ErrorSeverity.MEDIUM:
                return 'warning';
            case ErrorSeverity.HIGH:
            case ErrorSeverity.CRITICAL:
                return 'error';
            default:
                return 'error';
        }
    };

    /**
     * Map size to molecule size
     */
    private mapSize = (size?: 'small' | 'medium' | 'large'): 'xs' | 'sm' | 'md' | 'lg' | 'xl' => {
        switch (size) {
            case 'small':
                return 'sm';
            case 'large':
                return 'lg';
            default:
                return 'md';
        }
    };

    /**
     * Map variant to molecule variant
     */
    private mapVariant = (variant?: 'default' | 'filled' | 'outlined'): 'default' | 'filled' | 'outlined' => {
        return variant || 'default';
    };

    /**
     * Render error state
     */
    private renderError = (error: Error): ReactNode => (
        <div className={css`
            padding: ${this.props.theme.spacing.lg};
            background: ${this.props.theme.colors.semantic.error};
            color: ${this.props.theme.colors.text.inverse};
            border-radius: ${this.props.theme.radius.md};
            text-align: center;
        `}>
            <div className={css`
                font-size: ${this.props.theme.typography.fontSize.lg};
                font-weight: ${this.props.theme.typography.fontWeight.semibold};
                margin-bottom: ${this.props.theme.spacing.sm};
            `}>
                🚨 Component Error
            </div>

            <p className={css`
                font-size: ${this.props.theme.typography.fontSize.base};
                margin: 0 0 ${this.props.theme.spacing.md} 0;
            `}>
                {error.message}
            </p>

            <button
                onClick={() => window.location.reload()}
                className={css`
                    padding: ${this.props.theme.spacing.sm} ${this.props.theme.spacing.md};
                    background: ${this.props.theme.colors.brand[500]};
                    color: ${this.props.theme.colors.text.inverse};
                    border: none;
                    border-radius: ${this.props.theme.radius.sm};
                    font-size: ${this.props.theme.typography.fontSize.sm};
                    cursor: pointer;
                    transition: all 0.2s ease;
                    
                    &:hover {
                        background: ${this.props.theme.colors.brand[600]};
                    }
                `}
            >
                🔄 Reload
            </button>
        </div>
    );

    public override render(): ReactNode {
        if (this.state.error) {
            return this.renderError(this.state.error);
        }

        const { error, theme, className, testId } = this.props;

        // Convert IError to ErrorData format
        const errorData = {
            message: error.userMessage || error.message,
            code: error.id,
            severity: this.mapSeverity(error.severity),
            details: error.technicalDetails || undefined,
            timestamp: error.timestamp || undefined
        };

        return (
            <UIErrorAlert
                error={errorData}
                theme={theme}
                size={this.mapSize(this.props.size)}
                variant={this.mapVariant(this.props.variant)}
                showIcon={this.props.showIcon}
                showDismiss={!!(this.props.onDismiss || this.props.autoDismiss)}
                autoDismiss={this.props.autoDismiss}
                autoDismissDelay={this.props.autoDismissDelay}
                className={className}
                testId={testId}
                onDismiss={this.handleDismiss}
                onClick={this.handleAlertClick}
            />
        );
    }
}

/**
 * Error Alert Hook
 * 
 * Custom hook for managing error alerts (legacy compatibility)
 */
export const useErrorAlert = (
    error: IError,
    options?: {
        autoDismiss?: boolean;
        autoDismissDelay?: number;
        onDismiss?: () => void;
    }
) => {
    // This hook is deprecated - use the ErrorAlert component directly
    console.warn('useErrorAlert hook is deprecated. Use ErrorAlert component instead.');

    return {
        isVisible: true,
        isDismissing: false,
        dismiss: options?.onDismiss || (() => { }),
        reset: () => { }
    };
};

export default ErrorAlert;
