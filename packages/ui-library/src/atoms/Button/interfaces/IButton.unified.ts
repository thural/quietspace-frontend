/**
 * Unified Button Component Interface - Consolidated
 * 
 * Consolidates interfaces from all button implementations to provide
 * comprehensive enterprise-grade TypeScript definitions.
 * 
 * Interfaces consolidated from:
 * - IButton.ts (atoms/Button/interfaces) - Main unified interface
 * - ButtonProps from components/interactive/types
 * - ComponentSize and other shared types
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Button variant type for visual styling
 * Consolidated from all implementations
 */
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';

/**
 * Button type for HTML button element
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Unified Button component props interface
 * 
 * Combines features from all button implementations with comprehensive
 * TypeScript typing and enterprise-grade patterns.
 * 
 * Features consolidated:
 * - All variant and size options
 * - Interactive state management
 * - Loading and disabled states
 * - Comprehensive event handlers
 * - Theme integration
 * - Accessibility support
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

  /** Mouse down handler (for pressed state) */
  onMouseDown?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Mouse up handler (for pressed state) */
  onMouseUp?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Button HTML attributes */
  [key: string]: any;
}

/**
 * Enhanced Button component state interface
 * 
 * Defines the internal state for the Button component including
 * interactive states from consolidated implementations.
 */
export interface IButtonState {
  /** Internal loading state (can be extended for async operations) */
  isInternalLoading?: boolean;

  /** Error state for error handling */
  error?: Error | null;

  /** Pressed state for interactive feedback */
  isPressed?: boolean;

  /** Hovered state for interactive feedback */
  isHovered?: boolean;

  /** Focused state for interactive feedback */
  isFocused?: boolean;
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
 * Button variant configuration interface
 * 
 * Defines styling configuration for each button variant
 */
export interface IButtonVariantConfig {
  /** Background color */
  backgroundColor?: string;

  /** Text color */
  color?: string;

  /** Border color */
  borderColor?: string;

  /** Hover background color */
  hoverBackgroundColor?: string;

  /** Hover text color */
  hoverColor?: string;

  /** Active background color */
  activeBackgroundColor?: string;

  /** Focus outline color */
  focusOutlineColor?: string;
}

/**
 * Button size configuration interface
 * 
 * Defines sizing configuration for each button size
 */
export interface IButtonSizeConfig {
  /** Padding value */
  padding?: string;

  /** Font size */
  fontSize?: string;

  /** Minimum height */
  minHeight?: string;

  /** Border radius */
  borderRadius?: string;
}

/**
 * Size mapping for consistent button sizing
 * Consolidated from all implementations
 */
export const BUTTON_SIZE_MAP: Record<string, string> = {
  xs: '24px',
  sm: '32px',
  md: '40px',
  lg: '48px',
  xl: '56px'
};

/**
 * Default button configuration
 * Provides sensible defaults for all button properties
 */
export const DEFAULT_BUTTON_CONFIG: Partial<IButtonProps> = {
  variant: 'primary',
  size: 'md',
  fullWidth: false,
  rounded: false,
  outlined: false,
  gradient: false,
  loading: false,
  disabled: false,
  className: '',
  testId: 'button',
  type: 'button'
};

/**
 * Button variant configurations
 * Predefined styling configurations for each variant
 */
export const BUTTON_VARIANT_CONFIGS: Record<ButtonVariant, IButtonVariantConfig> = {
  primary: {
    backgroundColor: 'brand.500',
    color: 'text.inverse',
    hoverBackgroundColor: 'brand.600',
    focusOutlineColor: 'brand.300'
  },
  secondary: {
    backgroundColor: 'background.secondary',
    color: 'text.primary',
    borderColor: 'border.medium',
    hoverBackgroundColor: 'background.tertiary'
  },
  success: {
    backgroundColor: 'semantic.success',
    color: 'text.inverse',
    hoverBackgroundColor: '#059669',
    focusOutlineColor: 'semantic.success'
  },
  warning: {
    backgroundColor: 'semantic.warning',
    color: 'text.primary',
    hoverBackgroundColor: '#d97706',
    focusOutlineColor: 'semantic.warning'
  },
  danger: {
    backgroundColor: 'semantic.error',
    color: 'text.inverse',
    hoverBackgroundColor: '#dc2626',
    focusOutlineColor: 'semantic.error'
  },
  info: {
    backgroundColor: 'semantic.info',
    color: 'text.inverse',
    hoverBackgroundColor: '#0891b2',
    focusOutlineColor: 'semantic.info'
  },
  light: {
    backgroundColor: 'background.secondary',
    color: 'text.primary',
    borderColor: 'border.light',
    hoverBackgroundColor: 'background.tertiary'
  },
  dark: {
    backgroundColor: 'neutral.800',
    color: 'text.inverse',
    hoverBackgroundColor: 'neutral.900'
  }
};

/**
 * Button size configurations
 * Predefined sizing configurations for each size
 */
export const BUTTON_SIZE_CONFIGS: Record<ComponentSize, IButtonSizeConfig> = {
  xs: {
    padding: '4px 8px',
    fontSize: '12px',
    minHeight: '24px'
  },
  sm: {
    padding: '8px 16px',
    fontSize: '14px',
    minHeight: '32px'
  },
  md: {
    padding: '12px 24px',
    fontSize: '14px',
    minHeight: '40px'
  },
  lg: {
    padding: '16px 32px',
    fontSize: '16px',
    minHeight: '48px'
  },
  xl: {
    padding: '20px 40px',
    fontSize: '18px',
    minHeight: '56px'
  }
};

export default IButtonProps;
