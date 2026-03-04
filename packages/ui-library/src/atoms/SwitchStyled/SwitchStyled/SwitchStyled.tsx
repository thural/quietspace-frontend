/**
 * Switch Styled Component - Pure UI Component
 * 
 * Pure switch styled component that renders UI without internal state management.
 * All business logic is handled by SwitchStyledContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createSwitchStyledContainerStyles } from './styles';

/**
 * Switch Styled component props interface
 */
export interface ISwitchStyledProps {
  /** Whether the switch is checked */
  checked?: boolean;
  /** Change handler */
  onChange?: (checked: boolean) => void;
  /** Switch label */
  label?: string;
  /** Label position */
  labelPosition?: 'left' | 'right';
  /** Disabled state */
  disabled?: boolean;
  /** Switch size */
  size?: 'sm' | 'md' | 'lg';
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Focus handler */
  onFocus?: () => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Is focused state */
  isFocused?: boolean;
}

/**
 * Switch Styled Pure Component
 * 
 * Renders a styled switch without internal state management.
 * All business logic is handled by the container component.
 */
export class SwitchStyled extends PureComponent<ISwitchStyledProps> {
  static displayName = 'SwitchStyled';

  /**
   * Handle change event
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled } = this.props;
    if (!disabled && onChange) {
      onChange(event.target.checked);
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      checked = false,
      disabled = false,
      size = 'md',
      labelPosition = 'right',
      label,
      theme,
      className,
      testId,
      isFocused = false,
      onFocus,
      onBlur
    } = this.props;

    if (!theme) {
      throw new Error('SwitchStyled component requires a theme prop');
    }

    const styles = createSwitchStyledContainerStyles(theme, size, disabled);

    return (
      <div className={cx(styles, className)} data-testid={testId}>
        {label && labelPosition === 'left' && (
          <label className="switch-label">{label}</label>
        )}

        <label className="switch-input">
          <input
            type="checkbox"
            checked={checked}
            onChange={this.handleChange}
            disabled={disabled}
            onFocus={onFocus}
            onBlur={onBlur}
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
