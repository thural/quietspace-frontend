/**
 * Card Component Interface
 * 
 * Enterprise-grade interface for card component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Card variant types
 */
export type CardVariant = 'default' | 'outlined' | 'elevated' | 'filled' | 'ghost';

/**
 * Card component props interface
 */
export interface ICardProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Component size for responsive design */
  size?: ComponentSize;
  /** Card variant for visual styling */
  variant?: CardVariant;
  /** Card title */
  title?: string | ReactNode;
  /** Card subtitle */
  subtitle?: string | ReactNode;
  /** Card content */
  children?: ReactNode;
  /** Card footer content */
  footer?: ReactNode;
  /** Card header content (overrides title/subtitle) */
  header?: ReactNode;
  /** Card image */
  image?: string;
  /** Card image alt text */
  imageAlt?: string;
  /** Card image position */
  imagePosition?: 'top' | 'bottom' | 'left' | 'right' | 'background';
  /** Card hover effect */
  hoverable?: boolean;
  /** Card clickable */
  clickable?: boolean;
  /** Card selected state */
  selected?: boolean;
  /** Card disabled state */
  disabled?: boolean;
  /** Card loading state */
  loading?: boolean;
  /** Card border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Card shadow */
  shadow?: boolean;
  /** Card border */
  border?: boolean;
  /** Card padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /** Card background color */
  backgroundColor?: string;
  /** Card text color */
  textColor?: string;
  /** Card click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Card mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Card mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Card width */
  width?: string | number;
  /** Card height */
  height?: string | number;
  /** Card minimum height */
  minHeight?: string | number;
  /** Card maximum height */
  maxHeight?: string | number;
  /** Custom card ID */
  id?: string;
  /** Card title (tooltip) */
  tooltip?: string;
  /** Card aria label for accessibility */
  ariaLabel?: string;
  /** Card aria described by */
  ariaDescribedBy?: string;
  /** Whether card should auto focus */
  autoFocus?: boolean;
  /** Card tabindex */
  tabIndex?: number;
  /** Card role */
  role?: string;
}

/**
 * Card style configuration interface
 */
export interface ICardStyleConfig {
  /** Component size */
  size?: ComponentSize;
  /** Card variant */
  variant?: CardVariant;
  /** Hoverable modifier */
  hoverable?: boolean;
  /** Clickable modifier */
  clickable?: boolean;
  /** Selected modifier */
  selected?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Radius modifier */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Shadow modifier */
  shadow?: boolean;
  /** Border modifier */
  border?: boolean;
  /** Padding modifier */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Card component state interface
 */
export interface ICardState {
  /** Whether card is hovered */
  isHovered: boolean;
  /** Whether card is focused */
  isFocused: boolean;
  /** Whether card is active (pressed) */
  isActive: boolean;
  /** Whether card is loading */
  isLoading: boolean;
}

export default ICardProps;
