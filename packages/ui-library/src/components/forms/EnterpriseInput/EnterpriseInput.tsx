/**
 * EnterpriseInput Component - Pure UI Component
 * 
 * A pure enterprise input component that renders input fields without
 * internal state management. All business logic is handled by EnterpriseInputContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps } from '../../types';

/**
 * Input states
 */
export type InputState = 'default' | 'error' | 'success' | 'warning';

/**
 * Enterprise Input Props
 */
export interface IEnterpriseInputProps extends BaseComponentProps {
    /** Input name */
    name?: string;
    /** Input value */
    value?: string | number;
    /** Placeholder text */
    placeholder?: string;
    /** Input type */
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'file';
    /** Disabled state */
    disabled?: boolean;
    /** Required field */
    required?: boolean;
    /** Read only */
    readOnly?: boolean;
    /** Auto focus */
    autoFocus?: boolean;
    /** Max length */
    maxLength?: number;
    /** Min length */
    minLength?: number;
    /** Pattern */
    pattern?: string;
    /** Left icon */
    leftIcon?: ReactNode;
    /** Right icon */
    rightIcon?: ReactNode;
    /** Helper text */
    helperText?: string;
    /** Label text */
    label?: string;
    /** Hide label */
    hideLabel?: boolean;
    /** Show error */
    showError?: boolean;
    /** Error message */
    errorMessage?: string;
    /** Input ref */
    inputRef?: RefObject<HTMLInputElement | null>;
    /** Use theme */
    useTheme?: boolean;
    /** Background color */
    backgroundColor?: string;
    /** Border color */
    borderColor?: string;
    /** Text color */
    textColor?: string;
    /** Placeholder color */
    placeholderColor?: string;
    /** Input size */
    size?: 'sm' | 'md' | 'lg';
    /** Input variant */
    variant?: 'default' | 'outlined' | 'filled';
    /** Input state */
    state?: InputState;
    /** Change handler */
    onChange?: (value: string | number | React.ChangeEvent<HTMLInputElement>) => void;
    /** Value change handler */
    onValueChange?: (value: string | number) => void;
    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** Validation function */
    validator?: (value: string | number) => string | null;

    // Container-managed props
    /** Internal value from container */
    internalValue?: string | number;
    /** Validation error from container */
    validationError?: string | null;
    /** Is valid from container */
    isValid?: boolean;
    /** Is focused from container */
    isFocused?: boolean;
    /** Is hovered from container */
    isHovered?: boolean;
    /** Change handler from container */
    onContainerChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Focus handler from container */
    onContainerFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** Blur handler from container */
    onContainerBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** Mouse enter handler from container */
    onContainerMouseEnter?: () => void;
    /** Mouse leave handler from container */
    onContainerMouseLeave?: () => void;
}

/**
 * Creates styles for EnterpriseInput component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IEnterpriseInputProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createEnterpriseInputStyles = (theme: ThemeTokens, props: IEnterpriseInputProps): { [key: string]: string } => {
    const { size = 'md', variant = 'default', state = 'default', disabled = false } = props;

    return {
        container: css`
            position: relative;
            width: 100%;
        `,

        label: css`
            display: block;
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.medium};
            margin-bottom: ${theme.spacing.xs};
            color: ${state === 'error' ? theme.colors.semantic.error : theme.colors.text.primary};
            opacity: ${disabled ? 0.6 : 1};
        `,

        inputContainer: css`
            position: relative;
            width: 100%;
        `,

        icon: css`
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            color: ${theme.colors.text.tertiary};
            pointer-events: none;
        `,

        leftIcon: css`
            left: ${theme.spacing.sm};
        `,

        rightIcon: css`
            right: ${theme.spacing.sm};
        `,

        input: css`
            width: 100%;
            padding: ${size === 'sm' ? theme.spacing.xs + ' ' + theme.spacing.sm :
                size === 'lg' ? theme.spacing.md + ' ' + theme.spacing.lg :
                    theme.spacing.sm + ' ' + theme.spacing.md};
            padding-left: ${props.leftIcon ? '2.5rem' : theme.spacing.sm};
            padding-right: ${props.rightIcon ? '2.5rem' : theme.spacing.sm};
            border: 1px solid ${state === 'error' ? theme.colors.semantic.error :
                state === 'success' ? theme.colors.semantic.success :
                    state === 'warning' ? theme.colors.semantic.warning :
                        theme.colors.border.medium};
            border-radius: ${theme.radius.md};
            background-color: ${variant === 'filled' ? theme.colors.background.tertiary : theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-size: ${theme.typography.fontSize.base};
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
            
            &:focus {
                outline: none;
                border-color: ${state === 'error' ? theme.colors.semantic.error : theme.colors.brand[500]};
                box-shadow: 0 0 0 2px ${state === 'error' ? theme.colors.semantic.error + '20' : theme.colors.brand[500] + '20'};
            }
            
            &:disabled {
                background-color: ${theme.colors.background.tertiary};
                cursor: not-allowed;
                opacity: 0.6;
            }
            
            &::placeholder {
                color: ${theme.colors.text.tertiary};
            }
        `,

        helperText: css`
            font-size: ${theme.typography.fontSize.sm};
            margin-top: ${theme.spacing.xs};
            color: ${state === 'error' ? theme.colors.semantic.error : theme.colors.text.secondary};
        `,

        errorText: css`
            color: ${theme.colors.semantic.error};
            font-size: ${theme.typography.fontSize.sm};
            margin-top: ${theme.spacing.xs};
        `
    };
};

/**
 * Pure EnterpriseInput Component
 * 
 * Renders enterprise input fields without internal state management.
 * All business logic is handled by EnterpriseInputContainer.
 */
