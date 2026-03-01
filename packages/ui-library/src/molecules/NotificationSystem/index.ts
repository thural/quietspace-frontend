/**
 * NotificationSystem Component Export - Enterprise Architecture
 * 
 * Clean barrel export for NotificationSystem component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './NotificationSystem';

// Interface exports
export type {
  INotificationSystemProps,
  INotificationSystemStyleConfig,
  INotificationSystemState,
  NotificationSystemNotification,
  NotificationSystemVariant,
  NotificationSystemPosition,
  NotificationSystemAnimation
} from './interfaces';

// Style exports
export {
  createNotificationSystemStyles,
  createResponsiveStyles,
  createNotificationSystemAnimations
} from './styles';
