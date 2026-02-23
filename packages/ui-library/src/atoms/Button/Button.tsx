/**
 * Button Component - Clean Architecture
 * 
 * Follows 2025-2026 best practices for clean, decoupled component design.
 * Uses className composition with cx for optimal performance and maintainability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { cx } from '@emotion/css';
import { useThemeTokens } from '../../hooks';
import { button } from './Button.styles';
import type { ComponentVariant, ComponentSize } from '../../utils/types';

/**
 * Button component props
 */
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  /** Button variant */
  variant?: ComponentVariant;
  /** Button size */
  size?: ComponentSize;
  /** Full width button */
  fullWidth?: boolean;
  /** Rounded button */
  rounded?: boolean;
  /** Outlined button */
  outlined?: boolean;
  /** Gradient button */
  gradient?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Additional CSS class name */
  className?: string;
  /** Button content */
  children: React.ReactNode;
}

/**
 * Button Component
 * 
 * A comprehensive button component with multiple variants, sizes,
 * and states for consistent user interactions.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      loading = false,
      className,
      children,
      disabled,
      type = 'button',
      ...buttonProps
    },
    ref
  ) => {
    const theme = useThemeTokens();

    const buttonClassName = button({
      variant,
      size,
      fullWidth,
      rounded,
      outlined,
      gradient,
      loading,
      theme,
    });

    return (
      <button
        ref={ref}
        className={cx(buttonClassName, className)}
        type={type}
        disabled={disabled || loading}
        {...buttonProps}
      >
        {loading ? (
          <span style={{ opacity: 0 }}>
            {children}
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