class EnterpriseInput extends PureComponent<IEnterpriseInputProps> {

    private inputRef: RefObject<HTMLInputElement>;

    static defaultProps: Partial<IEnterpriseInputProps> = {
        type: 'text',
        disabled: false,
        required: false,
        readOnly: false,
        autoFocus: false,
        hideLabel: false,
        showError: true,
        useTheme: true,
        size: 'md',
        variant: 'default',
        state: 'default',
        className: '',
        testId: 'enterprise-input',
        internalValue: '',
        validationError: null,
        isValid: true,
        isFocused: false,
        isHovered: false,
    };

    constructor(props: IEnterpriseInputProps) {
        super(props);
        this.inputRef = createRef<HTMLInputElement>();
    }

    /**
     * Get container classes
     */
    private getContainerClasses = (): string => {
        const { className } = this.props;
        return `${className || ''}`;
    };

    /**
     * Render component content
     */
    override render(): ReactNode {
        const {
            name,
            placeholder,
            type = 'text',
            disabled,
            required,
            readOnly,
            autoFocus,
            maxLength,
            minLength,
            pattern,
            leftIcon,
            rightIcon,
            helperText,
            label,
            hideLabel = false,
            showError = true,
            errorMessage,
            inputRef,
            size = 'md',
            variant = 'default',
            state = 'default',
            className,
            testId,
            internalValue = '',
            validationError,
            isValid = true,
            onContainerChange,
            onContainerFocus,
            onContainerBlur,
            onContainerMouseEnter,
            onContainerMouseLeave,
        } = this.props;

        const styles = createEnterpriseInputStyles(this.props.theme || {} as ThemeTokens, this.props);
        const displayError = validationError || errorMessage;
        const hasError = !isValid && (showError || displayError);

        return (
            <div className={styles.container}>
                {/* Label */}
                {label && !hideLabel && (
                    <label
                        className={styles.label}
                        htmlFor={name}
                    >
                        {label}
                        {required && <span style={{ color: 'inherit', marginLeft: '4px' }}>*</span>}
                    </label>
                )}

                {/* Input Container */}
                <div className={styles.inputContainer}>
                    {/* Left Icon */}
                    {leftIcon && (
                        <div className={`${styles.icon} ${styles.leftIcon}`}>
                            {leftIcon}
                        </div>
                    )}

                    {/* Input */}
                    <input
                        ref={inputRef || this.inputRef}
                        name={name}
                        type={type}
                        value={internalValue}
                        placeholder={placeholder}
                        disabled={disabled}
                        required={required}
                        readOnly={readOnly}
                        autoFocus={autoFocus}
                        maxLength={maxLength}
                        minLength={minLength}
                        pattern={pattern}
                        className={styles.input}
                        onChange={onContainerChange}
                        onFocus={onContainerFocus}
                        onBlur={onContainerBlur}
                        onMouseEnter={onContainerMouseEnter}
                        onMouseLeave={onContainerMouseLeave}
                        data-testid={testId}
                    />

                    {/* Right Icon */}
                    {rightIcon && (
                        <div className={`${styles.icon} ${styles.rightIcon}`}>
                            {rightIcon}
                        </div>
                    )}
                </div>

                {/* Helper Text */}
                {helperText && !hasError && (
                    <div className={styles.helperText}>
                        {helperText}
                    </div>
                )}

                {/* Error Text */}
                {hasError && displayError && (
                    <div className={styles.errorText}>
                        {displayError}
                    </div>
                )}
            </div>
        );
    }
}

export default EnterpriseInput;
