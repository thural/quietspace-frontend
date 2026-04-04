/**
 * NotificationCard Component Re-Export Compatibility Layer
 * 
 * Maintains backward compatibility while providing enhanced features
 * from the UI-Library NotificationCard component.
 * 
 * @author QuietSpace Frontend Team
 * @version 4.1.0 - Enhanced with UI-Library integration
 */

// Re-export enhanced NotificationCard from UI-Library
export {
  NotificationCard,
  type INotificationData,
  type INotificationCardProps
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { INotificationCardContainerProps } from './presentation/interfaces/INotificationCard';
