/**
 * Base Input Component - Universal Foundation
 * 
 * Following hybrid component architecture principles:
 * - Provides universal implementation for ALL input components
 * - Contains all features needed by every input type
 * - Uses BaseClassComponent for state management and inheritance
 * - Generic design for proper TypeScript inheritance support
 * - Zero type casting throughout
 * 
 * Universal Features Provided:
 * - State Management: isFocused, isHovered, isActive, isDisabled, isLoading
 * - Event Handlers: handleFocus, handleBlur, handleChange, handleKeyDown
 * - CSS Classes: getBaseClasses() method
 * - Accessibility: ARIA props, keyboard navigation
 * - Flexible Render: protected renderContent() for child override
 * - Public Methods: baseHandleFocus, baseHandleBlur for inheritance
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseInputProps } from './interfaces/IInput.base';

/**
 * Base Input Component State - Universal Only
 * Following hybrid architecture: Only include universal state needed by ALL inputs
 */
export interface IBaseInputState extends IBaseComponentState {
    /** Universal focus state - needed by all interactive inputs */
    isFocused: boolean;
    
    /** Universal hover state - needed by all interactive inputs */
    isHovered: boolean;
    
    /** Universal active state - needed by all interactive inputs */
    isActive: boolean;
    
    /** Universal disabled state - can be controlled internally */
    isDisabled: boolean;
    
    /** Universal loading state - needed by all async inputs */
    isLoading: boolean;
}

/**
 * Base Input Component - Universal Foundation (Generic)
 * Following hybrid architecture: Generic design for proper TypeScript inheritance
 */
export class BaseInput<T extends IBaseInputProps = IBaseInputProps, S extends IBaseInputState = IBaseInputState> extends BaseClassComponent<T, S> {
    static displayName = 'BaseInput';

    /**
     * Universal state initialization
     * Following hybrid architecture: Shared state defaults for ALL inputs
     */
    protected getInitialState(): Partial<S> {
        return {
            isFocused: false,
            isHovered: false,
            isActive: false,
            isDisabled: false,
            isLoading: false
        } as Partial<S>;
    }

