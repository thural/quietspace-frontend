/**
 * Badge Component Interface
 * 
 * Enterprise-grade interface for badge component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Badge variant types
 */
export type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';

/**
 * Badge shape types
 */
export type BadgeShape = 'rounded' | 'square' | 'pill' | 'circle';

/**
 * Badge component props interface
 */
export interface IBadgeProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Badge content */
  children?: ReactNode;
  /** Badge variant for visual styling */
  variant?: BadgeVariant;
  /** Badge size for responsive design */
  size?: ComponentSize;
  /** Badge shape for visual appearance */
  shape?: BadgeShape;
  /** Show badge dot indicator */
  dot?: boolean;
  /** Badge count/number */
  count?: number;
  /** Show count overflow indicator */
  showOverflow?: boolean;
  /** Maximum count before overflow */
  maxCount?: number;
  /** Show badge with zero count */
  showZero?: boolean;
  /** Badge is clickable */
  clickable?: boolean;
  /** Badge click handler */
  onClick?: () => void;
  /** Badge is disabled */
  disabled?: boolean;
  /** Custom badge icon */
  icon?: ReactNode;
  /** Show badge icon */
  showIcon?: boolean;
  /** Badge position relative to parent */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  /** Badge is positioned absolutely */
  positioned?: boolean;
  /** Badge offset from position */
  offset?: { x?: number; y?: number };
  /** Badge background color */
  backgroundColor?: string;
  /** Badge text color */
  textColor?: string;
  /** Badge border color */
  borderColor?: string;
  /** Badge border width */
  borderWidth?: number;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom badge ID */
  id?: string;
  /** Badge aria label for accessibility */
  ariaLabel?: string;
  /** Badge aria described by */
  ariaDescribedBy?: string;
  /** Badge aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
  /** Badge aria valuetext */
  ariaValueText?: string;
}

/**
 * Badge style configuration interface
 */
export interface IBadgeStyleConfig {
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: ComponentSize;
  /** Badge shape */
  shape?: BadgeShape;
  /** Dot modifier */
  dot?: boolean;
  /** Clickable modifier */
  clickable?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Positioned modifier */
  positioned?: boolean;
  /** Show icon modifier */
  showIcon?: boolean;
}

/**
 * Badge component state interface
 */
export interface IBadgeState {
  /** Whether badge is mounted */
  isMounted: boolean;
  /** Whether badge is hovered */
  isHovered: boolean;
  /** Whether badge is active */
  isActive: boolean;
  /** Display count after overflow calculation */
  displayCount: number;
}

export default IBadgeProps;
