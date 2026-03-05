/**
 * Base Input Component
 * 
 * Revolutionary atomic component with single responsibility for input display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseInputProps } from './interfaces/IInput.base';

/**
 * Base Input Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseInput extends PureComponentBase<IBaseInputProps> {
  static displayName = 'BaseInput';

  /**
   * Render input content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      inputVariant = 'outlined',
      inputType = 'text',
      placeholder,
      value,
      defaultValue,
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
      inputLabel,
      icon,
      iconPosition = 'left',
      iconSize,
      iconColor,
      showIcon = false,
      iconSpacing,
      onIconClick,
      startAdornment,
      endAdornment,
      className,
      testId
    } = this.props;

    // Build input classes based on props
    const inputClasses = [
      'input',
      `input-${inputVariant}`,
      required && 'input-required',
      readOnly && 'input-readonly',
      multiline && 'input-multiline',
      className
    ].filter(Boolean).join(' ');

    // Build container classes
    const containerClasses = [
      'input-container',
      `input-container-${inputVariant}`,
      showIcon && `input-with-icon-${iconPosition}`,
      (startAdornment || endAdornment) && 'input-with-adornment',
      className
    ].filter(Boolean).join(' ');

    // Render icon if provided
    const renderIcon = () => {
      if (!showIcon || !icon) return null;

      const iconClasses = [
        'input-icon',
        `input-icon-${iconPosition}`,
        onIconClick && 'input-icon-clickable'
      ].filter(Boolean).join(' ');

      const iconStyle: React.CSSProperties = {
        color: iconColor,
        fontSize: iconSize ? `var(--font-size-${iconSize})` : undefined
      };

      return (
        <span 
          className={iconClasses} 
          style={iconStyle}
          onClick={onIconClick}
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
      if (!inputLabel) return null;

      return (
        <label className="input-label" htmlFor={this.props.id}>
          {inputLabel}
          {required && <span className="input-required-indicator">*</span>}
        </label>
      );
    };

    // Input element props
    const inputProps = {
      type: inputType,
      placeholder,
      value,
      defaultValue,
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
          {iconPosition === 'left' && renderIcon()}
          {renderAdornment(startAdornment, 'start')}
          
          {renderInputElement()}
          
          {renderAdornment(endAdornment, 'end')}
          {iconPosition === 'right' && renderIcon()}
        </div>
      </div>
    );
  }
}

export default BaseInput;
