/**
 * Banner System - Molecule Components
 * 
 * Enterprise-grade banner system components with promotional banners
 * and notification displays with comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as Banner } from './Banner';
export { default as BannerContainer } from './BannerContainer';

// Type exports
export type {
  IBannerProps,
  IBannerState,
  BannerType,
  BannerVariant,
  BannerSize,
  BannerPosition,
  BannerAnimation,
  BannerActionType,
  BannerAction,
  BannerConfig,
  Banner,
  IBannerContainerProps,
  IBannerContainerState,
  INotificationBannerProps,
  IPromotionBannerProps,
  IAnnouncementBannerProps,
  IBannerManagerProps,
  IBannerManagerState
} from './interfaces/BannerSystem.types';

// Style exports
export {
  createBannerStyles,
  createBannerContainerStyles,
  createNotificationBannerStyles,
  createPromotionBannerStyles,
  createAnnouncementBannerStyles
} from './styles/BannerSystem.styles';
