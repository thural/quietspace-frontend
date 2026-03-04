/**
 * Message List Component - Pure UI Component
 * 
 * Pure message list component that renders UI without internal state management.
 * All business logic is handled by MessageListContainer.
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
export interface IMessage {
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
export interface IUser {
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
 * Message List component props interface
 */
export interface IMessageListProps {
  /** Array of messages */
  messages: IMessage[];
  /** Current user ID */
  currentUserId: string;
  /** Online users */
  onlineUsers?: IUser[];
  /** Typing users */
  typingUsers?: IUser[];
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Is loading */
  isLoading?: boolean;
  /** Has more messages */
  hasMore?: boolean;
  /** Load more handler */
  onLoadMore?: () => void;
  /** Message click handler */
  onMessageClick?: (message: IMessage) => void;
  /** User click handler */
  onUserClick?: (user: IUser) => void;
  /** List variant */
  variant?: 'default' | 'compact' | 'detailed';
}

/**
 * Message List Pure Component
 * 
 * Renders a list of messages without internal state management.
 * All business logic is handled by container component.
 */
export class MessageList extends PureComponent<IMessageListProps> {
  static displayName = 'MessageList';

  static defaultProps: Partial<IMessageListProps> = {
    isLoading: false,
    hasMore: false,
    variant: 'default'
  };

  private listRef: React.RefObject<HTMLDivElement>;
  private scrollTimeout: NodeJS.Timeout | null = null;

  constructor(props: IMessageListProps) {
    super(props);
    this.listRef = React.createRef();
  }

  /**
   * Handle scroll to bottom
   */
  private scrollToBottom = (): void => {
    if (this.listRef.current) {
      this.listRef.current.scrollTop = this.listRef.current.scrollHeight;
    }
  };

  /**
   * Handle scroll with debouncing
   */
  private handleScroll = (): void => {
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }

