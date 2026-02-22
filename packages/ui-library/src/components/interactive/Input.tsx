/**
 * Input Component
 * 
 * A comprehensive input component with validation states,
 * sizing options, and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import { IInputProps, IInputState, InputSize, InputVariant } from './Input/interfaces/IInput';
import { createInputStyles } from './Input/styles/Input.styles';

/**
 * Input Component
 * 
 * Enterprise-grade input component with theme integration,
 * accessibility features, and performance optimization.
 */
export class Input extends BaseClassComponent<IInputProps, IInputState> {
    static defaultProps: Partial<IInputProps> = {
        type: 'text',
        size: 'md',
        variant: 'default',
        required: false,
        readOnly: false,
        disabled: false,
        error: false,
        autoFocus: false,
        loading: false
    };

    protected override getInitialState(): Partial<IInputState> {
        return {};
    }

    /**
     * Render main component
     */
    protected override renderContent(): ReactNode {
        const {
            type = 'text',
            value,
            defaultValue,
            placeholder,
            name,
            id,
            required = false,
            readOnly = false,
            maxLength,
            minLength,
            pattern,
            autoComplete,
            autoFocus = false,
            disabled = false,
            error = false,
            helperText,
            label,
            startAdornment,
            endAdornment,
            size = 'md',
            variant = 'default',
            loading = false,
            onClick,
            onFocus,
            onBlur,
            onChange,
            onMouseEnter,
            onMouseLeave,
            theme,
            className,
            testId,
            inputProps
        } = this.props;

        if (!theme) {
            throw new Error('Input component requires a theme prop');
        }

        return (
            <div
                className={[
                    createInputStyles(theme, size, { error, disabled }),
                    className || ''
                ].join(' ')}
                data-testid={testId || 'input'}
            >
                {label && (
                    <label
                        htmlFor={id}
                        className="input-label"
                    >
                        {label}
                        {required && ' *'}
                    </label>
                )}

                <div className="input-wrapper">
                    {startAdornment && (
                        <span className="input-adornment input-adornment-start">
                            {startAdornment}
                        </span>
                    )}

                    <input
                        {...inputProps}
                        type={type}
                        value={value}
                        defaultValue={defaultValue}
                        placeholder={placeholder}
                        name={name}
                        id={id}
                        required={required}
                        readOnly={readOnly}
                        maxLength={maxLength}
                        minLength={minLength}
                        pattern={pattern}
                        autoComplete={autoComplete}
                        autoFocus={autoFocus}
                        disabled={disabled}
                        onClick={onClick}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        onChange={onChange}
                        onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}
                    />

                    {endAdornment && (
                        <span className="input-adornment input-adornment-end">
                            {endAdornment}
                        </span>
                    )}

                    {loading && (
                        <span className="input-loading">
                            ⟳
                        </span>
                    )}
                </div>

                {helperText && (
                    <div className="input-helper-text">
                        {helperText}
                    </div>
                )}
            </div>
        );
    }
}

export default Input;
error20: 'rgba(220, 53, 69, 0.1)'
            },
brand: {
    '500': '#007bff'
}
        },
spacing: {
    xs: '0.25rem',
        sm: '0.5rem',
            md: '1rem',
                lg: '1.5rem',
                    xl: '2rem'
},
typography: {
    fontFamily: {
        primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    fontSize: {
        xs: '0.75rem',
            sm: '0.875rem',
                base: '1rem',
                    md: '1rem',
                        lg: '1.125rem',
                            xl: '1.25rem'
    },
    fontWeight: {
        medium: '500',
            regular: '400'
    }
},
radius: {
    sm: '0.25rem',
        md: '0.375rem',
            lg: '0.5rem'
},
border: {
    sm: '1px'
},
animation: {
    duration: {
        normal: '0.3s',
            fast: '0.2s'
    },
    easing: {
        ease: 'ease'
    }
},
breakpoints: {
    md: '768px'
}
    } as ThemeTokens);

    /**
     * Render main component
     */
    protected override renderContent(): ReactNode {
    const {
        type = 'text',
        value,
        defaultValue,
        placeholder,
        name,
        id,
        required = false,
        readOnly = false,
        maxLength,
        minLength,
        pattern,
        autoComplete,
        autoFocus = false,
        disabled = false,
        error = false,
        helperText,
        label,
        startAdornment,
        endAdornment,
        size = 'md',
        variant = 'default',
        loading = false,
        onClick,
        onFocus,
        onBlur,
        onChange,
        onMouseEnter,
        onMouseLeave,
        className,
        testId,
        inputProps
    } = this.props;

    const theme = this.props.theme;

    return (
        <div
            className={className}
            data-testid={testId || 'input'}
        >
            {label && (
                <label
                    htmlFor={id}
                    className={css`
              display: block;
              margin-bottom: ${theme.spacing.xs};
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.primary};
              font-weight: ${theme.typography.fontWeight.medium};
            `}
                >
                    {label}
                    {required && ' *'}
                </label>
            )}

            <div className={css`display: flex; align-items: center;`}>
                {startAdornment && (
                    <span className={css`margin-right: ${theme.spacing.sm};`}>
                        {startAdornment}
                    </span>
                )}

                <input
                    {...inputProps}
                    type={type}
                    value={value}
                    defaultValue={defaultValue}
                    placeholder={placeholder}
                    name={name}
                    id={id}
                    required={required}
                    readOnly={readOnly}
                    maxLength={maxLength}
                    minLength={minLength}
                    pattern={pattern}
                    autoComplete={autoComplete}
                    autoFocus={autoFocus}
                    disabled={disabled}
                    onClick={onClick}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onChange={onChange}
                    onMouseEnter={onMouseEnter}
                    onMouseLeave={onMouseLeave}
                    className={createInputStyles(theme, size, { error, disabled })}
                />

                {endAdornment && (
                    <span className={css`margin-left: ${theme.spacing.sm};`}>
                        {endAdornment}
                    </span>
                )}

                {loading && (
                    <span className={css`
              margin-left: ${theme.spacing.sm};
              animation: spin 1s linear infinite;
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}>
                        ⟳
                    </span>
                )}
            </div>

            {helperText && (
                <div className={css`
            font-size: ${theme.typography.fontSize.xs};
            margin-top: ${theme.spacing.xs};
            color: ${error
                        ? theme.colors.semantic.error
                        : theme.colors.text.secondary
                    };
          `}>
                    {helperText}
                </div>
            )}
        </div>
    );
}
}

export default Input;
