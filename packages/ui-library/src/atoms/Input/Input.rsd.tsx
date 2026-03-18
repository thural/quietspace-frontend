/**
 * Input RSD Implementation
 *
 * RSD version of the Input component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Input for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseInputProps } from './interfaces/IInput.base';
import type { IInteractiveInputProps } from './interfaces/IInput.interactive';
import type { IValidatedInputProps } from './interfaces/IInput.validated';
import { createRsdStyles, createRsdDynamicStyles } from './Input.rsd.styles';

/**
 * RSD Input Component Props - Same as unified for compatibility
 * Combines Base + Interactive + Validation features for RSD platform
 */
export interface IInputProps extends
    IBaseInputProps,
    IInteractiveInputProps,
    IValidatedInputProps {
    // Inherits ALL functionality from base interfaces
    // Additional RSD-specific props
    multiline?: boolean;
    rows?: number;
    showCharacterCount?: boolean;
    maxLength?: number;
    minLength?: number;
    pattern?: string;
    autoComplete?: string;
    autoFocus?: boolean;
    placeholder?: string;
    value?: string | number;
    defaultValue?: string | number;
    name?: string;
    id?: string;
    required?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    error?: boolean;
    errorText?: string;
    helperText?: string;
    loading?: boolean;
    labelInput?: React.ReactNode;
    startAdornment?: React.ReactNode;
    endAdornment?: React.ReactNode;
    inputProps?: Record<string, any>;
    onCtrlEnter?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    handleChange?: (value: string) => void;
}

/**
 * RSD Input Component State
 */
export interface IInputState extends IBaseComponentState {
    /** Whether input is currently focused */
    isFocused?: boolean;

    /** Whether input is currently hovered */
    isHovered?: boolean;

    /** Current validation state */
    isValid?: boolean;

    /** Whether to show validation message */
    showValidationMessage?: boolean;

    /** Current validation message */
    validationMessage?: string;

    /** Whether validation is in progress */
    isValidating?: boolean;

    /** Current character count */
    characterCount?: number;

    /** Current input value */
    currentValue?: string | number;
}

