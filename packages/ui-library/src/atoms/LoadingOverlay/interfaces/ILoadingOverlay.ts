/**
 * LoadingOverlay Component Interface
 * 
 * Defines the contract for the LoadingOverlay component with enterprise-grade
 * functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling - required for proper styling */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * LoadingOverlay component props interface
 */
export interface ILoadingOverlayProps extends BaseComponentProps {
  /** Visibility state */
  visible?: boolean;
  /** Spinner size */
  size?: string;
  /** Spinner color */
  color?: string;
  /** Loading message */
  message?: string;
  /** Border radius */
  radius?: 'sm' | 'md' | 'lg' | 'xl' | string;
  /** Background blur effect */
  blur?: number;
  /** Background color */
  backgroundColor?: string;
  /** Overlay color */
  overlayColor?: string;
  /** Custom content */
  children?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
}
