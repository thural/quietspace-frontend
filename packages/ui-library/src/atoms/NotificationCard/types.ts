/**
 * NotificationCard Component Types
 * 
 * Type definitions for NotificationCard component
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

export interface INotificationData {
  id: string;
  type: 'comment' | 'follow' | 'like' | 'mention' | 'share' | 'system' | 'message' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  actor?: {
    id: string;
    name: string;
    avatar?: string;
    avatarFallback?: string;
    isVerified?: boolean;
    isFollowing?: boolean;
  };
  target?: {
    id: string;
    type: string;
    title?: string;
    url?: string;
  };
  metadata?: Record<string, any>;
  actions?: Array<{
    id: string;
    icon?: string;
    label?: string;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    onClick?: () => void;
    disabled?: boolean;
  }>;
}

export interface INotificationCardProps {
  notification: INotificationData;
  variant?: 'default' | 'compact' | 'detailed' | 'minimal';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showHeader?: boolean;
  showActor?: boolean;
  showTimestamp?: boolean;
  showActions?: boolean;
  showPriority?: boolean;
  showUnreadIndicator?: boolean;
  showTarget?: boolean;
  maxMessageLines?: number;
  hasError?: boolean;
  errorMessage?: string;
  isLoading?: boolean;
  onMarkAsRead?: (notificationId: string) => void;
  onMarkAsUnread?: (notificationId: string) => void;
  onDelete?: (notificationId: string) => void;
  onActorClick?: (actorId: string) => void;
  onTargetClick?: (target: any) => void;
  onActionClick?: (actionId: string, notificationId: string) => void;
  keyboardNavigation?: boolean;
  focusManagement?: boolean;
  className?: string;
  testId?: string;
  theme: any;
}
