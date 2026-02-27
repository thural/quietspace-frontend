import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ISwitchStyledProps } from './interfaces';
import { createSwitchStyledContainerStyles } from './styles';

// Type guard to check if onChange is a boolean signature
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
      // Handle checked state change
    }
  }

  /**
   * Handle focus event
   */
  private handleFocus = (): void => {
    const { onFocus } = this.props;
    this.setState({ isFocused: true });
    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (): void => {
    const { onBlur } = this.props;
    this.setState({ isFocused: false });
    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Handle change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled } = this.props;
    
    if (!disabled && onChange) {
      if (isBooleanOnChange(onChange)) {
        onChange(event.target.checked);
      } else {
        // Handle function signature
        onChange(event);
      }
    }
  };

  /**
   * Main render method
   */
  public override render(): ReactNode {
    const {
      checked = false,
      disabled = false,
      size = 'md',
      labelPosition = 'right',
      label,
      theme,
      className,
      testId,
      onChange
    } = this.props;

    const { isFocused } = this.state;

    if (!theme) {
      throw new Error('SwitchStyled component requires a theme prop');
    }

    const styles = createSwitchStyledContainerStyles(theme, {
      checked,
      disabled,
      size,
      labelPosition,
      isFocused
    });

    return (
      <div css={styles} className={className} data-testid={testId}>
        {label && labelPosition === 'left' && (
          <label className="switch-label">{label}</label>
        )}

        <label className="switch-input">
          <input
            type="checkbox"
            checked={checked}
            onChange={this.handleChange}
            disabled={disabled}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
          />
          <span className="switch-slider"></span>
        </label>

        {label && labelPosition === 'right' && (
          <label className="switch-label">{label}</label>
        )}
      </div>
    );
  }
}

export default SwitchStyled;
