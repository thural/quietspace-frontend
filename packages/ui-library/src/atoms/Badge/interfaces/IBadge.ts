/**
 * Badge Component Interface
 * 
 * Enterprise-grade interface definitions for Badge atom
 * following strict TypeScript typing and accessibility standards.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0 - Consolidated with display component features
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Badge variant types (consolidated from atoms and display components)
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
  | 'ghost'
  | 'filled';

/**
 * Badge shape types
 */
export type BadgeShape =
  | 'rounded'
  | 'square'
  | 'pill'
  | 'circle'
  | 'left'
  | 'right'
  | 'center';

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
 * Badge style configuration interface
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
 * Badge component props interface
 * Consolidated from atoms and display Badge implementations
 */
export interface IBadgeProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  /** Badge content */
  children?: ReactNode;
  /** Left section content */
  leftSection?: ReactNode;
  /** Right section content */
  rightSection?: ReactNode;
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
  /** Click handler */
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
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Element ID */
  id?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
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
