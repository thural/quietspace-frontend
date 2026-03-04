/**
 * Chat Container Component - Pure UI Component
 * 
 * Pure chat container component that renders UI without internal state management.
 * All business logic is handled by ChatContainerContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Message interface
 */
export interface IChatMessage {
  /** Message ID */
  id: string;
  /** Message content */
  content: string;
  /** Sender ID */
  senderId: string;
  /** Sender name */
  senderName: string;
  /** Sender avatar */
  senderAvatar?: string;
  /** Timestamp */
  timestamp: string;
  /** Is from current user */
  isOwn: boolean;
  /** Message type */
  type: 'text' | 'image' | 'file';
  /** Message status */
  status: 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
}

/**
 * User interface
 */
export interface IChatUser {
  /** User ID */
  id: string;
  /** User name */
  name: string;
  /** User avatar */
  avatar?: string;
  /** User status */
  status: 'online' | 'offline' | 'away' | 'busy';
  /** Is typing */
  isTyping?: boolean;
}

/**
 * Chat metrics interface
 */
export interface IChatMetrics {
  /** Total messages */
  totalMessages: number;
  /** Active users */
  activeUsers: number;
  /** Average response time */
  averageResponseTime: number;
  /** Error rate */
  errorRate: number;
}

/**
 * Chat Container component props interface
 */
export interface IChatContainerProps {
  /** Array of messages */
  messages: IChatMessage[];
  /** Array of users */
  users: IChatUser[];
  /** Current user ID */
  currentUserId: string;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Is loading */
  isLoading?: boolean;
  /** Show sidebar */
  showSidebar?: boolean;
  /** Show analytics */
  showAnalytics?: boolean;
  /** Chat metrics */
  metrics?: IChatMetrics;
  /** Message send handler */
  onMessageSend?: (content: string) => Promise<void>;
  /** User select handler */
  onUserSelect?: (userId: string) => void;
  /** Message click handler */
  onMessageClick?: (message: IChatMessage) => void;
  /** Toggle sidebar handler */
  onToggleSidebar?: () => void;
  /** Toggle analytics handler */
  onToggleAnalytics?: () => void;
  /** Refresh handler */
  onRefresh?: () => void;
  /** Container variant */
  variant?: 'default' | 'compact' | 'fullscreen';
}

/**
 * Chat Container Pure Component
 * 
 * Renders a chat container without internal state management.
 * All business logic is handled by container component.
 */
export class ChatContainer extends PureComponent<IChatContainerProps> {
  static displayName = 'ChatContainer';

  static defaultProps: Partial<IChatContainerProps> = {
    isLoading: false,
    showSidebar: true,
    showAnalytics: false,
    variant: 'default'
  };

  /**
   * Handle message send
   */
  private handleMessageSend = async (content: string): Promise<void> => {
    const { onMessageSend } = this.props;
    if (onMessageSend && content.trim()) {
      await onMessageSend(content);
    }
  };

  /**
   * Handle user select
   */
  private handleUserSelect = (userId: string): void => {
    const { onUserSelect } = this.props;
    if (onUserSelect) {
      onUserSelect(userId);
    }
  };

  /**
   * Handle message click
   */
  private handleMessageClick = (message: IChatMessage): void => {
    const { onMessageClick } = this.props;
    if (onMessageClick) {
      onMessageClick(message);
    }
  };

  /**
   * Handle toggle sidebar
   */
  private handleToggleSidebar = (): void => {
    const { onToggleSidebar } = this.props;
    if (onToggleSidebar) {
      onToggleSidebar();
    }
  };

  /**
   * Handle toggle analytics
   */
  private handleToggleAnalytics = (): void => {
    const { onToggleAnalytics } = this.props;
    if (onToggleAnalytics) {
      onToggleAnalytics();
    }
  };

