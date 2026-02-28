/**
 * Notification Header Interfaces
 */

/**
 * Notification Header Props
 */
export interface INotificationHeaderProps {
  /** Theme tokens */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  
  /** Title text */
  title?: string;
  
  /** Unread count for badge */
  unreadCount?: number;
  
  /** Show badge */
  showBadge?: boolean;
  
  /** Refresh handler */
  onRefresh?: () => void;
  
  /** Loading state */
  refreshing?: boolean;
  
  /** Additional className */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
