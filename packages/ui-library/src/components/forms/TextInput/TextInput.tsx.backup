/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode, ChangeEvent } from 'react';

/**
 * Props for TextInput component
 */
interface ITextInputProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Current value of the text input */
    value?: string;

    /** Change handler callback */
    handleChange?: (value: string) => void;

    /** Minimum height of the textarea */
    minHeight?: number;

    /** Maximum character count */
    maxLength?: number;

    /** Minimum character count */
    minLength?: number;

    /** Placeholder text */
    placeholder?: string;

    /** Disabled state */
    disabled?: boolean;

    /** Additional CSS class name */
    className?: string;

    /** Input variant type */
    variant?: 'textarea' | 'input';

    /** Input name attribute */
    name?: string;

    /** Test ID for testing */
    testId?: string;
}

/**
 * State for TextInput component
 */
interface ITextInputState {
    isFocused: boolean;
    hasError: boolean;
}

/**
 * Creates styles for TextInput component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITextInputProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createTextInputStyles = (theme: ThemeTokens, props: ITextInputProps): { [key: string]: string } => {
    const { variant = 'textarea', disabled = false } = props;

    return {
        container: css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
            width: 100%;
            opacity: disabled ? 0.6 : 1;
            pointer-events: ${disabled ? 'none' : 'auto'};
        `,

        textarea: css`
            width: 100%;
            min-height: ${props.minHeight ? `${props.minHeight}px` : '120px'};
            padding: ${theme.spacing.md};
            border: 2px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.base};
            line-height: ${theme.typography.lineHeight.normal};
            resize: vertical;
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

        input: css`
            width: 100%;
            padding: ${theme.spacing.md};
            border: 2px solid ${theme.colors.border.light};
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
        `
    };
};

/**
 * TextInput Component - Enterprise Class-Based Implementation
 * 
 * TextInput component for user text input with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class TextInput extends PureComponent<ITextInputProps, ITextInputState> {

    /**
     * Default props for the component
     */
    static defaultProps: Partial<ITextInputProps> = {
        value: '',
        name: 'text',
        minHeight: 120,
        maxLength: 999,
        minLength: 1,
        placeholder: "What's on your mind?",
        disabled: false,
        className: '',
        variant: 'textarea',
        testId: 'text-input'
    };

    /**
     * Constructor with proper initialization
     * @param {ITextInputProps} props - Component props
     */
    constructor(props: ITextInputProps) {
        super(props);

        this.state = {
            isFocused: false,
            hasError: false
        };

        // Explicit method binding for enterprise patterns
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleFocus = this.handleFocus.bind(this);
        this.handleBlur = this.handleBlur.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('TextInput: theme prop is required for enterprise consistency');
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
    private handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { handleChange, maxLength, minLength } = this.props;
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
        const hasError = minLength && newValue.length > 0 && newValue.length < minLength;
        if (hasError !== this.state.hasError) {
            this.setState({ hasError });
        }
    };

    /**
     * Handles input focus
     */
    private handleFocus = (): void => {
        this.setState({ isFocused: true });
    };

    /**
     * Handles input blur
     */
    private handleBlur = (): void => {
        this.setState({ isFocused: false });
    };

    /**
     * Renders the appropriate input element based on variant
     * @returns {ReactNode} Rendered input element
     */
    private renderInputElement = (): ReactNode => {
        const {
            variant = 'textarea',
            value,
            name,
            placeholder,
            disabled,
            maxLength,
            minLength,
            testId
        } = this.props;

        const styles = createTextInputStyles(this.props.theme, this.props);

        const commonProps = {
            value: value || '',
            name,
            placeholder,
            disabled,
            maxLength,
            minLength,
            onFocus: this.handleFocus,
            onBlur: this.handleBlur,
            onChange: this.handleInputChange,
            'data-testid': testId,
            className: styles[variant]
        };

        if (variant === 'textarea') {
            return (
                <textarea
                    {...commonProps}
                    style={{ minHeight: this.props.minHeight }}
                />
            );
        }

        return <input type="text" {...commonProps} />;
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const { hasError } = this.state;
        const styles = createTextInputStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                {this.renderInputElement()}
                {hasError && (
                    <div className={css`
                        color: ${this.props.theme.colors.semantic.error};
                        font-size: ${this.props.theme.typography.fontSize.sm};
                        margin-top: ${this.props.theme.spacing.xs};
                    `}>
                        Minimum length is {this.props.minLength} characters
                    </div>
                )}
            </div>
        );
    }
}

export default TextInput;