  /**
   * Handle refresh
   */
  private handleRefresh = (): void => {
    const { onRefresh } = this.props;
    if (onRefresh) {
      onRefresh();
    }
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  /**
   * Render header
   */
  private renderHeader = (): ReactNode => {
    const { theme, showSidebar = true, showAnalytics = false } = this.props;
    
    const headerStyles = css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: ${theme.spacing.md};
      border-bottom: 1px solid ${theme.colors.border.light};
      background: ${theme.colors.background.primary};
    `;

    const headerLeftStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    `;

    const headerRightStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    `;

    const titleStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin: 0;
    `;

    const buttonStyles = css`
      background: none;
      border: none;
      color: ${theme.colors.text.secondary};
      cursor: pointer;
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        color: ${theme.colors.brand[600]};
        background: ${theme.colors.background.tertiary};
      }
    `;

    const iconStyles = css`
      font-size: ${theme.typography.fontSize.lg};
    `;

    return (
      <div className={headerStyles}>
        <div className={headerLeftStyles}>
          <button className={buttonStyles} onClick={this.handleToggleSidebar}>
            {showSidebar ? '☰' : '☰'}
          </button>
          <h2 className={titleStyles}>Chat</h2>
        </div>
        
        <div className={headerRightStyles}>
          <button className={buttonStyles} onClick={this.handleToggleAnalytics}>
            📊
          </button>
          <button className={buttonStyles} onClick={this.handleRefresh}>
            🔄
          </button>
        </div>
      </div>
    );
  };

  /**
   * Render sidebar
   */
  private renderSidebar = (): ReactNode => {
    const { users, theme, showSidebar = true } = this.props;
    
    if (!showSidebar) return null;

    const sidebarStyles = css`
      width: 280px;
      height: 100%;
      border-right: 1px solid ${theme.colors.border.light};
      background: ${theme.colors.background.secondary};
      overflow-y: auto;
    `;

    const userListStyles = css`
      padding: ${theme.spacing.md};
    `;

    const userItemStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.md};
      cursor: pointer;
      transition: background ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        background: ${theme.colors.background.tertiary};
      }
    `;

    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${theme.colors.border.light};
    `;

    const userInfoStyles = css`
      flex: 1;
      min-width: 0;
    `;

    const userNameStyles = css`
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      margin: 0;
    `;

    const statusStyles = css`
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-left: ${theme.spacing.xs};
    `;

    const getStatusColor = (status: string) => {
      switch (status) {
        case 'online': return theme.colors.success[500];
        case 'offline': return theme.colors.text.tertiary;
        case 'away': return theme.colors.warning[500];
        case 'busy': return theme.colors.danger[500];
        default: return theme.colors.text.tertiary;
      }
    };

