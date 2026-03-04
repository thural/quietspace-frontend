/**
 * Unified Button Component Interface
 * 
 * Consolidates interfaces from all button implementations to provide
 * comprehensive enterprise-grade TypeScript definitions.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Button variant type for visual styling
 */
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark' | 'ghost' | 'outline' | 'tertiary';

/**
 * Button type for HTML button element
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Unified Button component props interface
 * 
 * Combines features from all button implementations with comprehensive
 * TypeScript typing and enterprise-grade patterns.
 */
export interface IButtonProps {
  /** Button content - can be text, icons, or other React nodes */
  children?: ReactNode;

  /** Button variant for visual styling */
  variant?: ButtonVariant;

  /** Button size for spacing and typography */
  size?: ComponentSize;

  /** Full width button modifier */
  fullWidth?: boolean;

  /** Rounded button modifier (pill shape) */
  rounded?: boolean;

  /** Outlined button modifier (no background) */
  outlined?: boolean;

  /** Gradient button modifier */
  gradient?: boolean;

  /** Loading state modifier */
  loading?: boolean;

  /** Disabled state */
  disabled?: boolean;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing purposes */
  testId?: string;

  /** Button type attribute */
  type?: ButtonType;

  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;

  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Form submit handler */
  onSubmit?: (event: React.FormEvent<HTMLButtonElement>) => void;

  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;

  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;

  /** Mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Button HTML attributes */
  [key: string]: any;
}

/**
 * Button component state interface
 * 
 * Defines the internal state for the Button component.
 * Currently minimal but extensible for future features.
 */
export interface IButtonState {
  /** Internal loading state (can be extended for async operations) */
  isInternalLoading?: boolean;

  /** Error state for error handling */
  error?: Error | null;
}

/**
 * Button style configuration interface
 * 
 * Defines the options passed to the style creation function
 * for consistent styling across the component.
 */
export interface IButtonStyleConfig {
  /** Full width modifier */
  fullWidth?: boolean;

  /** Rounded modifier */
  rounded?: boolean;

  /** Outlined modifier */
  outlined?: boolean;

  /** Gradient modifier */
  gradient?: boolean;

  /** Disabled state */
  disabled?: boolean;

  /** Loading state */
  loading?: boolean;

  /** Pressed state for interactions */
  isPressed?: boolean;

  /** Focus state for interactions */
  hasFocus?: boolean;
}

/**
 * Size mapping for consistent button sizing
 */
export const BUTTON_SIZE_MAP: Record<string, string> = {
  xs: '24px',
  sm: '32px',
  md: '40px',
  lg: '48px',
  xl: '56px'
};

export default IButtonProps;
