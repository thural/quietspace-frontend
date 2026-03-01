/**
 * Badge Component Interface
 * 
 * Enterprise-grade interface definitions for the Badge atom
 * following strict TypeScript typing and accessibility standards.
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
export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'light'
  | 'dark'
  | 'outline'
  | 'ghost';

/**
 * Badge shape types
 */
export type BadgeShape =
  | 'rounded'
  | 'square'
  | 'pill'
  | 'circle';

/**
 * Badge position types for overlay badges
 */
export type BadgePosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'center';

/**
 * Badge style configuration
 */
export interface IBadgeStyleConfig {
  /** Custom CSS classes */
  className?: string;
  /** Custom inline styles */
  style?: React.CSSProperties;
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: ComponentSize;
  /** Badge shape */
  shape?: BadgeShape;
  /** Whether badge is interactive (clickable) */
  interactive?: boolean;
  /** Whether badge is disabled */
  disabled?: boolean;
  /** Whether badge is visible */
  visible?: boolean;
  /** Badge position for overlay usage */
  position?: BadgePosition;
  /** Whether to show dot indicator */
  dot?: boolean;
  /** Whether to show count badge */
  count?: boolean;
  /** Custom count value */
  countValue?: number;
  /** Maximum count to display (shows 99+ for larger values) */
  maxCount?: number;
  /** Whether to show zero count */
  showZero?: boolean;
  /** Custom theme tokens override */
  theme?: Partial<ThemeTokens>;
  /** Responsive breakpoints */
  responsive?: {
    mobile?: Partial<IBadgeStyleConfig>;
    tablet?: Partial<IBadgeStyleConfig>;
    desktop?: Partial<IBadgeStyleConfig>;
  };
}

/**
 * Badge component props
 */
export interface IBadgeProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  /** Badge content */
  children?: ReactNode;
  /** Style configuration */
  styleConfig?: IBadgeStyleConfig;
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: ComponentSize;
  /** Badge shape */
  shape?: BadgeShape;
  /** Whether badge is interactive (clickable) */
  interactive?: boolean;
  /** Whether badge is disabled */
  disabled?: boolean;
  /** Whether badge is visible */
  visible?: boolean;
  /** Badge position for overlay usage */
  position?: BadgePosition;
  /** Whether to show dot indicator */
  dot?: boolean;
  /** Whether to show count badge */
  count?: boolean;
  /** Custom count value */
  countValue?: number;
  /** Maximum count to display */
  maxCount?: number;
  /** Whether to show zero count */
  showZero?: boolean;
  /** Badge click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Custom render props */
  renderProps?: {
    /** Custom content renderer */
    content?: (content: ReactNode, props: IBadgeProps) => ReactNode;
    /** Custom count renderer */
    count?: (count: number, props: IBadgeProps) => ReactNode;
    /** Custom dot renderer */
    dot?: (props: IBadgeProps) => ReactNode;
  };
  /** Accessibility props */
  accessibility?: {
    'aria-label'?: string;
    'aria-describedby'?: string;
    'aria-live'?: 'polite' | 'assertive' | 'off';
    role?: string;
  };
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS classes */
  className?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Element ID */
  id?: string;
}

/**
 * Badge component state
 */
export interface IBadgeState {
  /** Whether badge is mounted */
  isMounted: boolean;
  /** Badge interaction state */
  interactionState: {
    isHovered: boolean;
    isFocused: boolean;
    isActive: boolean;
  };
  /** Badge animation state */
  animationState: {
    isAnimating: boolean;
    animationType: 'enter' | 'exit' | 'pulse' | null;
  };
}

export default IBadgeProps;
