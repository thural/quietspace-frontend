/**
 * Loader Component Interface
 * 
 * Enterprise-grade interface for loader component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Loader variant types
 */
export type LoaderVariant = 'default' | 'dots' | 'pulse' | 'spinner' | 'bars' | 'circular';

/**
 * Loader component props interface
 */
export interface ILoaderProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Loader visibility state */
  loading?: boolean;
  /** Loader variant for visual styling */
  variant?: LoaderVariant;
  /** Loader size for responsive design */
  size?: ComponentSize;
  /** Loader color */
  color?: string;
  /** Loader background color */
  backgroundColor?: string;
  /** Show loader text */
  showText?: boolean;
  /** Custom loader text */
  text?: string;
  /** Loader text position */
  textPosition?: 'top' | 'bottom' | 'left' | 'right';
  /** Loader animation speed */
  speed?: 'slow' | 'normal' | 'fast';
  /** Custom loader icon */
  icon?: ReactNode;
  /** Loader overlay mode */
  overlay?: boolean;
  /** Loader overlay color */
  overlayColor?: string;
  /** Loader overlay opacity */
  overlayOpacity?: number;
  /** Loader border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom loader ID */
  id?: string;
  /** Loader aria label for accessibility */
  ariaLabel?: string;
  /** Loader aria described by */
  ariaDescribedBy?: string;
  /** Loader aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Loader style configuration interface
 */
export interface ILoaderStyleConfig {
  /** Loader variant */
  variant?: LoaderVariant;
  /** Loader size */
  size?: ComponentSize;
  /** Loading modifier */
  loading?: boolean;
  /** Overlay modifier */
  overlay?: boolean;
  /** Text position modifier */
  textPosition?: 'top' | 'bottom' | 'left' | 'right';
  /** Radius modifier */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Animation speed modifier */
  speed?: 'slow' | 'normal' | 'fast';
  /** Overlay color modifier */
  overlayColor?: string;
}

/**
 * Loader component state interface
 */
export interface ILoaderState {
  /** Whether loader is mounted */
  isMounted: boolean;
  /** Whether loader is animating */
  isAnimating: boolean;
  /** Current animation frame */
  animationFrame: number | null;
}

export default ILoaderProps;
