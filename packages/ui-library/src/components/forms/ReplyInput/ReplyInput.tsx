/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode, ChangeEvent, FormEvent } from 'react';

/**
 * Props for ReplyInput component
 */
export interface IReplyInputProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Current value of reply input */
    value?: string;
    
    /** Change handler callback */
    handleChange?: (value: string) => void;
    
    /** Submit handler callback */
    handleSubmit?: (value: string) => void;
    
    /** Placeholder text */
    placeholder?: string;
    
    /** Disabled state */
    disabled?: boolean;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Input name attribute */
    name?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Show user avatar */
    showAvatar?: boolean;
    
    /** User ID for avatar */
    userId?: string;
    
    /** Avatar size */
    avatarSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    
    /** Border color for input */
    borderColor?: string;
    
    /** Avatar size in rem */
    avatarSizeRem?: string;
}

/**
 * State for ReplyInput component
 */
interface IReplyInputState {
    isFocused: boolean;
    hasError: boolean;
}

/**
 * Creates styles for ReplyInput component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IReplyInputProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createReplyInputStyles = (theme: ThemeTokens, props: IReplyInputProps): { [key: string]: string } => {
    const { disabled = false, showAvatar = true, avatarSize = 'md', avatarSizeRem = '2rem', borderColor = 'transparent' } = props;

    return {
        container: css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
            width: 100%;
            opacity: disabled ? 0.6 : 1;
            pointer-events: ${disabled ? 'none' : 'auto'};
        `,
        
        wrapper: css`
            position: relative;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
        `,
        
        input: css`
            flex: 1;
            width: 100%;
            padding: ${theme.spacing.md};
            border: 2px solid ${borderColor === 'transparent' ? theme.colors.border.light : borderColor};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.base};
            line-height: ${theme.typography.lineHeight.normal};
            transition: all 0.2s ease-in-out;
            
            &:focus {
                outline: none;
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 3px ${theme.colors.brand[100]}33;
            }
            
            &:disabled {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.secondary};
                cursor: not-allowed;
            }
            
            &::placeholder {
                color: ${theme.colors.text.secondary};
            }
        `,
        
        avatar: css`
            flex-shrink: 0;
            width: ${avatarSizeRem};
            height: ${avatarSizeRem};
        `,
        
        submitButton: css`
            margin-top: ${theme.spacing.sm};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: white;
            border: none;
            border-radius: ${theme.radius.md};
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover {
                background: ${theme.colors.brand[600]};
            }
            
            &:disabled {
                background: ${theme.colors.neutral[300]};
                cursor: not-allowed;
            }
        `
    };
};

/**
 * ReplyInput Component - Enterprise Class-Based Implementation
 * 
 * ReplyInput component for reply and comment input with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class ReplyInput extends PureComponent<IReplyInputProps, IReplyInputState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IReplyInputProps> = {
        value: '',
        name: 'reply',
        placeholder: 'Type a reply...',
        disabled: false,
        className: '',
        showAvatar: true,
        avatarSize: 'md',
        avatarSizeRem: '2rem',
        borderColor: 'transparent'
    };

    /**
     * Constructor with proper initialization
     * @param {IReplyInputProps} props - Component props
     */
    constructor(props: IReplyInputProps) {
        super(props);

        this.state = {
            isFocused: false,
            hasError: false
        };

        // Explicit method binding for enterprise patterns
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleInputFocus = this.handleInputFocus.bind(this);
        this.handleInputBlur = this.handleInputBlur.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('ReplyInput: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Handles input changes with validation
     * @param {ChangeEvent} event - Input change event
     */
    private handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
        const { handleChange, maxLength } = this.props;
        const newValue = event.target.value;

        // Validate length constraints
        if (maxLength && newValue.length > maxLength) {
            return; // Prevent exceeding max length
        }

        // Call change handler if provided
        if (handleChange) {
            handleChange(newValue);
        }

        // Update error state based on validation
        const hasError = newValue.trim().length === 0;
        if (hasError !== this.state.hasError) {
            this.setState({ hasError });
        }
    };

    /**
     * Handles input focus
     */
    private handleInputFocus = (): void => {
        this.setState({ isFocused: true });
    };

    /**
     * Handles input blur
     */
    private handleInputBlur = (): void => {
        this.setState({ isFocused: false });
    };

    /**
     * Handles form submission
     * @param {FormEvent} event - Form submit event
     */
    private handleSubmit = (event: FormEvent): void => {
        event.preventDefault();
        event.stopPropagation();

        const { handleSubmit, value } = this.props;

        if (handleSubmit && value && value.trim().length > 0) {
            handleSubmit(value.trim());
        }
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { 
            value, 
            placeholder, 
            disabled, 
            className, 
            name, 
            testId, 
            showAvatar, 
            userId, 
            avatarSize, 
            avatarSizeRem, 
            borderColor 
        } = this.props;
        const { hasError } = this.state;
        const styles = createReplyInputStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                <div className={styles.wrapper}>
                    {showAvatar && userId && (
                        <div className={styles.avatar}>
                            {/* Avatar placeholder - would import Avatar component here */}
                            <div 
                                style={{ 
                                    width: avatarSizeRem, 
                                    height: avatarSizeRem, 
                                    borderRadius: '50%', 
                                    backgroundColor: theme.colors.neutral[200] 
                                }}
                            />
                        </div>
                    )}
                    
                    <input
                        type="text"
                        name={name}
                        value={value || ''}
                        placeholder={placeholder}
                        disabled={disabled}
                        onFocus={this.handleInputFocus}
                        onBlur={this.handleInputBlur}
                        onChange={this.handleInputChange}
                        className={css(styles.input, hasError && css`
                            border-color: ${theme.colors.semantic.error};
                        `)}
                    />
                    
                    <button
                        type="submit"
                        onClick={this.handleSubmit}
                        disabled={disabled || !value || value.trim().length === 0}
                        className={styles.submitButton}
                    >
                        Reply
                    </button>
                </div>
            </div>
        );
    }
}

export default ReplyInput;