/**
 * RSD Input Component
 * 
 * Multiplatform input component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Input extends BaseClassComponent<IInputProps, IInputState> {
    static displayName = 'Input';

    // RSD styles created at module level for static analysis
    private styles = createRsdStyles();
    private dynamicStyles = createRsdDynamicStyles();

    protected getInitialState(): Partial<IInputState> {
        return {
            isFocused: false,
            isHovered: false,
            isValid: true,
            showValidationMessage: false,
            validationMessage: '',
            isValidating: false,
            characterCount: 0,
            currentValue: this.props.defaultValue || this.props.value || '',
        };
    }

    public componentDidMount(): void {
        super.componentDidMount?.();
        this.updateCharacterCount();
        this.validateInput();
    }

    public componentDidUpdate(prevProps: IInputProps, prevState: IInputState): void {
        super.componentDidUpdate?.(prevProps, prevState);

        // Update character count when value changes
        if (this.props.value !== prevProps.value || 
            this.state.currentValue !== prevState.currentValue) {
            this.updateCharacterCount();
        }

        // Validate when props change
        if (this.props.value !== prevProps.value ||
            this.props.required !== prevProps.required ||
            this.props.pattern !== prevProps.pattern ||
            this.props.maxLength !== prevProps.maxLength ||
            this.props.minLength !== prevProps.minLength) {
            this.validateInput();
        }
    }

    /**
     * Update character count based on current value
     */
    private updateCharacterCount(): void {
        const value = this.props.value || this.state.currentValue || '';
        const count = String(value).length;
        
        if (this.state.characterCount !== count) {
            this.setState({ characterCount: count });
        }
    }

    /**
     * Validate input based on props
     */
    private validateInput(): void {
        const { required, pattern, maxLength, minLength, value } = this.props;
        const currentValue = value || this.state.currentValue || '';
        const stringValue = String(currentValue);

        let isValid = true;
        let validationMessage = '';

        // Required validation
        if (required && !stringValue.trim()) {
            isValid = false;
            validationMessage = 'This field is required';
        }

        // Pattern validation
        if (pattern && stringValue) {
            const regex = new RegExp(pattern);
            if (!regex.test(stringValue)) {
                isValid = false;
                validationMessage = 'Invalid format';
            }
        }

        // Length validation
        if (maxLength && stringValue.length > maxLength) {
            isValid = false;
            validationMessage = `Maximum ${maxLength} characters allowed`;
        }

        if (minLength && stringValue.length < minLength) {
            isValid = false;
            validationMessage = `Minimum ${minLength} characters required`;
        }

        this.setState({
            isValid,
            validationMessage,
            showValidationMessage: !isValid && !!validationMessage,
        });
    }

    /**
     * Handle input change
     */
    private handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const value = event.target.value;
        
        // Update state
        this.setState({ currentValue: value });

        // Call prop handler if provided
        if (this.props.onChange) {
            this.props.onChange(event);
        }

        // Call handleChange if provided
        if (this.props.handleChange) {
            this.props.handleChange(value);
        }
    };

    /**
     * Handle focus
     */
    private handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        this.setState({ isFocused: true });

        if (this.props.onFocus) {
            this.props.onFocus(event);
        }
    };

    /**
     * Handle blur
     */
    private handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        this.setState({ isFocused: false });
        this.validateInput();

        if (this.props.onBlur) {
            this.props.onBlur(event);
        }
    };

    /**
     * Handle key down
     */
    private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        // Handle Ctrl+Enter for multiline inputs
        if (this.props.onCtrlEnter && event.ctrlKey && event.key === 'Enter') {
            this.props.onCtrlEnter(event as React.KeyboardEvent<HTMLTextAreaElement>);
        }

        if (this.props.onKeyDown) {
            this.props.onKeyDown(event);
        }
    };

    /**
     * Get input element styles
     */
    private getInputStyles(): any {
        const { variant = 'outlined', size = 'md', disabled, error, multiline } = this.props;
        const { isFocused } = this.state;

        const styles = [
            this.styles.base,
            this.styles[variant],
            this.styles[size],
        ];

        // Apply state-based styles
        if (disabled) {
            styles.push(this.styles.disabled);
        }

        if (error || !this.state.isValid) {
            styles.push(this.styles.error);
        }

        if (isFocused) {
            styles.push(this.styles.focused);
        }

        if (multiline) {
            styles.push(this.styles.multiline);
        }

        if (this.props.loading) {
            styles.push(this.styles.loading);
        }

        return styles;
    }

    /**
     * Render input content
     */
    protected renderContent(): React.ReactNode {
        const {
            labelInput,
            required,
            placeholder,
            disabled,
            readOnly,
            error,
            errorText,
            helperText,
            showCharacterCount,
            maxLength,
            startAdornment,
            endAdornment,
            multiline,
            rows = 3,
            inputProps = {},
            theme,
            className,
            testId,
            id,
            name,
            autoComplete,
            autoFocus,
            minLength,
            pattern,
            value,
            defaultValue,
            // Event handlers are handled separately
            onChange,
            onFocus,
            onBlur,
            onKeyDown,
            onCtrlEnter,
            handleChange,
            // Validation props are handled internally
            ...restProps
        } = this.props;

        const { characterCount, showValidationMessage, validationMessage } = this.state;

        const inputValue = value !== undefined ? value : this.state.currentValue;

        return (
            <div className={className} data-testid={testId}>
                {/* Label */}
                {labelInput && (
                    <label 
                        htmlFor={id}
                        style={[
                            this.styles.label,
                            required && this.styles.required,
                        ]}
                    >
                        {labelInput}
                        {required && ' *'}
                    </label>
                )}

                {/* Input Container */}
                <div style={this.styles.adornmentContainer}>
                    {/* Start Adornment */}
                    {startAdornment && (
                        <span style={this.styles.startAdornment}>
                            {startAdornment}
                        </span>
                    )}

                    {/* Input Element */}
                    {multiline ? (
                        <html.textarea
                            id={id}
                            name={name}
                            placeholder={placeholder}
                            disabled={disabled}
                            readOnly={readOnly}
                            value={inputValue}
                            defaultValue={defaultValue}
                            autoComplete={autoComplete}
                            autoFocus={autoFocus}
                            minLength={minLength}
                            maxLength={maxLength}
                            pattern={pattern}
                            rows={rows}
                            style={this.getInputStyles()}
                            onChange={this.handleChange}
                            onFocus={this.handleFocus}
                            onBlur={this.handleBlur}
                            onKeyDown={this.handleKeyDown}
                            {...inputProps}
                            {...restProps}
                        />
                    ) : (
                        <html.input
                            id={id}
                            name={name}
                            type="text"
                            placeholder={placeholder}
                            disabled={disabled}
                            readOnly={readOnly}
                            value={inputValue}
                            defaultValue={defaultValue}
                            autoComplete={autoComplete}
                            autoFocus={autoFocus}
                            minLength={minLength}
                            maxLength={maxLength}
                            pattern={pattern}
                            style={this.getInputStyles()}
                            onChange={this.handleChange}
                            onFocus={this.handleFocus}
                            onBlur={this.handleBlur}
                            onKeyDown={this.handleKeyDown}
                            {...inputProps}
                            {...restProps}
                        />
                    )}

                    {/* End Adornment */}
                    {endAdornment && (
                        <span style={this.styles.endAdornment}>
                            {endAdornment}
                        </span>
                    )}
                </div>

                {/* Helper Text */}
                {helperText && !error && !showValidationMessage && (
                    <div style={this.styles.helperText}>
                        {helperText}
                    </div>
                )}

                {/* Error Text */}
                {(errorText || showValidationMessage) && (
                    <div style={this.styles.errorText}>
                        {errorText || validationMessage}
                    </div>
                )}

                {/* Character Count */}
                {showCharacterCount && maxLength && (
                    <div style={this.styles.characterCount}>
                        {characterCount}/{maxLength}
                    </div>
                )}
            </div>
        );
    }
}
