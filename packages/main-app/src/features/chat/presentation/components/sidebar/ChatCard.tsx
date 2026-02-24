/**
 * ChatCard Component - Enterprise Business Logic Container
 * 
 * Business logic container for chat card functionality that orchestrates
 * the pure UI chat card components with chat services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all chat card business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles chat card flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IChatCardProps,
  IChatCardState,
  IChatData
} from '../interfaces/IChatCard';
import { createChatCardStyles } from '../styles/ChatCard.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * ChatCard class component with enterprise patterns
 * 
 * This component contains ALL business logic for chat cards:
 * - Service integration and chat card calls
 * - State management for chat card flow
 * - Error handling and validation
 * - Mock chat card for development
 */
class ChatCard extends PureComponent<IChatCardProps, IChatCardState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IChatCardProps> = {
    showHeader: true,
    showActions: true,
    layout: 'default',
    className: '',
    testId: 'chat-card'
  };

  /**
   * Constructor with proper initialization
   * @param {IChatCardProps} props - Component props
   */
  constructor(props: IChatCardProps) {
    super(props);

    this.state = {
      chat: props.chat || null,
      isLoading: false,
      isError: false,
      error: null,
      isOnline: false,
      unreadCount: 0,
      lastMessage: null
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
    this.handleMarkAsRead = this.handleMarkAsRead.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load chat data
    this.loadChatData();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IChatCardProps): void {
    // Handle prop changes
    if (prevProps.chat !== this.props.chat) {
      this.setState({ chat: this.props.chat }, () => {
        this.loadChatData();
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
      throw new Error('ChatCard: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads chat data from service or mock
   */
  private loadChatData = async (): Promise<void> => {
    const { chat, chatService } = this.props;

    if (!chat) return;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load chat data
      let chatData: any;

      if (chatService) {
        chatData = await chatService.getChat(chat.id);
      } else {
        // Mock chat data for development
        chatData = await this.mockChatData(chat);
      }

      // Update state
      this.setState({
        chat: chatData,
        isOnline: chatData.isOnline || false,
        unreadCount: chatData.unreadCount || 0,
        lastMessage: chatData.lastMessage || null,
        isLoading: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load chat data';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles card click
   */
  private handleClick = (): void => {
    const { chat, onClick } = this.props;

    if (!chat) return;

    // Mark as read if unread
    if (this.state.unreadCount > 0) {
      this.handleMarkAsRead();
    }

    // Notify parent
    if (onClick) {
      onClick(chat.id);
    }
  };

  /**
   * Handles marking chat as read
   */
  private handleMarkAsRead = async (): Promise<void> => {
    const { chat, chatService, onMarkAsRead } = this.props;

    if (!chat) return;

    try {
      if (chatService) {
        await chatService.markAsRead(chat.id);
      } else {
        // Mock mark as read for development
        this.mockMarkAsRead(chat.id);
      }

      // Update local state
      this.setState({ unreadCount: 0 });

      // Notify parent
      if (onMarkAsRead) {
        onMarkAsRead(chat.id);
      }

    } catch (error) {
      console.error('Failed to mark chat as read:', error);
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadChatData();
  };

  /**
   * Mock chat data for development
   * @param {IChatData} chat - Chat data to enhance
   * @returns {Promise<IChatData>} Promise that resolves with enhanced chat data
   */
  private mockChatData = async (chat: IChatData): Promise<IChatData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      ...chat,
      isOnline: Math.random() > 0.5,
      unreadCount: Math.floor(Math.random() * 10),
      lastMessage: {
        id: `msg-${Date.now()}`,
        content: 'This is a sample message',
        timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        sender: {
          id: 'user-1',
          name: 'Sample User',
          avatar: 'https://i.pravatar.cc/150?u=sample'
        },
        isRead: false
      }
    };
  };

  /**
   * Mock mark as read for development
   * @param {string} chatId - Chat ID
   */
  private mockMarkAsRead = (chatId: string): void => {
    console.log(`Mock mark chat as read: ${chatId}`);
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
    const { chat, isOnline, unreadCount } = this.state;

    if (!showHeader || !chat) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: chat.avatar
              ? `url(${chat.avatar}) center/cover`
              : theme.colors.background.secondary,
            flexShrink: 0
          }} />
          <div>
            <Text variant="h4" size="sm" weight="medium">
              {chat.name || 'Unknown Chat'}
            </Text>
            <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.xs }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: isOnline
                  ? theme.colors.semantic.success
                  : theme.colors.text.secondary,
                flexShrink: 0
              }} />
              <Text variant="caption" color="secondary">
                {isOnline ? 'Online' : 'Offline'}
              </Text>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm }}>
          {unreadCount > 0 && (
            <div style={{
              padding: theme.spacing.xs,
              background: theme.colors.brand['500'],
              color: theme.colors.text.inverse,
              borderRadius: theme.radius.sm,
              fontSize: theme.typography.fontSize.xs,
              fontWeight: 'bold'
            }}>
              {unreadCount}
            </div>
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
    const { chat, lastMessage } = this.state;

    if (!chat) return null;

    return (
      <Container variant="default" style={{ padding: theme.spacing.md }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.sm }}>
          {lastMessage && (
            <div style={{
              padding: theme.spacing.sm,
              background: theme.colors.background.secondary,
              borderRadius: theme.radius.md,
              border: `1px solid ${theme.colors.border.light}`
            }}>
              <Text variant="body2" style={{ marginBottom: theme.spacing.xs }}>
                {lastMessage.content}
              </Text>
              <Text variant="caption" color="secondary">
                {new Date(lastMessage.timestamp || '').toLocaleDateString()}
              </Text>
            </div>
          )}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Text variant="caption" color="secondary">
              {chat.participants?.length || 0} participants
            </Text>
            <Text variant="caption" color="secondary">
              {chat.createdAt && `Created ${new Date(chat.createdAt).toLocaleDateString()}`}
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

    if (!showActions) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'center'
      }}>
        <button
          style={{
            padding: theme.spacing.sm,
            background: 'transparent',
            color: theme.colors.text.secondary,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          View Details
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
    const { chat, isLoading, isError } = this.state;

    const containerStyles = createChatCardStyles({ theme });

    if (!chat) {
      return (
        <div className={cx(containerStyles, className)} data-testid={testId}>
          <Container variant="default" style={{
            padding: theme.spacing.lg,
            textAlign: 'center'
          }}>
            <Text variant="body2" color="secondary">
              No chat data available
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

export default ChatCard;
