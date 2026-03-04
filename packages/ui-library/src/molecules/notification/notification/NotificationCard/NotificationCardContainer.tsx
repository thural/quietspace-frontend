/**
 * NotificationCard Container Component
 * 
 * Enterprise container component that manages notification card state and business logic.
 * Handles notification interactions, read state management, and user actions while keeping the
 * NotificationCard component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import NotificationCard, { INotificationCardProps, INotificationData } from './NotificationCard';

/**
 * NotificationCard Container Props Interface
 */
export interface INotificationCardContainerProps extends Omit<INotificationCardProps, 'mounted' | 'isHovered' | 'isAnimating' | 'wasSeen' | 'isLoading' | 'error' | 'onNotificationRef'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Notification click handler */
  onNotificationClick?: (notification: INotificationData) => Promise<void>;
  /** Mark as read handler */
  onMarkAsRead?: (id: string) => Promise<void>;
  /** Delete notification handler */
  onDeleteNotification?: (id: string) => Promise<void>;
  /** Check if notification was seen handler */
  onCheckWasSeen?: (id: string) => Promise<boolean>;
  /** Auto-mark as read on click */
  autoMarkAsRead?: boolean;
  /** Hover state change handler */
  onHoverChange?: (id: string, isHovered: boolean) => void;
}

/**
 * NotificationCard Container State Interface
 */
export interface INotificationCardContainerState {
  mounted: boolean;
  isHovered: boolean;
  isAnimating: boolean;
  wasSeen: boolean;
  isLoading: boolean;
  error: Error | null;
  isMarkingAsRead: boolean;
  isDeleting: boolean;
}

/**
 * NotificationCard Container Component
 * 
 * Enterprise container component that manages all notification card business logic
 * including notification interactions, read state management, and user actions.
 */
export class NotificationCardContainer extends PureComponent<INotificationCardContainerProps, INotificationCardContainerState> {

  static defaultProps: Partial<INotificationCardContainerProps> = {
    showAvatar: true,
    showTimestamp: true,
    showUnreadIndicator: true,
    compact: false,
    showActions: false,
    autoMarkAsRead: true,
    testId: 'notification-card-container',
    className: '',
  };

  private notificationRef: RefObject<HTMLDivElement>;
  private hoverTimer: NodeJS.Timeout | null = null;

