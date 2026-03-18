/**
 * Switch RSD Component
 *
 * React Strict DOM implementation of Switch component with toggle functionality.
 * Provides accessible toggle switch with smooth animations and theme integration.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React, { ChangeEvent } from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ISwitchProps } from './interfaces/Switch';
import { switchStyles } from './Switch.rsd.styles';

/**
 * Switch RSD Component State
 */
interface ISwitchRsdState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

/**
 * Switch RSD Component Props
 */
interface ISwitchRsdProps extends ISwitchProps {
  // Inherits all props from ISwitchProps
}

/**
 * Switch RSD Component
 * 
 * Multiplatform toggle switch using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Switch extends BaseClassComponent<ISwitchRsdProps, ISwitchRsdState> {
  static displayName = 'Switch';

  private inputRef = React.createRef<HTMLInputElement>();

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISwitchRsdState> {
    return {};
  }

  /**
   * Handle switch change event
   */
  private handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled } = this.props;

    if (!disabled && onChange) {
      onChange(e.target.checked);
    }
  };

  /**
   * Handle key press for accessibility
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { disabled, checked = false, onChange } = this.props;

    if (disabled || !onChange) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onChange(!checked);
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { size = 'md' } = this.props;

    const baseStyles = switchStyles.switchContainer;

    return baseStyles;
  };

  /**
   * Get label styles
   */
  private getLabelStyles = () => {
    const { size = 'md' } = this.props;

    const baseStyles = switchStyles.switchLabel;
    const sizeStyles = size === 'sm' ? switchStyles.switchLabelSm : 
                     size === 'lg' ? switchStyles.switchLabelLg : {};

    return {
      ...baseStyles,
      ...sizeStyles,
    };
  };

  /**
   * Get input wrapper styles
   */
  private getInputStyles = () => {
    const { size = 'md' } = this.props;

    const baseStyles = switchStyles.switchInput;
    const sizeStyles = size === 'sm' ? switchStyles.switchInputSm : 
                     size === 'lg' ? switchStyles.switchInputLg : {};

    return {
      ...baseStyles,
      ...sizeStyles,
    };
  };

  /**
   * Get slider styles
   */
  private getSliderStyles = () => {
    const { checked = false, disabled = false, size = 'md' } = this.props;

    const baseStyles = switchStyles.switchSlider;
    const sizeStyles = size === 'sm' ? switchStyles.switchSliderSm : 
                     size === 'lg' ? switchStyles.switchSliderLg : {};
    const stateStyles = {
      ...(checked && switchStyles.switchSliderChecked),
      ...(disabled && switchStyles.switchSliderDisabled),
    };

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get slider thumb styles
   */
  private getSliderThumbStyles = () => {
    const { checked = false, size = 'md' } = this.props;

    const baseStyles = switchStyles.switchSliderBefore;
    const sizeStyles = size === 'sm' ? switchStyles.switchSliderBeforeSm : 
                     size === 'lg' ? switchStyles.switchSliderBeforeLg : {};
    const stateStyles = checked ? switchStyles.switchSliderBeforeChecked : {};

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Render switch label
   */
  private renderLabel = (): React.ReactNode => {
    const { label, labelPosition = 'right' } = this.props;

    if (!label) return null;

    const labelStyles = this.getLabelStyles();

    return (
      <span style={labelStyles}>
        {label}
      </span>
    );
  };

  /**
   * Render switch input
   */
  private renderSwitchInput = (): React.ReactNode => {
    const { checked = false, disabled = false } = this.props;

    const inputStyles = this.getInputStyles();
    const sliderStyles = this.getSliderStyles();
    const thumbStyles = this.getSliderThumbStyles();

    return (
      <label style={inputStyles}>
        <input
          ref={this.inputRef}
          type="checkbox"
          checked={checked}
          onChange={this.handleChange}
          onKeyDown={this.handleKeyDown}
          disabled={disabled}
          style={switchStyles.switchCheckbox}
          aria-checked={checked}
          aria-disabled={disabled}
          role="switch"
          tabIndex={disabled ? -1 : 0}
        />
        <span style={sliderStyles}>
          <span style={thumbStyles} />
        </span>
      </label>
    );
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISwitchRsdState> {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    console.error('Switch component error:', error, errorInfo);
    this.setState({
      hasError: true,
      error,
      errorInfo,
    });
  }

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { label } = this.props;

    return (
      <div style={{
        padding: '8px',
        border: '1px solid #dc3545',
        borderRadius: '4px',
        backgroundColor: '#f8d7da',
        color: '#721c24',
        fontSize: '12px',
      }}>
        Switch Error: {label || 'Unknown'}
      </div>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError } = this.state;
    const { label, labelPosition = 'right', className, testId, style } = this.props;

    if (hasError) {
      return this.renderErrorFallback();
    }

    const containerStyles = this.getContainerStyles();

    return (
      <div 
        style={{ ...containerStyles, ...style }}
        className={className}
        data-testid={testId}
      >
        {label && labelPosition === 'left' && this.renderLabel()}
        {this.renderSwitchInput()}
        {label && labelPosition === 'right' && this.renderLabel()}
      </div>
    );
  }
}

export default Switch;
