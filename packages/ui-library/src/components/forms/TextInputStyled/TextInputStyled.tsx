/**
 * TextInput Styled Component - Pure UI Component
 * 
 * Pure text input styled component that renders UI without internal state management.
 * All business logic is handled by TextInputStyledContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createTextInputStyles } from './styles';

/**
 * TextInput Styled component props interface
 */
export interface ITextInputStyledProps {
  /** Current input value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Maximum character count */
  maxLength?: number;
  /** Minimum character count */
  minLength?: number;
  /** Hidden state */
  hidden?: boolean;
  /** Styled state */
  isStyled?: boolean;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * TextInput Styled Pure Component
 * 
 * Renders a styled text input without internal state management.
 * All business logic is handled by the container component.
 */
export class TextInputStyled extends PureComponent<ITextInputStyledProps> {
  static displayName = 'TextInputStyled';

  /**
   * Handle input change event
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    if (onChange) {
      onChange(event.target.value);
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      value = '',
      placeholder = '',
      disabled = false,
      maxLength = 999,
      minLength = 0,
      hidden = false,
      isStyled = true,
      theme,
      className,
      testId
    } = this.props;

    if (!theme) {
      throw new Error('TextInputStyled component requires a theme prop');
    }

    const styles = createTextInputStyles(theme);

    return (
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        minLength={minLength}
        className={cx(styles, className)}
        data-testid={testId}
        onChange={this.handleChange}
      />
    );
  }
}