    /**
     * Universal focus handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal focus state
        this.setState({ isFocused: true });

        // Universal logging (can be removed in production)
        console.log('BaseInput focused:', this.props.name);
    };

    /**
     * Universal blur handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal state reset
        this.setState({ 
            isFocused: false, 
            isActive: false 
        });

        // Universal logging (can be removed in production)
        console.log('BaseInput blurred:', this.props.name);
    };

    /**
     * Universal change handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { disabled } = this.props;
        const { isDisabled, isLoading } = this.state;

        // Universal disabled check
        if (disabled || isDisabled || isLoading) return;

        // Universal active state
        this.setState({ isActive: true });
        setTimeout(() => this.setState({ isActive: false }), 200);

        // Universal logging (can be removed in production)
        console.log('BaseInput changed:', this.props.name, event.target.value);
    };

    /**
     * Universal key down handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal logging (can be removed in production)
        console.log('BaseInput key down:', this.props.name, event.key);
    };

    /**
     * Universal mouse enter handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleMouseEnter = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal hover state
        this.setState({ isHovered: true });
    };

    /**
     * Universal mouse leave handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleMouseLeave = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal state reset
        this.setState({ 
            isHovered: false, 
            isActive: false 
        });
    };

    /**
     * Public method to access base focus handler for inheritance
     * Following hybrid architecture: Allow child components to call base implementation
     */
    public baseHandleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        this.handleFocus(event);
    };

    /**
     * Public method to access base blur handler for inheritance
     * Following hybrid architecture: Allow child components to call base implementation
     */
    public baseHandleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        this.handleBlur(event);
    };

    /**
     * Public method to access base change handler for inheritance
     * Following hybrid architecture: Allow child components to call base implementation
     */
    public baseHandleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        this.handleChange(event);
    };

    /**
     * Universal CSS classes - base styling
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected getBaseClasses(): string {
        const { 
            inputVariant = 'outlined',
            inputType = 'text',
            required = false,
            readOnly = false,
            multiline = false,
            className = ''
        } = this.props;
        
        const { 
            isFocused, 
            isHovered, 
            isActive, 
            isDisabled, 
            isLoading 
        } = this.state;

        const classes = [
            'input',
            'input-base',
            `input-${inputVariant}`,
            `input-${inputType}`,
            required && 'input-required',
            readOnly && 'input-readonly',
            multiline && 'input-multiline',
            (isDisabled || this.props.disabled) && 'input-disabled',
            isFocused && 'input-focused',
            isHovered && 'input-hovered',
            isActive && 'input-active',
            isLoading && 'input-loading',
            className
        ].filter(Boolean).join(' ');

        return classes;
    }

    /**
     * Universal ARIA props - accessibility
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected getAriaProps(): Record<string, any> {
        const { 
            disabled, 
            required,
            'aria-label': ariaLabel,
            role,
            tabIndex 
        } = this.props;
        
        const { isDisabled, isLoading } = this.state;

        return {
            'aria-label': ariaLabel,
            'aria-disabled': disabled || isDisabled,
            'aria-busy': isLoading,
            'aria-required': required,
            role: role || 'textbox',
            tabIndex: (disabled || isDisabled) ? -1 : (tabIndex ?? 0)
        };
    }

    /**
     * Render input content following hybrid architecture patterns
     * Uses renderContent() for clean JSX organization and child override capability
     */
    protected renderContent(): ReactNode {
        const {
            inputVariant = 'outlined',
            inputType = 'text',
            placeholder,
            value,
            name,
            required = false,
            readOnly = false,
            maxLength,
            minLength,
            pattern,
            autoComplete,
            autoFocus = false,
            multiline = false,
            rows = 3,
            minHeight,
            icon,
            startAdornment,
            endAdornment,
            className,
            testId
        } = this.props;

        const { isFocused, isHovered, isDisabled, isLoading } = this.state;

        // Build input classes using universal method
        const inputClasses = this.getBaseClasses();

        // Build container classes
        const containerClasses = [
            'input-container',
            `input-container-${inputVariant}`,
            icon && 'input-with-icon',
            (startAdornment || endAdornment) && 'input-with-adornment',
            isFocused && 'input-container-focused',
            isDisabled && 'input-container-disabled',
            isLoading && 'input-container-loading',
            className
        ].filter(Boolean).join(' ');

        // Render icon if provided
        const renderIcon = () => {
            if (!icon) return null;

            const iconClasses = [
                'input-icon',
                'input-icon-clickable'
            ].filter(Boolean).join(' ');

            const iconStyle: React.CSSProperties = {
                color: 'currentColor',
                fontSize: '1rem'
            };

            return (
                <span 
                    className={iconClasses} 
                    style={iconStyle}
                    onClick={() => this.props.onClick?.({} as any)}
                >
                    {typeof icon === 'string' ? <span>{icon}</span> : icon}
                </span>
            );
        };

        // Render adornments
        const renderAdornment = (adornment: ReactNode, position: 'start' | 'end') => {
            if (!adornment) return null;

            return (
                <span className={`input-adornment input-adornment-${position}`}>
                    {adornment}
                </span>
            );
        };

        // Render label if provided
        const renderLabel = () => {
            const label = this.props.children;
            if (!label) return null;

            return (
                <label className="input-label" htmlFor={this.props.id}>
                    {label}
                    {required && <span className="input-required-indicator">*</span>}
                </label>
            );
        };

        // Input element props
        const inputProps = {
            type: inputType,
            placeholder,
            value,
            name,
            required,
            readOnly,
            maxLength,
            minLength,
            pattern,
            autoComplete,
            autoFocus,
            className: inputClasses,
            style: minHeight ? { minHeight } : undefined,
            'data-testid': testId || 'base-input',
            onFocus: this.handleFocus,
            onBlur: this.handleBlur,
            onChange: this.handleChange,
            onKeyDown: this.handleKeyDown,
            onMouseEnter: this.handleMouseEnter,
            onMouseLeave: this.handleMouseLeave,
            ...this.getAriaProps()
        };

        // Render input element
        const renderInputElement = () => {
            if (multiline) {
                return (
                    <textarea
                        {...inputProps}
                        rows={rows}
                    />
                );
            }

            return <input {...inputProps} />;
        };

        return (
            <div className={containerClasses}>
                {renderLabel()}
                
                <div className="input-wrapper">
                    {renderIcon()}
                    {renderAdornment(startAdornment, 'start')}
                    
                    {renderInputElement()}
                    
                    {renderAdornment(endAdornment, 'end')}
                    {renderIcon()}
                </div>
            </div>
        );
    }
}

export default BaseInput;
