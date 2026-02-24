/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for FormControls component
 */
export interface IFormControlsProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Submit handler callback */
    handleSubmit?: () => void;
    
    /** Disabled state */
    disabled?: boolean;
    
    /** Loading state */
    isLoading?: boolean;
    
    /** Submit button text */
    submitText?: string;
    
    /** Loading text */
    loadingText?: string;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Button variant */
    variant?: 'default' | 'primary' | 'secondary';
    
    /** Child components */
    children?: ReactNode;
}

/**
 * State for FormControls component
 */
interface IFormControlsState {
    isInternalLoading: boolean;
    error: Error | null;
}

/**
 * Creates styles for FormControls component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IFormControlsProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createFormControlsStyles = (theme: ThemeTokens, props: IFormControlsProps): { [key: string]: string } => {
    const { disabled = false, isLoading = false, variant = 'default' } = props;

    return {
        container: css`
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.md} 0;
            margin-top: ${theme.spacing.lg};
        `,
        
        button: css`
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            background: ${variant === 'primary' ? theme.colors.brand[500] : 
                       variant === 'secondary' ? theme.colors.neutral[500] : 
                       theme.colors.background.primary};
            color: ${variant === 'primary' || variant === 'secondary' ? 'white' : theme.colors.text.primary};
            border: none;
            border-radius: ${theme.radius.md};
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.md};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            opacity: ${disabled ? 0.6 : 1};
            pointer-events: ${disabled ? 'none' : 'auto'};
            
            &:hover:not(:disabled) {
                background: ${variant === 'primary' ? theme.colors.brand[600] : 
                           variant === 'secondary' ? theme.colors.neutral[600] : 
                           theme.colors.background.secondary};
                transform: translateY(-1px);
                box-shadow: 0 4px 8px ${theme.colors.shadow.medium};
            }
            
            &:focus {
                outline: 2px solid ${variant === 'primary' ? theme.colors.brand[500] : 
                          variant === 'secondary' ? theme.colors.neutral[500] : 
                          theme.colors.brand[500]};
                outline-offset: 2px;
            }
            
            &:disabled {
                cursor: not-allowed;
                opacity: 0.6;
            }
        `,
        
        errorMessage: css`
            color: ${theme.colors.semantic.error};
            font-size: ${theme.typography.fontSize.sm};
            margin-top: ${theme.spacing.sm};
            padding: ${theme.spacing.sm};
            background: ${theme.colors.error[50]};
            border: 1px solid ${theme.colors.error[200]};
            border-radius: ${theme.radius.sm};
        `
    };
};

/**
 * FormControls Component - Enterprise Class-Based Implementation
 * 
 * FormControls component for form action buttons with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class FormControls extends PureComponent<IFormControlsProps, IFormControlsState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IFormControlsProps> = {
        disabled: false,
        isLoading: false,
        submitText: 'Submit',
        loadingText: 'Loading...',
        className: '',
        variant: 'default',
        testId: 'form-controls'
    };

    /**
     * Constructor with proper initialization
     * @param {IFormControlsProps} props - Component props
     */
    constructor(props: IFormControlsProps) {
        super(props);

        this.state = {
            isInternalLoading: false,
            error: null
        };

        // Explicit method binding for enterprise patterns
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('FormControls: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Component did update lifecycle
     * @param {IFormControlsProps} prevProps - Previous props
     */
    public componentDidUpdate(prevProps: IFormControlsProps): void {
        const { isLoading } = this.props;
        const { isLoading: prevIsLoading } = prevProps;

        // Handle loading state changes for smooth transitions
        if (isLoading !== prevIsLoading) {
            if (isLoading && !prevIsLoading) {
                // Start loading
                this.setState({ isInternalLoading: true });
            } else if (!isLoading && prevIsLoading) {
                // End loading with slight delay for smooth transition
                setTimeout(() => {
                    this.setState({ isInternalLoading: false });
                }, 200);
            }
        }
    }

    /**
     * Handles form submission with error handling
     */
    private handleSubmit = async (): Promise<void> => {
        const { handleSubmit, disabled } = this.props;

        if (disabled || this.state.isInternalLoading) {
            return;
        }

        try {
            this.setState({ error: null, isInternalLoading: true });
            
            if (handleSubmit) {
                await handleSubmit();
            }
        } catch (error) {
            this.setState({ error });
        } finally {
            this.setState({ isInternalLoading: false });
        }
    };

    /**
     * Renders error message if present
     * @returns {ReactNode | null} Error message component
     */
    private renderError(): ReactNode | null {
        const { error } = this.state;
        
        if (!error) return null;
        
        const styles = createFormControlsStyles(this.props.theme, this.props);
        
        return (
            <div className={styles.errorMessage}>
                {error.message}
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { 
            children, 
            className, 
            testId, 
            isLoading, 
            disabled,
            submitText,
            loadingText,
            variant
        } = this.props;
        const { isInternalLoading, error } = this.state;
        const styles = createFormControlsStyles(this.props.theme, this.props);
        
        const isCurrentlyLoading = isLoading || isInternalLoading;
        
        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                {children && (
                    <div>
                        {children}
                    </div>
                )}
                
                <button
                    className={styles.button}
                    disabled={disabled || isCurrentlyLoading}
                    onClick={this.handleSubmit}
                    type="submit"
                    aria-busy={isCurrentlyLoading}
                    aria-label={isCurrentlyLoading ? loadingText : submitText}
                >
                    {isCurrentlyLoading ? loadingText : submitText}
                </button>
                
                {this.renderError()}
            </div>
        );
    }
}

export default FormControls;