    this.scrollTimeout = setTimeout(() => {
      const { hasMore, onLoadMore } = this.props;
      const listElement = this.listRef.current;

      if (listElement && hasMore && onLoadMore) {
        const { scrollTop, scrollHeight, clientHeight } = listElement;
        const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;

        if (isNearBottom) {
          onLoadMore();
        }
      }
    }, 100);
  };

  /**
   * Handle message click
   */
  private handleMessageClick = (message: IMessage): void => {
    const { onMessageClick } = this.props;
    if (onMessageClick) {
      onMessageClick(message);
    }
  };

  /**
   * Handle user click
   */
  private handleUserClick = (user: IUser): void => {
    const { onUserClick } = this.props;
    if (onUserClick) {
      onUserClick(user);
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
   * Render message bubble
   */
  private renderMessageBubble = (message: IMessage): ReactNode => {
    const { theme, currentUserId } = this.props;
    const isOwn = message.senderId === currentUserId;

    const messageStyles = css`
      display: flex;
      margin-bottom: ${theme.spacing.md};
      align-items: flex-start;
      ${isOwn ? css`
        flex-direction: row-reverse;
        align-items: flex-end;
      ` : ''}
    `;

    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${theme.colors.border.light};
      margin: ${isOwn ? `0 0 0 ${theme.spacing.sm}` : `0 ${theme.spacing.sm} 0 0`};
    `;

    const bubbleStyles = css`
      max-width: 70%;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border-radius: ${theme.radius.lg};
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
      word-wrap: break-word;
      position: relative;
    `;

    const ownBubbleStyles = css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    `;

    const contentStyles = css`
      margin-bottom: ${theme.spacing.xs};
      line-height: ${theme.typography.lineHeight.normal};
    `;

    const metaStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.xs};
    `;

    const statusStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      opacity: 0.7;
    `;

    return (
      <div className={messageStyles}>
        {!isOwn && message.senderAvatar && (
          <img
            className={avatarStyles}
            src={message.senderAvatar}
            alt={message.senderName}
            onClick={() => this.handleUserClick({
              id: message.senderId,
              name: message.senderName,
              avatar: message.senderAvatar,
              status: 'online'
            })}
          />
        )}

        <div className={cx(bubbleStyles, isOwn && ownBubbleStyles)}>
          <div className={contentStyles}>
            {!isOwn && (
              <div style={{
                fontWeight: theme.typography.fontWeight.medium,
                marginBottom: theme.spacing.xs,
                fontSize: theme.typography.fontSize.sm
              }}>
                {message.senderName}
              </div>
            )}
            {message.content}
          </div>
          
          <div className={metaStyles}>
            <span>{this.formatTimestamp(message.timestamp)}</span>
            {isOwn && (
              <span className={statusStyles}>
                {message.status === 'sending' && '⏳'}
                {message.status === 'sent' && '✓'}
                {message.status === 'delivered' && '✓✓'}
                {message.status === 'read' && '✓✓'}
                {message.status === 'failed' && '✗'}
              </span>
            )}
          </div>
        </div>

        {isOwn && message.senderAvatar && (
          <img
            className={avatarStyles}
            src={message.senderAvatar}
            alt={message.senderName}
          />
        )}
      </div>
    );
  };

  /**
   * Render typing indicator
   */
  private renderTypingIndicator = (): ReactNode => {
    const { typingUsers = [], theme } = this.props;
    
    if (typingUsers.length === 0) return null;

    const typingStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.md};
      margin-bottom: ${theme.spacing.md};
    `;

    const typingTextStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      font-style: italic;
    `;

    const typingDotsStyles = css`
      display: flex;
      gap: 2px;
    `;

    const dotStyles = css`
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: ${theme.colors.text.tertiary};
      animation: typing 1.4s infinite ease-in-out;
      
      &:nth-child(1) { animation-delay: 0s; }
      &:nth-child(2) { animation-delay: 0.2s; }
      &:nth-child(3) { animation-delay: 0.4s; }
    `;

    return (
      <div className={typingStyles}>
        <div className={typingTextStyles}>
          {typingUsers.map(user => user.name).join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing
        </div>
        <div className={typingDotsStyles}>
          <div className={dotStyles} />
          <div className={dotStyles} />
          <div className={dotStyles} />
        </div>
      </div>
    );
  };

  /**
   * Render load more button
   */
  private renderLoadMore = (): ReactNode => {
    const { hasMore, isLoading, theme } = this.props;
    
    if (!hasMore || isLoading) return null;

    const loadMoreStyles = css`
      display: flex;
      justify-content: center;
      padding: ${theme.spacing.md};
    `;

    const buttonStyles = css`
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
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
    `;

    return (
      <div className={loadMoreStyles}>
        <button className={buttonStyles}>
          Load More Messages
        </button>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      messages,
      theme,
      className,
      testId,
      variant = 'default',
      isLoading = false,
      hasMore = false,
      typingUsers = []
    } = this.props;

    if (!theme) {
      throw new Error('MessageList component requires a theme prop');
    }

    const listStyles = css`
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      padding: ${theme.spacing.md};
      background: ${theme.colors.background.primary};
      ${variant === 'compact' ? css`
        padding: ${theme.spacing.sm};
      ` : ''}
    `;

    const loadingStyles = css`
      display: flex;
      justify-content: center;
      align-items: center;
      padding: ${theme.spacing.lg};
      color: ${theme.colors.text.secondary};
    `;

    const emptyStyles = css`
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: ${theme.spacing.xl};
      color: ${theme.colors.text.tertiary};
      text-align: center;
    `;

    const emptyIconStyles = css`
      font-size: 48px;
      margin-bottom: ${theme.spacing.md};
      opacity: 0.5;
    `;

    const emptyTextStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      margin-bottom: ${theme.spacing.sm};
    `;

    return (
      <div className={cx(listStyles, className)} data-testid={testId}>
        {isLoading ? (
          <div className={loadingStyles}>
            <div>Loading messages...</div>
          </div>
        ) : messages.length === 0 ? (
          <div className={emptyStyles}>
            <div className={emptyIconStyles}>💬</div>
            <div className={emptyTextStyles}>No messages yet</div>
            <div style={{ fontSize: theme.typography.fontSize.sm }}>
              Start the conversation!
            </div>
          </div>
        ) : (
          <>
            {this.renderLoadMore()}
            {messages.map((message) => (
              <div
                key={message.id}
                onClick={() => this.handleMessageClick(message)}
              >
                {this.renderMessageBubble(message)}
              </div>
            ))}
            {this.renderTypingIndicator()}
          </>
        )}
      </div>
    );
  }
}
