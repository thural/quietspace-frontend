/**
 * Button Component Interface
 * 
 * Enterprise-grade interface for button component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Button variant types
 */
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark' | 'ghost' | 'link';

/**
 * Button component props interface
 */
export interface IButtonProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Component size for responsive design */
  size?: ComponentSize;
  /** Button variant for visual styling */
  variant?: ButtonVariant;
  /** Whether button is disabled */
  disabled?: boolean;
  /** Whether button is in loading state */
  loading?: boolean;
  /** Whether button is outlined */
  outlined?: boolean;
  /** Whether button is flat (no background) */
  flat?: boolean;
  /** Whether button is rounded */
  rounded?: boolean;
  /** Whether button is full width */
  fullWidth?: boolean;
  /** Whether button has shadow */
  shadow?: boolean;
  /** Button text content */
  children?: ReactNode;
  /** Button icon (left side) */
  leftIcon?: ReactNode;
  /** Button icon (right side) */
  rightIcon?: ReactNode;
  /** Button icon only (no text) */
  iconOnly?: boolean;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Button click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Button focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Button blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Button mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Button mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Button width */
  width?: string | number;
  /** Button height */
  height?: string | number;
  /** Button minimum width */
  minWidth?: string | number;
  /** Button maximum width */
  maxWidth?: string | number;
  /** Custom button ID */
  id?: string;
  /** Button title (tooltip) */
  title?: string;
  /** Button aria label for accessibility */
  ariaLabel?: string;
  /** Button aria described by */
  ariaDescribedBy?: string;
  /** Whether button should auto focus */
  autoFocus?: boolean;
  /** Button form attribute */
  form?: string;
  /** Button form action */
  formAction?: string;
  /** Button form method */
  formMethod?: 'get' | 'post';
  /** Button form no validate */
  formNoValidate?: boolean;
  /** Button form target */
  formTarget?: string;
  /** Button name */
  name?: string;
  /** Button value */
  value?: string;
  /** Button tabindex */
  tabIndex?: number;
}

/**
 * Button style configuration interface
 */
export interface IButtonStyleConfig {
  /** Component size */
  size?: ComponentSize;
  /** Button variant */
  variant?: ButtonVariant;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Outlined modifier */
  outlined?: boolean;
  /** Flat modifier */
  flat?: boolean;
  /** Rounded modifier */
  rounded?: boolean;
  /** Full width modifier */
  fullWidth?: boolean;
  /** Shadow modifier */
  shadow?: boolean;
  /** Icon only modifier */
  iconOnly?: boolean;
}

/**
 * Button component state interface
 */
export interface IButtonState {
  /** Whether button is focused */
  isFocused: boolean;
  /** Whether button is hovered */
  isHovered: boolean;
  /** Whether button is active (pressed) */
  isActive: boolean;
  /** Whether button is loading */
  isLoading: boolean;
}

export default IButtonProps;
