/**
 * Component Defaults Utility
 * 
 * Provides centralized default props for UI components to eliminate
 * duplication and ensure consistency across the library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ComponentSize } from './types';

/**
 * Base component defaults
 */
export interface IBaseComponentDefaults {
  className?: string;
  testId?: string;
  disabled?: boolean;
}

/**
 * Avatar component defaults
 */
export interface IAvatarDefaults extends IBaseComponentDefaults {
  size?: string | number | ComponentSize;
  variant?: 'circle' | 'square' | 'rounded';
  alt?: string;
}

/**
 * Loader component defaults
 */
export interface ILoaderDefaults extends IBaseComponentDefaults {
  size?: ComponentSize;
  variant?: ComponentSize;
  color?: string;
  borderWidth?: string;
}

/**
 * Button component defaults
 */
export interface IButtonDefaults extends IBaseComponentDefaults {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';
  size?: ComponentSize;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  loading?: boolean;
  outlined?: boolean;
  gradient?: boolean;
  rounded?: boolean;
}

/**
 * Progress component defaults
 */
export interface IProgressDefaults extends IBaseComponentDefaults {
  value?: number;
  max?: number;
  size?: ComponentSize;
  striped?: boolean;
  animated?: boolean;
}

/**
 * Factory function for Avatar component defaults
 */
export const createAvatarDefaults = (overrides: Partial<IAvatarDefaults> = {}): IAvatarDefaults => ({
  size: 'md',
  variant: 'circle',
  alt: '',
  disabled: false,
  ...overrides
});

/**
 * Factory function for Loader component defaults
 */
export const createLoaderDefaults = (overrides: Partial<ILoaderDefaults> = {}): ILoaderDefaults => ({
  size: 'md',
  variant: 'md',
  color: 'brand.500',
  borderWidth: 'normal',
  disabled: false,
  ...overrides
});

/**
 * Factory function for Button component defaults
 */
export const createButtonDefaults = (overrides: Partial<IButtonDefaults> = {}): IButtonDefaults => ({
  variant: 'primary',
  size: 'md',
  fullWidth: false,
  type: 'button',
  loading: false,
  outlined: false,
  gradient: false,
  rounded: false,
  disabled: false,
  ...overrides
});

/**
 * Factory function for Progress component defaults
 */
export const createProgressDefaults = (overrides: Partial<IProgressDefaults> = {}): IProgressDefaults => ({
  value: 0,
  max: 100,
  size: 'md',
  striped: false,
  animated: false,
  disabled: false,
  ...overrides
});

/**
 * Generic defaults factory for simple components
 */
export const createBaseDefaults = (overrides: Partial<IBaseComponentDefaults> = {}): IBaseComponentDefaults => ({
  disabled: false,
  ...overrides
});

/**
 * Size mapping utility for consistent sizing
 */
export const SIZE_MAP: Record<ComponentSize, string> = {
  xs: '16px',
  sm: '24px',
  md: '32px',
  lg: '48px',
  xl: '64px'
};

/**
 * Border width mapping for consistent styling
 */
export const BORDER_WIDTH_MAP: Record<string, string> = {
  thin: '1px',
  normal: '3px',
  thick: '4px'
};

/**
 * Color mapping for semantic colors
 */
export const COLOR_MAP: Record<string, string> = {
  primary: 'brand.500',
  secondary: 'text.secondary',
  success: 'semantic.success',
  error: 'semantic.error',
  warning: 'semantic.warning',
  info: 'brand.300'
};
