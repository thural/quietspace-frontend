
import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ISwitchStyledProps } from './interfaces';
import { createSwitchStyledContainerStyles } from './styles';

// Type guard to check if onChange is the boolean signature
function isBooleanOnChange(fn: any): fn is (checked: boolean) => void {
  return typeof fn === 'function' && fn.length === 1;
}

interface ISwitchStyledState {
  isFocused: boolean;
}

/**
 * SwitchStyled Component
 * 
 * An enterprise switch component with theme integration and accessibility.
 * Provides multiple sizes, label positions, and comprehensive event handling.
 */
class SwitchStyled extends PureComponent<ISwitchStyledProps, ISwitchStyledState> {
  static defaultProps: Partial<ISwitchStyledProps> = {
    checked: false,
    disabled: false,
    size: 'md',
    labelPosition: 'right'
  };

  constructor(props: ISwitchStyledProps) {
    super(props);
    this.state = {
      isFocused: false
    };
  }

  /**
   * Component lifecycle: Mount
   */
  public componentDidMount(): void {
    this.setState({ isFocused: true });
  }

  /**
   * Component lifecycle: Update
   */
  public componentDidUpdate(prevProps: ISwitchStyledProps): void {
    const { checked } = this.props;
    if (prevProps.checked !== checked) {
      this.setState({ isFocused: true });
    }
  }

  /**
   * Component lifecycle: Unmount
   */
  public componentWillUnmount(): void {
    this.setState({ isFocused: false });
  }

  /**
   * Handles change events
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, onChange, onValueChange, value } = this.props;
    const isChecked = event.target.checked;

    if (!disabled) {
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
          onChange(event);
        }
      }
    }
  };

  /**
   * Handles focus events
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handles blur events
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Public method to turn on the switch
   */
  public turnOn(): void {
    const { onChange, disabled } = this.props;
    if (!disabled && onChange) {
      if (isBooleanOnChange(onChange)) {
        onChange(true);
      } else {
        // Create a synthetic event for the event handler signature
        const syntheticEvent = {
          target: { checked: true }
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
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
      } else {
        // Create a synthetic event for the event handler signature
        const syntheticEvent = {
          target: { checked: false }
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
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
      } else {
        // Create a synthetic event for the event handler signature
        const syntheticEvent = {
          target: { checked: !checked }
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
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
   * Renders the switch component
   */
  public render(): ReactNode {
    const {
      checked = false,
      disabled = false,
      size = 'md',
      label,
      labelPosition = 'right',
      className,
      testId,
      theme,
      value,
      name,
      required,
      autoFocus,
      ariaLabel,
      ariaDescribedBy,
      onChange,
      onValueChange
    } = this.props;

    const { isFocused } = this.state;

    // Size configuration
    const switchSize = {
      sm: { width: 32, height: 16 },
      md: { width: 48, height: 24 },
      lg: { width: 64, height: 32 }
    };

    const currentSize = switchSize[size] || switchSize.md;

    return (
      <div
        className={cx(
          createSwitchStyledContainerStyles(theme, size, disabled),
          className
        )}
        data-testid={testId || 'switch-styled'}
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
            disabled={disabled}
            value={value}
            name={name}
            required={required}
            autoFocus={autoFocus}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy}
            aria-checked={checked}
            onChange={this.handleInputChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
          />
        </label>

        <span
          className="switch-slider"
          style={{
            width: currentSize.width,
            height: currentSize.height
          }}
        />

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

export default SwitchStyled;
