/**
 * Input Box Styled Component - Pure UI Component
 * 
 * Pure input box styled component that renders UI without internal state management.
 * All business logic is handled by InputBoxStyledContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createInputBoxWrapperStyles } from './styles';

/**
 * Input Box Styled component props interface
 */
export interface IInputBoxStyledProps {
  /** Child elements */
  children: ReactNode;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Box variant */
  variant?: 'default' | 'outlined' | 'elevated';
  /** Box size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Disabled state */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
}

/**
 * Input Box Styled Pure Component
 * 
 * Renders a styled container for form inputs without internal state management.
 * All business logic is handled by the container component.
 */
export class InputBoxStyled extends PureComponent<IInputBoxStyledProps> {
  static displayName = 'InputBoxStyled';

  static defaultProps: Partial<IInputBoxStyledProps> = {
    variant: 'default',
    size: 'md',
    disabled: false,
    testId: 'input-box-styled'
  };

  /**
   * Handle click event
   */
  private handleClick = (): void => {
    const { onClick, disabled } = this.props;
    if (!disabled && onClick) {
      onClick();
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      children,
      theme,
      className,
      testId = 'input-box-styled',
      variant = 'default',
      size = 'md',
      disabled = false,
      onClick
    } = this.props;

    if (!theme) {
      throw new Error('InputBoxStyled component requires a theme prop');
    }

    const styles = createInputBoxWrapperStyles(theme);

    return (
      <div
        className={cx(styles, className)}
        data-testid={testId}
        onClick={onClick ? this.handleClick : undefined}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick && !disabled ? 0 : undefined}
      >
        {children}
      </div>
    );
  }
}
