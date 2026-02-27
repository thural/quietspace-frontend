/**
 * Chat Panel Component - Pure UI Component
 * 
 * Pure chat panel component that renders UI without internal state management.
 * All business logic is handled by ChatPanelContainer.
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
 * Chat interface
 */
export interface IChat {
  /** Chat ID */
  id: string;
  /** Chat name */
  name: string;
  /** Chat type */
  type: 'direct' | 'group';
  /** Participants */
  participants: IChatUser[];
  /** Last message */
  lastMessage?: IChatMessage;
  /** Created at */
  createdAt: string;
  /** Updated at */
  updatedAt: string;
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
 * Performance summary interface
 */
export interface IPerformanceSummary {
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
 * Chat Panel component props interface
 */
export interface IChatPanelProps {
  /** Current chat */
  chat: IChat;
  /** Array of messages */
  messages: IChatMessage[];
  /** Current user */
  currentUser: IChatUser;
  /** Online users */
  onlineUsers: IChatUser[];
  /** Typing users */
  typingUsers: IChatUser[];
  /** Performance summary */
  performanceSummary?: IPerformanceSummary;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Is loading */
  isLoading?: boolean;
  /** Show analytics */
  showAnalytics?: boolean;
  /** Recipient */
  recipient?: IChatUser;
  /** Message send handler */
  onMessageSend?: (content: string) => Promise<void>;
  /** User select handler */
  onUserSelect?: (userId: string) => void;
  /** Toggle analytics handler */
  onToggleAnalytics?: () => void;
  /** Panel variant */
  variant?: 'default' | 'compact' | 'fullscreen';
}

/**
 * Chat Panel Pure Component
 * 
 * Renders a chat panel without internal state management.
 * All business logic is handled by container component.
 */
export class ChatPanel extends PureComponent<IChatPanelProps> {
  static displayName = 'ChatPanel';

  static defaultProps: Partial<IChatPanelProps> = {
    isLoading: false,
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
   * Handle toggle analytics
   */
  private handleToggleAnalytics = (): void => {
    const { onToggleAnalytics } = this.props;
    if (onToggleAnalytics) {
      onToggleAnalytics();
    }
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  /**
   * Render chat headline
   */
  private renderHeadline = (): ReactNode => {
    const { chat, recipient, theme, showAnalytics = false } = this.props;
    
    const headlineStyles = css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: ${theme.spacing.md};
      border-bottom: 1px solid ${theme.colors.border.light};
      background: ${theme.colors.background.primary};
    `;

    const chatInfoStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    `;

    const chatNameStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin: 0;
    `;

    const recipientInfoStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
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

    return (
      <div className={headlineStyles}>
        <div className={chatInfoStyles}>
          <h3 className={chatNameStyles}>
            {recipient ? recipient.name : chat.name}
          </h3>
          {recipient && (
            <div className={recipientInfoStyles}>
              {recipient.status}
            </div>
          )}
        </div>
        
        <button className={buttonStyles} onClick={this.handleToggleAnalytics}>
          📊 {showAnalytics ? 'Hide' : 'Show'} Analytics
        </button>
      </div>
    );
  };

  /**
   * Render messages list
   */
  private renderMessagesList = (): ReactNode => {
    const { messages, currentUser, theme } = this.props;
    
    const messagesListStyles = css`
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
      <div className={messagesListStyles}>
        {messages.map((message) => (
          <div
            key={message.id}
            className={cx(messageStyles, message.isOwn && ownMessageStyles)}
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
   * Render message input
   */
  private renderMessageInput = (): ReactNode => {
    const { typingUsers, theme } = this.props;
    
    const inputAreaStyles = css`
      padding: ${theme.spacing.md};
      border-top: 1px solid ${theme.colors.border.light};
      background: ${theme.colors.background.secondary};
    `;

    const inputWrapperStyles = css`
      display: flex;
      gap: ${theme.spacing.sm};
      align-items: center;
    `;

    const inputStyles = css`
      flex: 1;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      
      &:focus {
        outline: none;
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
      }
    `;

    const sendButtonStyles = css`
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: none;
      border-radius: ${theme.radius.md};
      cursor: pointer;
      font-weight: ${theme.typography.fontWeight.medium};
      transition: background ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        background: ${theme.colors.brand[600]};
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `;

    const typingIndicatorStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
      margin-top: ${theme.spacing.xs};
    `;

    return (
      <div className={inputAreaStyles}>
        <div className={inputWrapperStyles}>
          <input
            type="text"
            className={inputStyles}
            placeholder="Type a message..."
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                this.handleMessageSend(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
          />
          <button
            className={sendButtonStyles}
            onClick={() => {
              const input = document.querySelector(`.${inputStyles}`) as HTMLInputElement;
              if (input && input.value.trim()) {
                this.handleMessageSend(input.value);
                input.value = '';
              }
            }}
          >
            Send
          </button>
        </div>
        
        {typingUsers.length > 0 && (
          <div className={typingIndicatorStyles}>
            {typingUsers.map(user => user.name).join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...
          </div>
        )}
      </div>
    );
  };

  /**
   * Render analytics panel
   */
  private renderAnalyticsPanel = (): ReactNode => {
    const { performanceSummary, theme, showAnalytics = false } = this.props;
    
    if (!showAnalytics || !performanceSummary) return null;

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
          <h3 className={titleStyles}>Chat Analytics</h3>
          <button onClick={this.handleToggleAnalytics}>✕</button>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Total Messages</div>
          <div className={metricValueStyles}>{performanceSummary.totalMessages}</div>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Active Users</div>
          <div className={metricValueStyles}>{performanceSummary.activeUsers}</div>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Avg Response Time</div>
          <div className={metricValueStyles}>{performanceSummary.averageResponseTime}ms</div>
        </div>
        
        <div className={metricStyles}>
          <div className={metricLabelStyles}>Error Rate</div>
          <div className={metricValueStyles}>{(performanceSummary.errorRate * 100).toFixed(1)}%</div>
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      chat,
      theme,
      className,
      testId,
      variant = 'default',
      isLoading = false,
      showAnalytics = false
    } = this.props;

    if (!theme) {
      throw new Error('ChatPanel component requires a theme prop');
    }

    const panelStyles = css`
      display: flex;
      flex-direction: column;
      height: 100%;
      background: ${theme.colors.background.primary};
      position: relative;
      ${variant === 'fullscreen' ? css`
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
      ` : ''}
    `;

    const loadingStyles = css`
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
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
      <div className={cx(panelStyles, className)} data-testid={testId}>
        {this.renderHeadline()}
        {this.renderMessagesList()}
        {this.renderMessageInput()}
        {this.renderAnalyticsPanel()}
      </div>
    );
  }
}
