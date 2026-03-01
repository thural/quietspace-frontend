/**
 * Avatar Component Interface
 * 
 * Enterprise-grade interface for avatar component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Avatar shape types
 */
export type AvatarShape = 'circle' | 'square' | 'rounded';

/**
 * Avatar component props interface
 */
export interface IAvatarProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Component size for responsive design */
  size?: ComponentSize;
  /** Avatar shape for visual styling */
  shape?: AvatarShape;
  /** Avatar source URL */
  src?: string;
  /** Avatar alt text for accessibility */
  alt?: string;
  /** Avatar fallback text (initials) */
  fallback?: string;
  /** Avatar fallback icon */
  fallbackIcon?: ReactNode;
  /** Avatar background color */
  backgroundColor?: string;
  /** Avatar text color */
  textColor?: string;
  /** Avatar border */
  border?: boolean;
  /** Avatar shadow */
  shadow?: boolean;
  /** Avatar clickable */
  clickable?: boolean;
  /** Avatar status indicator */
  status?: 'online' | 'offline' | 'away' | 'busy' | 'invisible';
  /** Avatar status position */
  statusPosition?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  /** Avatar badge content */
  badge?: string | number | ReactNode;
  /** Avatar badge variant */
  badgeVariant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  /** Avatar badge position */
  badgePosition?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  /** Avatar click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Avatar image load handler */
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Avatar image error handler */
  onError?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Avatar width */
  width?: string | number;
  /** Avatar height */
  height?: string | number;
  /** Custom avatar ID */
  id?: string;
  /** Avatar title (tooltip) */
  title?: string;
  /** Avatar aria label for accessibility */
  ariaLabel?: string;
  /** Whether avatar should show loading state */
  loading?: boolean;
  /** Whether avatar should be lazy loaded */
  lazy?: boolean;
  /** Avatar image loading strategy */
  loadingStrategy?: 'eager' | 'lazy';
  /** Avatar image sizes for responsive images */
  sizes?: string;
  /** Avatar image srcset for responsive images */
  srcset?: string;
}

/**
 * Avatar style configuration interface
 */
export interface IAvatarStyleConfig {
  /** Component size */
  size?: ComponentSize;
  /** Avatar shape */
  shape?: AvatarShape;
  /** Border modifier */
  border?: boolean;
  /** Shadow modifier */
  shadow?: boolean;
  /** Clickable modifier */
  clickable?: boolean;
  /** Loading modifier */
  loading?: boolean;
}

/**
 * Avatar component state interface
 */
export interface IAvatarState {
  /** Whether avatar image is loaded */
  isLoaded: boolean;
  /** Whether avatar image has error */
  hasError: boolean;
  /** Whether avatar is loading */
  isLoading: boolean;
  /** Whether avatar is hovered */
  isHovered: boolean;
  /** Whether avatar is focused */
  isFocused: boolean;
}

export default IAvatarProps;
