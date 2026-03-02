import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import NotificationItem from '../../../atoms/notification/NotificationItem/NotificationItem';
import type { INotificationItemData } from '../../../atoms/notification/NotificationItem/interfaces/INotificationItem';
import type { INotificationListProps } from './interfaces/INotificationList';
// Import atoms for atomic composition
import Button from '../../../atoms/Button';
import Text from '../../../atoms/Text';
import Container from '../../../atoms/Container';

/**
 * Notification List State
 */
interface INotificationListState {
  isScrolled?: boolean;
}

/**
 * Notification List Molecule
 * 
 * Scrollable container for notification items with loading and empty states.
 * Extracted from EnterpriseNotificationCenter for reusability.
 */
export class NotificationList extends PureComponent<INotificationListProps, INotificationListState> {
  static displayName = 'NotificationList';

  static defaultProps: Partial<INotificationListProps> = {
    loading: false,
    error: null,
    emptyMessage: 'No notifications',
    className: '',
    testId: 'notification-list'
  };

  constructor(props: INotificationListProps) {
    super(props);
    this.state = {
      isScrolled: false
    };
  }

  /**
   * Handle scroll event
   */
  private handleScroll = (e: React.UIEvent<HTMLDivElement>): void => {
    const target = e.target as HTMLDivElement;
    const isScrolled = target.scrollTop > 0;

    if (isScrolled !== this.state.isScrolled) {
      this.setState({ isScrolled });
    }
  };

  /**
   * Get list container styles
   */
  private getListStyles = (): string => {
    const { theme, maxHeight, className } = this.props;
    const { isScrolled } = this.state;

    const maxHeightStyle = maxHeight ? `max-height: ${typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight};` : '';

    return `
      overflow-y: auto;
      overflow-x: hidden;
      ${maxHeightStyle}
      background-color: ${theme.colors.background.primary};
      ${isScrolled ? `border-top: 1px solid ${theme.colors.border.light};` : ''}
    ${className ? ` ${className}` : ''}`;
  };

  /**
   * Get loading styles
   */
  private getLoadingStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      gap: ${theme.spacing.md};
    `;
  };

  /**
   * Get error styles
   */
  private getErrorStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      gap: ${theme.spacing.md};
      color: ${theme.colors.semantic.error};
    `;
  };

  /**
   * Get empty state styles
   */
  private getEmptyStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      gap: ${theme.spacing.md};
      color: ${theme.colors.text.tertiary};
    `;
  };

  /**
   * Get spinner styles
   */
  private getSpinnerStyles = (): string => {
    return `
      width: 24px;
      height: 24px;
      border: 2px solid #e0e0e0;
      border-top: 2px solid #1976d2;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={this.getLoadingStyles()}>
        <div className={this.getSpinnerStyles()} />
        <Text variant="body2" style={{ fontFamily: 'system-ui, sans-serif', fontSize: theme.typography.fontSize.sm }}>
          Loading notifications...
        </Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (): ReactNode => {
    const { error, theme } = this.props;

    if (!error) {
      return null;
    }

    return (
      <Container variant="default" className={this.getErrorStyles()}>
        <Text variant="body1" style={{ fontSize: '24px' }}>⚠️</Text>
        <Text variant="body2" style={{ fontFamily: 'system-ui, sans-serif', fontSize: theme.typography.fontSize.sm }}>
          Error loading notifications: {error.message}
        </Text>
      </Container>
    );
  };

  /**
   * Render empty state
   */
  private renderEmpty = (): ReactNode => {
    const { emptyMessage, theme } = this.props;

    return (
      <Container variant="default" className={this.getEmptyStyles()}>
        <Text variant="body1" style={{ fontSize: '32px' }}>📭</Text>
        <Text variant="body2" style={{ fontFamily: 'system-ui, sans-serif', fontSize: theme.typography.fontSize.sm }}>
          {emptyMessage}
        </Text>
      </Container>
    );
  };

  /**
   * Render notification items
   */
  private renderNotifications = (): ReactNode => {
    const { notifications, theme, onNotificationClick, onMarkAsRead, onDismiss } = this.props;

    return (
      <Container variant="default">
        {notifications.map((notification, index) => (
          <NotificationItem
            key={notification.id || index}
            notification={notification}
            theme={theme}
            onClick={onNotificationClick}
            onMarkAsRead={onMarkAsRead}
            onDismiss={onDismiss}
          />
        ))}
      </Container>
    );
  };

  /**
   * Main render method
   */
  public render(): ReactNode {
    const { notifications, loading, error, testId } = this.props;

    return (
      <div
        className={this.getListStyles()}
        onScroll={this.handleScroll}
        data-testid={testId}
      >
        {loading ? (
          this.renderLoading()
        ) : error ? (
          this.renderError()
        ) : notifications.length === 0 ? (
          this.renderEmpty()
        ) : (
          this.renderNotifications()
        )}
      </div>
    );
  }
}

export default NotificationList;