    return (
      <div className={sidebarStyles}>
        <div className={userListStyles}>
          {users.map((user) => (
            <div
              key={user.id}
              className={userItemStyles}
              onClick={() => this.handleUserSelect(user.id)}
            >
              {user.avatar ? (
                <img
                  className={avatarStyles}
                  src={user.avatar}
                  alt={user.name}
                />
              ) : (
                <div className={avatarStyles} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: theme.colors.brand[500],
                  color: theme.colors.text.inverse,
                  fontSize: theme.typography.fontSize.sm
                }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              
              <div className={userInfoStyles}>
                <h4 className={userNameStyles}>{user.name}</h4>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ fontSize: theme.typography.fontSize.xs, color: theme.colors.text.tertiary }}>
                    {user.isTyping ? 'typing...' : user.status}
                  </span>
                  <div
                    className={statusStyles}
                    style={{ background: getStatusColor(user.status) }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render messages area
   */
  private renderMessagesArea = (): ReactNode => {
    const { messages, theme, currentUserId } = this.props;
    
    const messagesStyles = css`
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: ${theme.spacing.md};
      overflow-y: auto;
      background: ${theme.colors.background.primary};
    `;

    const messageStyles = css`
      display: flex;
      margin-bottom: ${theme.spacing.md};
      align-items: flex-start;
      ${css`
        flex-direction: column;
        align-items: flex-end;
      `}
    `;

    const messageBubbleStyles = css`
      max-width: 70%;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border-radius: ${theme.radius.lg};
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
      word-wrap: break-word;
    `;

    const ownMessageStyles = css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    `;

    const messageContentStyles = css`
      margin-bottom: ${theme.spacing.xs};
    `;

    const messageMetaStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: ${theme.spacing.sm};
    `;

    return (
      <div className={messagesStyles}>
        {messages.map((message) => (
          <div
            key={message.id}
            className={cx(messageStyles, message.isOwn && ownMessageStyles)}
            onClick={() => this.handleMessageClick(message)}
          >
            <div className={cx(messageBubbleStyles, message.isOwn && ownMessageStyles)}>
              <div className={messageContentStyles}>
                {message.content}
              </div>
              <div className={messageMetaStyles}>
                <span>{message.senderName}</span>
                <span>{this.formatTimestamp(message.timestamp)}</span>
                <span>{message.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render analytics panel
   */
  private renderAnalyticsPanel = (): ReactNode => {
    const { metrics, theme, showAnalytics = false } = this.props;
    
    if (!showAnalytics || !metrics) return null;

    const analyticsStyles = css`
      position: absolute;
      top: 0;
      right: 0;
      width: 300px;
      height: 100%;
      background: ${theme.colors.background.primary};
      border-left: 1px solid ${theme.colors.border.light};
      padding: ${theme.spacing.md};
      overflow-y: auto;
      z-index: 1000;
    `;

    const analyticsHeaderStyles = css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: ${theme.spacing.md};
    `;

    const titleStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin: 0;
    `;

    const metricStyles = css`
      margin-bottom: ${theme.spacing.md};
      padding: ${theme.spacing.sm};
      background: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.md};
    `;

    const metricLabelStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      margin-bottom: ${theme.spacing.xs};
    `;

    const metricValueStyles = css`
      font-size: ${theme.typography.fontSize.xl};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
    `;

    return (
      <div className={analyticsStyles}>
        <div className={analyticsHeaderStyles}>
          <h3 className={titleStyles}>Analytics</h3>
          <button onClick={this.handleToggleAnalytics}>✕</button>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Total Messages</div>
          <div className={metricValueStyles}>{metrics.totalMessages}</div>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Active Users</div>
          <div className={metricValueStyles}>{metrics.activeUsers}</div>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Avg Response Time</div>
          <div className={metricValueStyles}>{metrics.averageResponseTime}ms</div>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Error Rate</div>
          <div className={metricValueStyles}>{(metrics.errorRate * 100).toFixed(1)}%</div>
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      theme,
      className,
      testId,
      variant = 'default',
      isLoading = false,
      showSidebar = true,
      showAnalytics = false
    } = this.props;

    if (!theme) {
      throw new Error('ChatContainer component requires a theme prop');
    }

    const containerStyles = css`
      display: flex;
      height: 100vh;
      background: ${theme.colors.background.primary};
      ${variant === 'fullscreen' ? css`
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
      ` : ''}
    `;

    const mainContentStyles = css`
      display: flex;
      flex: 1;
      overflow: hidden;
    `;

    const loadingStyles = css`
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: ${theme.colors.background.primary};
    `;

    const loadingTextStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      color: ${theme.colors.text.secondary};
      margin-top: ${theme.spacing.md};
    `;

    if (isLoading) {
      return (
        <div className={loadingStyles}>
          <div>🔄</div>
          <div className={loadingTextStyles}>Loading chat...</div>
        </div>
      );
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        
        <div className={mainContentStyles}>
          {this.renderSidebar()}
          {this.renderMessagesArea()}
        </div>
        
        {this.renderAnalyticsPanel()}
      </div>
    );
  }
}
