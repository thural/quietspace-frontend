/**
 * BadgeStatus Molecule Interface
 * 
 * Enterprise-grade badge and status indicator molecule that combines
 * badge display with status indicator functionality for consistent
 * badge patterns across the UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * BadgeStatus Molecule Props
 */
export interface IBadgeStatusProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Badge content/text */
  content?: string;
  
  /** Badge type/status */
  type?: 'default' | 'success' | 'error' | 'warning' | 'info' | 'featured' | 'verified';
  
  /** Badge variant */
  variant?: 'solid' | 'subtle' | 'outline' | 'light';
  
  /** Badge size */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  
  /** Badge position relative to parent */
  position?: 'inline' | 'absolute' | 'overlay';
  
  /** Show icon */
  showIcon?: boolean;
  
  /** Custom icon */
  icon?: React.ReactNode;
  
  /** Show dot indicator */
  showDot?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Click handler */
  onClick?: () => void;
  
  /** Accessibility label */
  ariaLabel?: string;
  
  /** Whether badge is clickable */
  clickable?: boolean;
  
  /** Auto-hide duration in ms (0 to disable) */
  duration?: number;
  
  /** On badge click callback */
  onBadgeClick?: (badgeType: string, content?: string) => void;
}

/**
 * BadgeStatus Molecule State
 */
export interface IBadgeStatusState {
  /** Whether badge is visible */
  visible: boolean;
  
  /** Current badge type */
  currentType: string;
  
  /** Whether badge is hovered */
  isHovered: boolean;
  
  /** Whether badge is focused */
  isFocused: boolean;
}

/**
 * Badge Style Configuration
 */
export interface IBadgeStyleConfig {
  /** Background color */
  backgroundColor: string;
  
  /** Text color */
  textColor: string;
  
  /** Border color */
  borderColor?: string;
  
  /** Font size */
  fontSize: string;
  
  /** Padding */
  padding: string;
  
  /** Border radius */
  borderRadius: string;
  
  /** Box shadow */
  boxShadow?: string;
}

/**
 * Badge Position Configuration
 */
export interface IBadgePositionConfig {
  /** Top position */
  top?: string;
  
  /** Right position */
  right?: string;
  
  /** Bottom position */
  bottom?: string;
  
  /** Left position */
  left?: string;
  
  /** Z-index */
  zIndex?: number;
}

/**
 * Badge Animation Configuration
 */
export interface IBadgeAnimationConfig {
  /** Animation type */
  type?: 'fadeIn' | 'slideIn' | 'bounce' | 'pulse';
  
  /** Animation duration */
  duration?: string;
  
  /** Animation easing */
  easing?: string;
  
  /** Animation delay */
  delay?: string;
}

/**
 * Default BadgeStatus Props
 */
export const DEFAULT_BADGE_STATUS_PROPS: Partial<IBadgeStatusProps> = {
  type: 'default',
  variant: 'solid',
  size: 'sm',
  position: 'inline',
  showIcon: false,
  showDot: false,
  clickable: false,
  duration: 0,
};

/**
 * Badge Type Mappings
 */
export const BADGE_TYPE_MAPPINGS = {
  default: {
    status: 'info' as const,
    icon: '•',
    color: 'neutral',
  },
  success: {
    status: 'success' as const,
    icon: '✓',
    color: 'success',
  },
  error: {
    status: 'error' as const,
    icon: '✕',
    color: 'error',
  },
  warning: {
    status: 'warning' as const,
    icon: '⚠',
    color: 'warning',
  },
  info: {
    status: 'info' as const,
    icon: 'ℹ',
    color: 'info',
  },
  featured: {
    status: 'info' as const,
    icon: '★',
    color: 'brand',
  },
  verified: {
    status: 'success' as const,
    icon: '✓',
    color: 'success',
  },
} as const;

/**
 * Badge Size Mappings
 */
export const BADGE_SIZE_MAPPINGS = {
  xs: {
    fontSize: 'xs',
    padding: '2px 6px',
    borderRadius: 'sm',
  },
  sm: {
    fontSize: 'sm',
    padding: '4px 8px',
    borderRadius: 'sm',
  },
  md: {
    fontSize: 'sm',
    padding: '6px 12px',
    borderRadius: 'md',
  },
  lg: {
    fontSize: 'base',
    padding: '8px 16px',
    borderRadius: 'md',
  },
} as const;

/**
 * Badge Variant Mappings
 */
export const BADGE_VARIANT_MAPPINGS = {
  solid: {
    opacity: 1,
    border: 'none',
  },
  subtle: {
    opacity: 0.8,
    border: 'none',
  },
  outline: {
    opacity: 1,
    border: '1px solid',
  },
  light: {
    opacity: 0.6,
    border: 'none',
  },
} as const;
