/**
 * Rating Component Interface
 * 
 * Enterprise-grade interface for rating component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Rating variant types
 */
export type RatingVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Rating icon types
 */
export type RatingIcon = 'star' | 'heart' | 'thumbs-up' | 'diamond' | 'custom';

/**
 * Rating precision types
 */
export type RatingPrecision = 0.5 | 1;

/**
 * Rating component props interface
 */
export interface IRatingProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Current rating value */
  value?: number;
  /** Default rating value */
  defaultValue?: number;
  /** Maximum rating value */
  max?: number;
  /** Rating variant for visual styling */
  variant?: RatingVariant;
  /** Rating size for responsive design */
  size?: ComponentSize;
  /** Rating precision (step size) */
  precision?: RatingPrecision;
  /** Rating icon type */
  icon?: RatingIcon;
  /** Custom icon for filled rating */
  filledIcon?: ReactNode;
  /** Custom icon for empty rating */
  emptyIcon?: ReactNode;
  /** Custom icon for half-filled rating */
  halfIcon?: ReactNode;
  /** Rating is disabled */
  disabled?: boolean;
  /** Rating is readonly */
  readonly?: boolean;
  /** Show rating value */
  showValue?: boolean;
  /** Show rating count */
  showCount?: boolean;
  /** Number of ratings */
  count?: number;
  /** Allow hover preview */
  allowHover?: boolean;
  /** Allow clear rating */
  allowClear?: boolean;
  /** Rating change handler */
  onChange?: (value: number) => void;
  /** Rating hover handler */
  onHoverChange?: (value: number) => void;
  /** Rating clear handler */
  onClear?: () => void;
  /** Star click handler */
  onStarClick?: (value: number, index: number) => void;
  /** Value render */
  valueRender?: (value: number) => ReactNode;
  /** Count render */
  countRender?: (count: number) => ReactNode;
  /** Star render */
  starRender?: (filled: boolean, value: number, index: number) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom rating ID */
  id?: string;
  /** Rating aria label for accessibility */
  ariaLabel?: string;
  /** Rating aria described by */
  ariaDescribedBy?: string;
  /** Rating aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Rating style configuration interface
 */
export interface IRatingStyleConfig {
  /** Rating variant */
  variant?: RatingVariant;
  /** Rating size */
  size?: ComponentSize;
  /** Rating icon */
  icon?: RatingIcon;
  /** Disabled modifier */
  disabled?: boolean;
  /** Readonly modifier */
  readonly?: boolean;
  /** Show value modifier */
  showValue?: boolean;
  /** Show count modifier */
  showCount?: boolean;
  /** Allow hover modifier */
  allowHover?: boolean;
}

/**
 * Rating component state interface
 */
export interface IRatingState {
  /** Whether rating is mounted */
  isMounted: boolean;
  /** Current rating value */
  value: number;
  /** Hover rating value */
  hoverValue: number;
  /** Whether rating is hovered */
  isHovered: boolean;
}

export default IRatingProps;