  constructor(props: INotificationCardContainerProps) {
    super(props);
    
    this.notificationRef = createRef<HTMLDivElement>();
    
    this.state = {
      mounted: false,
      isHovered: false,
      isAnimating: false,
      wasSeen: false,
      isLoading: false,
      error: null,
      isMarkingAsRead: false,
      isDeleting: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.initializeNotification();
  }

  /**
   * Component did update lifecycle
   * @param {INotificationCardContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: INotificationCardContainerProps): void {
    const { notification } = this.props;
    const { notification: prevNotification } = prevProps;

    if (notification.id !== prevNotification.id) {
      this.initializeNotification();
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Initialize notification state
   */
  private initializeNotification = async (): Promise<void> => {
    const { notification, onCheckWasSeen } = this.props;

    this.setState({ isLoading: true, error: null });

    try {
      let wasSeen = false;
      
      // Check if notification was seen if handler provided
      if (onCheckWasSeen) {
        wasSeen = await onCheckWasSeen(notification.id);
      }

      this.setState({ 
        wasSeen, 
        isLoading: false,
        isAnimating: true
      });

      // Stop animation after delay
      setTimeout(() => {
        this.setState({ isAnimating: false });
      }, 300);

    } catch (error) {
      this.setState({ 
        isLoading: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    if (this.hoverTimer) {
      clearTimeout(this.hoverTimer);
      this.hoverTimer = null;
    }
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = async (): Promise<void> => {
    const { notification, onNotificationClick, onMarkAsRead, autoMarkAsRead } = this.props;
    const { isMarkingAsRead } = this.state;

    if (isMarkingAsRead) {
      return;
    }

    try {
      // Handle notification click if handler provided
      if (onNotificationClick) {
        await onNotificationClick(notification);
      }

      // Auto-mark as read if enabled and notification is unread
      if (autoMarkAsRead && !notification.read && onMarkAsRead) {
        await this.markAsRead();
      }

    } catch (error) {
      this.setState({ error: error as Error });
    }
  };

  /**
   * Handle mark as read action
   */
  private handleMarkAsRead = async (): Promise<void> => {
    await this.markAsRead();
  };

  /**
   * Mark notification as read
   */
  private markAsRead = async (): Promise<void> => {
    const { notification, onMarkAsRead } = this.props;
    const { isMarkingAsRead } = this.state;

    if (!onMarkAsRead || isMarkingAsRead || notification.read) {
      return;
    }

    this.setState({ isMarkingAsRead: true, error: null });

    try {
      await onMarkAsRead(notification.id);
      
      this.setState({ 
        isMarkingAsRead: false,
        wasSeen: true
      });

    } catch (error) {
      this.setState({ 
        isMarkingAsRead: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle delete action
   */
  private handleDelete = async (): Promise<void> => {
    const { notification, onDeleteNotification } = this.props;
    const { isDeleting } = this.state;

    if (!onDeleteNotification || isDeleting) {
      return;
    }

    this.setState({ isDeleting: true, error: null });

    try {
      await onDeleteNotification(notification.id);
      
      // Component will be unmounted by parent after successful delete
      
    } catch (error) {
      this.setState({ 
        isDeleting: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { notification, onHoverChange } = this.props;

    // Clear existing timer
    if (this.hoverTimer) {
      clearTimeout(this.hoverTimer);
      this.hoverTimer = null;
    }

    this.setState({ isHovered: true });

    // Notify parent of hover state change
    if (onHoverChange) {
      onHoverChange(notification.id, true);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { notification, onHoverChange } = this.props;

    // Delay hover state change to allow clicking on actions
    this.hoverTimer = setTimeout(() => {
      this.setState({ isHovered: false });
      
      // Notify parent of hover state change
      if (onHoverChange) {
        onHoverChange(notification.id, false);
      }
    }, 200);
  };

  /**
   * Set notification ref callback
   */
  private handleNotificationRef = (ref: HTMLDivElement | null): void => {
    this.notificationRef.current = ref;
  };

  /**
   * Get current loading state
   */
  public isLoading = (): boolean => {
    return this.state.isLoading || this.state.isMarkingAsRead || this.state.isDeleting;
  };

  /**
   * Get current error state
   */
  public getError = (): Error | null => {
    return this.state.error;
  };

  /**
   * Get current hover state
   */
  public isHovered = (): boolean => {
    return this.state.isHovered;
  };

  /**
   * Get current was seen state
   */
  public wasSeen = (): boolean => {
    return this.state.wasSeen;
  };

  /**
   * Manually mark as read
   */
  public markAsReadManual = (): Promise<void> => {
    return this.markAsRead();
  };

  /**
   * Render NotificationCard container
   */
  override render(): ReactNode {
    const { theme, testId, className, onNotificationClick, onMarkAsRead, onDeleteNotification, onCheckWasSeen, autoMarkAsRead, onHoverChange, ...notificationCardProps } = this.props;
    const { mounted, isHovered, isAnimating, wasSeen, isLoading, error } = this.state;

    if (!theme) {
      throw new Error('NotificationCardContainer component requires a theme prop');
    }

    return (
      <NotificationCard
        {...notificationCardProps}
        theme={theme}
        testId={testId}
        className={className}
        mounted={mounted}
        isHovered={isHovered}
        isAnimating={isAnimating}
        wasSeen={wasSeen}
        isLoading={isLoading}
        error={error}
        onNotificationRef={this.handleNotificationRef}
        onClick={this.handleNotificationClick}
        onMarkAsRead={this.handleMarkAsRead}
        onDelete={this.handleDelete}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
      />
    );
  }
}

export default NotificationCardContainer;
