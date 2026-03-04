/**
 * Loading State Types
 * 
 * Type definitions for the LoadingState molecule component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Loading State Props
 */
export interface ILoadingStateProps {
  /** Theme tokens */
  theme?: ThemeTokens;
  /** Loading message to display */
  message?: string;
  /** Loading variant */
  variant?: 'default' | 'subtle' | 'overlay';
  /** Loading size */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom loading indicator */
  indicator?: ReactNode;
  /** Show spinner animation */
  showSpinner?: boolean;
  /** Position of the loading content */
  position?: 'center' | 'left' | 'right';
}

/**
 * Loading State Variant
 */
export type LoadingStateVariant = 'default' | 'subtle' | 'overlay';

/**
 * Loading State Size
 */
export type LoadingStateSize = 'sm' | 'md' | 'lg';

/**
 * Loading State Position
 */
export type LoadingStatePosition = 'center' | 'left' | 'right';

/**
 * Loading State Config
 */
export interface ILoadingStateConfig {
  /** Default message */
  defaultMessage?: string;
  /** Default variant */
  defaultVariant?: LoadingStateVariant;
  /** Default size */
  defaultSize?: LoadingStateSize;
  /** Default position */
  defaultPosition?: LoadingStatePosition;
  /** Show spinner by default */
  defaultShowSpinner?: boolean;
}
