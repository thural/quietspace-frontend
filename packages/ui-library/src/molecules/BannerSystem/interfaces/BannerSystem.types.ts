/**
 * Banner System Interfaces
 * 
 * TypeScript interfaces for banner system components with
 * promotional banners and notification displays.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Banner types
 */
export type BannerType = 'info' | 'success' | 'warning' | 'error' | 'promotion' | 'announcement' | 'notification';

/**
 * Banner variants
 */
export type BannerVariant = 'default' | 'solid' | 'outline' | 'minimal' | 'elevated';

/**
 * Banner sizes
 */
export type BannerSize = 'sm' | 'md' | 'lg';

/**
 * Banner positions
 */
export type BannerPosition = 'top' | 'bottom' | 'left' | 'right' | 'center' | 'floating';

/**
 * Banner animation types
 */
export type BannerAnimation = 'slide' | 'fade' | 'bounce' | 'scale' | 'none';

/**
 * Banner action types
 */
export type BannerActionType = 'button' | 'link' | 'close' | 'custom';

/**
 * Banner action interface
 */
export interface BannerAction {
  /** Action ID */
  id: string;
  /** Action type */
  type: BannerActionType;
  /** Action label */
  label: string;
  /** Action URL */
  url?: string;
  /** Action handler */
  onClick?: () => void;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  /** Action icon */
  icon?: ReactNode;
  /** Action is primary */
  primary?: boolean;
  /** Action is disabled */
  disabled?: boolean;
}

/**
 * Banner configuration
 */
export interface BannerConfig {
  /** Show close button */
  showClose?: boolean;
  /** Show icon */
  showIcon?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Auto dismiss */
  autoDismiss?: boolean;
  /** Dismiss timeout in milliseconds */
  dismissTimeout?: number;
  /** Show progress bar */
  showProgress?: boolean;
  /** Allow manual dismiss */
  allowManualDismiss?: boolean;
  /** Pause on hover */
  pauseOnHover?: boolean;
  /** Sticky positioning */
  sticky?: boolean;
  /** Animation type */
  animation?: BannerAnimation;
  /** Animation duration */
  animationDuration?: number;
  /** Z-index */
  zIndex?: number;
  /** Max width */
  maxWidth?: string;
  /** Full width */
  fullWidth?: boolean;
}

/**
 * Banner interface
 */
export interface Banner {
  /** Banner ID */
  id: string;
  /** Banner type */
  type: BannerType;
  /** Banner title */
  title?: string;
  /** Banner message */
  message: string;
  /** Banner description */
  description?: string;
  /** Banner icon */
  icon?: ReactNode;
  /** Banner actions */
  actions?: BannerAction[];
  /** Banner configuration */
  config?: BannerConfig;
  /** Banner is dismissible */
  dismissible?: boolean;
  /** Banner is visible */
  visible?: boolean;
  /** Banner priority */
  priority?: number;
  /** Banner category */
  category?: string;
  /** Banner tags */
  tags?: string[];
  /** Banner metadata */
  metadata?: Record<string, any>;
}

/**
 * Banner container props
 */
export interface IBannerContainerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Banners list */
  banners: Banner[];
  
  /** Container position */
  position?: BannerPosition;
  
  /** Container variant */
  variant?: BannerVariant;
  
  /** Container size */
  size?: BannerSize;
  
  /** Maximum banners to show */
  maxBanners?: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Banner dismiss handler */
  onBannerDismiss?: (banner: Banner) => void;
  
  /** Banner click handler */
  onBannerClick?: (banner: Banner) => void;
  
  /** Action click handler */
  onActionClick?: (banner: Banner, action: BannerAction) => void;
  
  /** All banners dismissed handler */
  onAllDismissed?: () => void;
}

/**
 * Banner container state
 */
export interface IBannerContainerState {
  /** Visible banners */
  visibleBanners: Banner[];
  /** Dismissed banners */
  dismissedBanners: Set<string>;
  /** Hovered banner */
  hoveredBanner: string | null;
  /** Animation states */
  animationStates: Map<string, 'entering' | 'entered' | 'exiting' | 'exited'>;
}

/**
 * Banner component props
 */
export interface IBannerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Banner data */
  banner: Banner;
  
  /** Banner variant */
  variant?: BannerVariant;
  
  /** Banner size */
  size?: BannerSize;
  
  /** Banner position */
  position?: BannerPosition;
  
  /** Is animated */
  animated?: boolean;
  
  /** Animation type */
  animation?: BannerAnimation;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Banner click handler */
  onClick?: (banner: Banner) => void;
  
  /** Dismiss handler */
  onDismiss?: (banner: Banner) => void;
  
  /** Action click handler */
  onActionClick?: (banner: Banner, action: BannerAction) => void;
}

/**
 * Banner component state
 */
export interface IBannerState {
  /** Is hovered */
  isHovered: boolean;
  /** Is dismissed */
  isDismissed: boolean;
  /** Progress percentage */
  progress: number;
  /** Animation state */
  animationState: 'entering' | 'entered' | 'exiting' | 'exited';
}

/**
 * Notification banner props
 */
export interface INotificationBannerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Notification type */
  type: BannerType;
  
  /** Notification title */
  title?: string;
  
  /** Notification message */
  message: string;
  
  /** Notification actions */
  actions?: BannerAction[];
  
  /** Notification configuration */
  config?: BannerConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Dismiss handler */
  onDismiss?: () => void;
  
  /** Action click handler */
  onActionClick?: (action: BannerAction) => void;
}

/**
 * Promotion banner props
 */
export interface IPromotionBannerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Promotion title */
  title: string;
  
  /** Promotion message */
  message: string;
  
  /** Promotion description */
  description?: string;
  
  /** Promotion image */
  image?: string;
  
  /** Promotion actions */
  actions?: BannerAction[];
  
  /** Promotion configuration */
  config?: BannerConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Dismiss handler */
  onDismiss?: () => void;
  
  /** Action click handler */
  onActionClick?: (action: BannerAction) => void;
}

/**
 * Announcement banner props
 */
export interface IAnnouncementBannerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Announcement title */
  title: string;
  
  /** Announcement message */
  message: string;
  
  /** Announcement date */
  date?: string | Date;
  
  /** Announcement author */
  author?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Announcement actions */
  actions?: BannerAction[];
  
  /** Announcement configuration */
  config?: BannerConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Dismiss handler */
  onDismiss?: () => void;
  
  /** Action click handler */
  onActionClick?: (action: BannerAction) => void;
}

/**
 * Banner manager props
 */
export interface IBannerManagerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Banner container */
  children: ReactNode;
  
  /** Global banner configuration */
  globalConfig?: BannerConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Add banner handler */
  onAddBanner?: (banner: Banner) => void;
  
  /** Remove banner handler */
  onRemoveBanner?: (bannerId: string) => void;
  
  /** Clear all banners handler */
  onClearAll?: () => void;
}

/**
 * Banner manager state
 */
export interface IBannerManagerState {
  /** Active banners */
  activeBanners: Banner[];
  /** Banner history */
  bannerHistory: Banner[];
  /** Banner queue */
  bannerQueue: Banner[];
}
