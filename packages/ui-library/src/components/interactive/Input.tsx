/**
 * Input Component
 * 
 * A comprehensive input component with validation states,
 * sizing options, and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { ComponentSize } from '../../utils/types';
import type { IInputProps, IInputState } from './interfaces/IInput';
import { createInputStyles } from './styles/Input.styles';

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
                    createInputStyles(theme, { variant, size, error, disabled }),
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
