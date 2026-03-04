/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode, ChangeEvent } from 'react';

/**
 * Props for TitleInput component
 */
export interface ITitleInputProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Current value of the title input */
    value?: string;

    /** Change handler callback */
    handleChange?: (value: string) => void;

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

    /** Input name attribute */
    name?: string;

    /** Test ID for testing */
    testId?: string;
}

/**
 * State for TitleInput component
 */
interface ITitleInputState {
    isFocused: boolean;
    hasError: boolean;
}

/**
 * Creates styles for TitleInput component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITitleInputProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createTitleInputStyles = (theme: ThemeTokens, props: ITitleInputProps): { [key: string]: string } => {
    return {
        container: css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
            width: 100%;
            opacity: ${props.disabled ? 0.6 : 1};
            pointer-events: ${props.disabled ? 'none' : 'auto'};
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
            border: 2px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.semibold};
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
 * TitleInput Component - Enterprise Class-Based Implementation
 * 
 * TitleInput component for title input with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class TitleInput extends PureComponent<ITitleInputProps, ITitleInputState> {

    /**
     * Default props for the component
     */
    static defaultProps: Partial<ITitleInputProps> = {
        value: '',
        name: 'title',
        maxLength: 32,
        minLength: 1,
        placeholder: 'Type a title',
        disabled: false,
        className: '',
        testId: 'title-input'
    };

    /**
     * Constructor with proper initialization
     * @param {ITitleInputProps} props - Component props
     */
    constructor(props: ITitleInputProps) {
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
            throw new Error('TitleInput: theme prop is required for enterprise consistency');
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
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const {
            value,
            name,
            placeholder,
            disabled,
            maxLength,
            minLength,
            testId
        } = this.props;
        const { hasError } = this.state;
        const styles = createTitleInputStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container)}
                data-testid={testId}
            >
                <div className={styles.wrapper}>
                    <input
                        type="text"
                        name={name}
                        minLength={minLength}
                        maxLength={maxLength}
                        value={value || ''}
                        placeholder={placeholder}
                        disabled={disabled}
                        onFocus={this.handleFocus}
                        onBlur={this.handleBlur}
                        onChange={this.handleInputChange}
                        className={styles.input}
                    />
                    {hasError && (
                        <div className={css`
                            color: ${this.props.theme.colors.semantic.error};
                            font-size: ${this.props.theme.typography.fontSize.sm};
                            margin-top: ${this.props.theme.spacing.xs};
                        `}>
                            Minimum length is {minLength} characters
                        </div>
                    )}
                </div>
            </div>
        );
    }
}

export default TitleInput;
