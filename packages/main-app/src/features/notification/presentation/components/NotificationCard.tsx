/**
 * NotificationCard Component - Enterprise Business Logic Container
 * 
 * Business logic container for notification card functionality that orchestrates
 * the pure UI notification card components with notification services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all notification card business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles notification card flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  INotificationCardProps,
  INotificationCardState,
  INotificationData
} from '../interfaces/INotificationCard';
import { createNotificationCardStyles } from '../styles/NotificationCard.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * NotificationCard class component with enterprise patterns
 * 
 * This component contains ALL business logic for notification cards:
 * - Service integration and notification card calls
 * - State management for notification card flow
 * - Error handling and validation
 * - Mock notification card for development
 */
class NotificationCard extends PureComponent<INotificationCardProps, INotificationCardState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<INotificationCardProps> = {
    showHeader: true,
    showActions: true,
    layout: 'default',
    className: '',
    testId: 'notification-card'
  };

  /**
   * Constructor with proper initialization
   * @param {INotificationCardProps} props - Component props
   */
  constructor(props: INotificationCardProps) {
    super(props);

    this.state = {
      notification: props.notification || null,
      isLoading: false,
      isError: false,
      error: null,
      isSeen: false,
      isProcessing: false
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
    this.handleMarkAsRead = this.handleMarkAsRead.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Check if notification is already seen
    this.checkNotificationSeen();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: INotificationCardProps): void {
    // Handle prop changes
    if (prevProps.notification !== this.props.notification) {
      this.setState({ notification: this.props.notification }, () => {
        this.checkNotificationSeen();
      });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('NotificationCard: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Checks if notification is already seen
   */
  private checkNotificationSeen = (): void => {
    const { notification } = this.state;

    if (notification && notification.isRead) {
      this.setState({ isSeen: true });
    }
  };

  /**
   * Handles card click
   */
  private handleClick = (): void => {
    const { notification, onClick } = this.props;

    if (!notification) return;

    // Mark as read if not already seen
    if (!this.state.isSeen) {
      this.handleMarkAsRead();
    }

    // Notify parent
    if (onClick) {
      onClick(notification.id);
    }
  };

  /**
   * Handles marking notification as read
   */
  private handleMarkAsRead = async (): Promise<void> => {
    const { notification, notificationService, onMarkAsRead } = this.props;
    const { isProcessing } = this.state;

    if (!notification || isProcessing) return;

    this.setState({ isProcessing: true, isError: false, error: null });

    try {
      if (notificationService) {
        await notificationService.markAsRead(notification.id);
      } else {
        // Mock mark as read for development
        this.mockMarkAsRead(notification.id);
      }

      // Update local state
      this.setState({ isSeen: true, isProcessing: false });

      // Notify parent
      if (onMarkAsRead) {
        onMarkAsRead(notification.id);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to mark notification as read';
      this.setState({
        isProcessing: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles notification deletion
   */
  private handleDelete = async (): Promise<void> => {
    const { notification, notificationService, onDelete } = this.props;
    const { isProcessing } = this.state;

    if (!notification || isProcessing) return;

    this.setState({ isProcessing: true, isError: false, error: null });

    try {
      if (notificationService) {
        await notificationService.deleteNotification(notification.id);
      } else {
        // Mock delete for development
        this.mockDeleteNotification(notification.id);
      }

      // Notify parent
      if (onDelete) {
        onDelete(notification.id);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete notification';
      this.setState({
        isProcessing: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.setState({ isError: false, error: null, isProcessing: false });
  };

  /**
   * Mock mark as read for development
   * @param {string} notificationId - Notification ID
   */
  private mockMarkAsRead = (notificationId: string): void => {
    console.log(`Mock mark notification as read: ${notificationId}`);
  };

  /**
   * Mock delete notification for development
   * @param {string} notificationId - Notification ID
   */
  private mockDeleteNotification = (notificationId: string): void => {
    console.log(`Mock delete notification: ${notificationId}`);
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '120px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;
    const { error } = this.state;

    return (
      <div style={{
        padding: theme.spacing.sm,
        background: theme.colors.semantic.error,
        color: theme.colors.text.inverse,
        borderRadius: theme.radius.md,
        textAlign: 'center'
      }}>
        <Text variant="body2">
          {error || 'An error occurred'}
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            marginTop: theme.spacing.xs,
            padding: theme.spacing.xs,
            background: 'transparent',
            color: theme.colors.text.inverse,
            border: `1px solid ${theme.colors.text.inverse}`,
            borderRadius: theme.radius.sm,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.xs
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, showHeader } = this.props;
    const { notification } = this.state;

    if (!showHeader || !notification) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text variant="h4" size="sm" weight="medium">
          {notification.title}
        </Text>
        <div style={{ display: 'flex', gap: theme.spacing.xs }}>
          <Text variant="caption" color="secondary">
            {new Date(notification.timestamp || '').toLocaleDateString()}
          </Text>
          {!this.state.isSeen && (
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: theme.colors.brand['500'],
              flexShrink: 0
            }} />
          )}
        </div>
      </Container>
    );
  }

  /**
   * Renders content section
   * @returns {ReactNode} Content component
   */
  private renderContent(): ReactNode {
    const { theme } = this.props;
    const { notification } = this.state;

    if (!notification) return null;

    return (
      <Container variant="default" style={{ padding: theme.spacing.md }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.md }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: notification.actor?.avatar
              ? `url(${notification.actor.avatar}) center/cover`
              : theme.colors.background.secondary,
            flexShrink: 0
          }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <Text variant="body2" style={{ marginBottom: theme.spacing.sm }}>
              {notification.message}
            </Text>
            <Text variant="caption" color="secondary">
              {notification.actor?.name}
            </Text>
          </div>
        </div>
      </Container>
    );
  }

  /**
   * Renders actions section
   * @returns {ReactNode} Actions component
   */
  private renderActions(): ReactNode {
    const { theme, showActions } = this.props;
    const { isProcessing } = this.state;

    if (!showActions) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'flex-end',
        gap: theme.spacing.sm
      }}>
        <button
          onClick={this.handleDelete}
          disabled={isProcessing}
          style={{
            padding: theme.spacing.sm,
            background: isProcessing
              ? theme.colors.text.secondary
              : theme.colors.semantic.error,
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          {isProcessing ? 'Deleting...' : 'Delete'}
        </button>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { notification, isLoading, isError } = this.state;

    const containerStyles = createNotificationCardStyles({ theme });

    if (!notification) {
      return (
        <div className={cx(containerStyles, className)} data-testid={testId}>
          <Container variant="default" style={{
            padding: theme.spacing.lg,
            textAlign: 'center'
          }}>
            <Text variant="body2" color="secondary">
              No notification data available
            </Text>
          </Container>
        </div>
      );
    }

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div
        className={cx(containerStyles, className)}
        data-testid={testId}
        onClick={this.handleClick}
        style={{ cursor: 'pointer' }}
      >
        {this.renderHeader()}
        {this.renderContent()}
        {this.renderActions()}
        {children}
      </div>
    );
  }
}

export default NotificationCard;
