/**
 * Unified Switch Component
 * 
 * Consolidates features from Switch and SwitchStyled implementations
 * to provide enterprise-grade toggle functionality with comprehensive features.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode, ChangeEvent } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ISwitchUnifiedProps } from './interfaces';
import { createSwitchContainerStyles } from './styles/SwitchUnified.styles';

// Type guard to check if onChange is the boolean signature
function isBooleanOnChange(fn: any): fn is (checked: boolean) => void {
  return typeof fn === 'function' && fn.length === 1;
}

/**
 * Switch Component State
 */
interface ISwitchUnifiedState extends IBaseComponentState {
  isFocused?: boolean;
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

/**
 * Unified Switch Component
 * 
 * An enterprise switch component with theme integration, accessibility,
 * and comprehensive event handling. Combines features from both
 * Switch and SwitchStyled implementations.
 * 
 * Features:
 * - Basic toggle functionality
 * - Advanced event handling with type guards
 * - Public API methods (turnOn, turnOff, toggle, isOn)
 * - Focus state management
 * - Enhanced accessibility (ARIA attributes)
 * - Value-based switching support
 * - Form integration (name, required, autoFocus)
 */
export class SwitchUnified extends BaseClassComponent<ISwitchUnifiedProps, ISwitchUnifiedState> {
  static displayName = 'SwitchUnified';

  static defaultProps: Partial<ISwitchUnifiedProps> = {
    checked: false,
    disabled: false,
    size: 'md',
    labelPosition: 'right',
    required: false,
    autoFocus: false
  };

  /**
   * Get initial state for component
   */
  protected override getInitialState(): Partial<ISwitchUnifiedState> {
    return {
      isFocused: false
    };
  }

  /**
   * Handle switch change event with comprehensive event handling
   */
  private handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const {
      disabled,
      onChange,
      onValueChange,
      value,
      onClick
    } = this.props;
    const isChecked = e.target.checked;

    if (!disabled) {
      // Call onClick if provided - create a proper synthetic event
      if (onClick) {
        const syntheticEvent = {
          type: 'click',
          target: e.target,
          currentTarget: e.currentTarget,
          preventDefault: () => { },
          stopPropagation: () => { },
          altKey: false,
          button: 0,
          buttons: 0,
          clientX: 0,
          clientY: 0,
          ctrlKey: false,
          metaKey: false,
          shiftKey: false,
          relatedTarget: null,
          screenX: 0,
          screenY: 0,
          nativeEvent: e.nativeEvent
        } as unknown as React.MouseEvent;
        onClick(syntheticEvent);
      }

      // Call the enhanced onValueChange prop for Switch compatibility
      if (onValueChange && value !== undefined) {
        onValueChange(value, isChecked);
      }

      // Handle both onChange signatures using type guard
      if (onChange) {
        if (isBooleanOnChange(onChange)) {
          // Boolean signature: (checked: boolean) => void
          onChange(isChecked);
        } else {
          // Event handler signature: (event: ChangeEvent) => void
          onChange(e);
        }
      }
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (): void => {
    this.safeSetState({ isFocused: true });
    if (this.props.onFocus) {
      this.props.onFocus();
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (): void => {
    this.safeSetState({ isFocused: false });
    if (this.props.onBlur) {
      this.props.onBlur();
    }
  };

  /**
   * Public method to turn on the switch
   */
  public turnOn(): void {
    const { onChange, disabled } = this.props;
    if (!disabled && onChange) {
      if (isBooleanOnChange(onChange)) {
        onChange(true);
      }
    }
  }

  /**
   * Public method to turn off the switch
   */
  public turnOff(): void {
    const { onChange, disabled } = this.props;
    if (!disabled && onChange) {
      if (isBooleanOnChange(onChange)) {
        onChange(false);
      }
    }
  }

  /**
   * Public method to toggle the switch
   */
  public toggle(): void {
    const { checked, onChange, disabled } = this.props;
    if (!disabled && onChange) {
      if (isBooleanOnChange(onChange)) {
        onChange(!checked);
      }
    }
  }

  /**
   * Public method to get current checked state
   */
  public isOn(): boolean {
    return this.props.checked || false;
  }

  /**
   * Main render method
   */
  protected override renderContent(): ReactNode {
    const {
      checked = false,
      onChange,
      label,
      labelPosition = 'right',
      disabled = false,
      size = 'md',
      theme,
      className = '',
      testId,

      // Enhanced props from SwitchStyled
      value,
      name,
      required,
      autoFocus,
      ariaLabel,
      ariaDescribedBy,
      onValueChange,
      onClick,
      onFocus,
      onBlur,

      ...props
    } = this.props;

    const containerStyles = createSwitchContainerStyles(theme, size, disabled, (this.state as ISwitchUnifiedState).isFocused);

    return (
      <div
        className={cx(containerStyles, className)}
        data-testid={testId || 'switch-unified'}
        {...props}
      >
        {label && labelPosition === 'left' && (
          <label className="switch-label">
            {label}
            {required && <span className="required-indicator" aria-label="required">*</span>}
          </label>
        )}

        <label className="switch-input">
          <input
            type="checkbox"
            checked={checked}
            onChange={this.handleChange}
            disabled={disabled}
            value={value}
            name={name}
            required={required}
            autoFocus={autoFocus}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy}
            aria-checked={checked}
          />
          <span className="switch-slider" />
        </label>

        {label && labelPosition === 'right' && (
          <label className="switch-label">
            {label}
            {required && <span className="required-indicator" aria-label="required">*</span>}
          </label>
        )}
      </div>
    );
  }
}

export default SwitchUnified;
