/**
 * ChatPanel Component - Enterprise Business Logic Container
 * 
 * Business logic container for chat functionality that orchestrates
 * the pure UI chat components with chat services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all chat business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles chat flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IChatPanelProps,
  IChatPanelState,
  IChatMessage
} from '../interfaces/IChatPanel';
import { createChatPanelStyles } from '../styles/ChatPanel.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * ChatPanel class component with enterprise patterns
 * 
 * This component contains ALL business logic for chat:
 * - Service integration and chat calls
 * - State management for chat flow
 * - Error handling and validation
 * - Mock chat for development
 */
class ChatPanel extends PureComponent<IChatPanelProps, IChatPanelState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IChatPanelProps> = {
    showHeader: true,
    showInput: true,
    showTypingIndicators: true,
    showPresenceBar: true,
    layout: 'default',
    className: '',
    testId: 'chat-panel'
  };

  /**
   * Constructor with proper initialization
   * @param {IChatPanelProps} props - Component props
   */
  constructor(props: IChatPanelProps) {
    super(props);

    this.state = {
      chatId: '',
      messages: [],
      participants: [],
      onlineUsers: [],
      typingUsers: [],
      isLoading: false,
      isError: false,
      error: null,
      currentUser: null,
      recipient: null,
      isTyping: false,
      messageText: '',
      showAnalytics: false
    };

    // Explicit method binding for enterprise patterns
    this.handleSendMessage = this.handleSendMessage.bind(this);
    this.handleTypingStart = this.handleTypingStart.bind(this);
    this.handleTypingStop = this.handleTypingStop.bind(this);
    this.handleMessageSelect = this.handleMessageSelect.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.handleAnalyticsToggle = this.handleAnalyticsToggle.bind(this);
    this.handleMessageTextChange = this.handleMessageTextChange.bind(this);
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
  public override componentDidUpdate(prevProps: IChatPanelProps): void {
    // Handle prop changes
    if (prevProps.chatId !== this.props.chatId) {
      this.loadChatData();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('ChatPanel: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads chat data from service or mock
   */
  private loadChatData = async (): Promise<void> => {
    const { chatId, chatService, onChatLoad } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load chat data
      let chatData: any;

      if (chatService) {
        chatData = await chatService.getChat(chatId);
      } else {
        // Mock chat data for development
        chatData = await this.mockChatData();
      }

      // Update state
      this.setState({
        chatId: chatData.id,
        messages: chatData.messages || [],
        participants: chatData.participants || [],
        onlineUsers: chatData.onlineUsers || [],
        typingUsers: chatData.typingUsers || [],
        currentUser: chatData.currentUser,
        recipient: chatData.recipient,
        isLoading: false
      });

      // Callbacks
      if (onChatLoad) {
        onChatLoad(chatData);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load chat';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles sending a message
   * @param {string} messageText - Message text to send
   */
  private handleSendMessage = async (messageText: string): Promise<void> => {
    const { chatId, chatService, onMessageSent } = this.props;

    if (!messageText.trim()) return;

    try {
      const message: IChatMessage = {
        id: `msg-${Date.now()}`,
        chatId,
        text: messageText,
        senderId: this.state.currentUser?.id,
        senderName: this.state.currentUser?.name,
        timestamp: new Date().toISOString(),
        isRead: false,
        type: 'text'
      };

      if (chatService) {
        await chatService.sendMessage(message);
      } else {
        // Mock send message for development
        this.mockSendMessage(message);
      }

      // Update local state
      this.setState((prevState: IChatPanelState) => ({
        messages: [...prevState.messages, message],
        messageText: ''
      }));

      this.setState((prevState: IChatPanelState) => ({
        onlineUsers: prevState.onlineUsers.map((user: any) => ({ ...user, isTyping: false }))
      }));

      // Notify parent
      if (onMessageSent) {
        onMessageSent(message);
      }

    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  /**
   * Handles typing start
   */
  private handleTypingStart = (): void => {
    const { chatId, chatService } = this.props;

    if (!this.state.isTyping) {
      this.setState({ isTyping: true });

      try {
        if (chatService) {
          await chatService.startTyping(chatId);
        } else {
          // Mock typing for development
          this.mockStartTyping();
        }
      } catch (error) {
        console.error('Failed to start typing:', error);
      }
    }
  };

  /**
   * Handles typing stop
   */
  private handleTypingStop = (): void => {
    const { chatId, chatService } = this.props;

    if (this.state.isTyping) {
      this.setState({ isTyping: false });

      try {
        if (chatService) {
          await chatService.stopTyping(chatId);
        } else {
          // Mock stop typing for development
          this.mockStopTyping();
        }
      } catch (error) {
        console.error('Failed to stop typing:', error);
      }
    }
  };

  /**
   * Handles message selection
   * @param {string} messageId - Message ID
   */
  private handleMessageSelect = (messageId: string): void => {
    // Notify parent of message selection
    if (this.props.onMessageSelect) {
      this.props.onMessageSelect(messageId);
    }
  };

  /**
   * Handles refresh
   */
  private handleRefresh = (): void => {
    this.loadChatData();

    // Notify parent
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadChatData();
  };

  /**
   * Handles analytics toggle
   */
  private handleAnalyticsToggle = (): void => {
    this.setState((prevState: IChatPanelState) => ({
      showAnalytics: !prevState.showAnalytics
    }));

    // Notify parent
    if (this.props.onAnalyticsToggle) {
      this.props.onAnalyticsToggle();
    }
  };

  /**
   * Handles message text changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleMessageTextChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ messageText: event.target.value });

    // Handle typing indicators
    if (event.target.value.length > 0) {
      this.handleTypingStart();
    } else {
      this.handleTypingStop();
    }
  };

  /**
   * Mock chat data for development
   * @returns {Promise<Object>} Mock chat data
   */
  private mockChatData = async (): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const currentUser = {
      id: 'user-1',
      name: 'John Doe',
      avatar: 'https://i.pravatar.cc/150?u=johndoe',
      status: 'online'
    };

    const recipient = {
      id: 'user-2',
      name: 'Alice Smith',
      avatar: 'https://i.pravatar.cc/150?u=alicesmith',
      status: 'online'
    };

    return {
      id: this.props.chatId || 'chat-1',
      participants: [currentUser, recipient],
      onlineUsers: [currentUser, recipient],
      currentUser,
      recipient,
      messages: [
        {
          id: 'msg-1',
          chatId: this.props.chatId || 'chat-1',
          text: 'Hey Alice! How are you doing today?',
          senderId: currentUser.id,
          senderName: currentUser.name,
          timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          isRead: true,
          type: 'text'
        },
        {
          id: 'msg-2',
          chatId: this.props.chatId || 'chat-1',
          text: 'Hi John! I\'m doing great, thanks for asking! How about you?',
          senderId: recipient.id,
          senderName: recipient.name,
          timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
          isRead: true,
          type: 'text'
        },
        {
          id: 'msg-3',
          chatId: this.props.chatId || 'chat-1',
          text: 'I\'m doing well! Just working on some new features.',
          senderId: currentUser.id,
          senderName: currentUser.name,
          timestamp: (new Date(Date.now() - 5 * 60 * 1000)).toISOString(),
          isRead: false,
          type: 'text'
        }
      ],
      typingUsers: [],
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
    };
  };

  /**
   * Mock send message for development
   * @param {IChatMessage} message - Message to send
   */
  private mockSendMessage = (message: IChatMessage): void => {
    console.log(`Mock send message: ${message.text}`);
  };

  /**
   * Mock start typing for development
   */
  private mockStartTyping = (): void => {
    console.log('Mock start typing');
  };

  /**
   * Mock stop typing for development
   */
  private mockStopTyping = (): void => {
    console.log('Mock stop typing');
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
        height: '400px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h3" color="error">
          Chat Error
        </Text>
        <Text variant="body2" color="secondary">
          Failed to load chat. Please try again later.
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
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
    const { theme, showHeader, title } = this.props;
    const { recipient } = this.state;

    if (!showHeader) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text variant="h3" size="lg">
          {title || recipient?.name || 'Chat'}
        </Text>
        <button
          onClick={this.handleAnalyticsToggle}
          style={{
            padding: theme.spacing.sm,
            background: this.state.showAnalytics ? theme.colors.brand['500'] : 'transparent',
            color: this.state.showAnalytics ? theme.colors.text.inverse : theme.colors.text.primary,
            border: this.state.showAnalytics ? 'none' : `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Analytics
        </button>
      </Container>
    );
  }

  /**
   * Renders typing indicators
   * @returns {ReactNode} Typing indicators component
   */
  private renderTypingIndicators(): ReactNode {
    const { theme, showTypingIndicators } = this.props;
    const { typingUsers } = this.state;

    if (!showTypingIndicators || typingUsers.length === 0) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.sm,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.text.secondary
      }}>
        {typingUsers.map((user: any, index: number) => (
          <span key={index}>
            {user.name} is typing...
            {index < typingUsers.length - 1 && ', '}
          </span>
        ))}
      </Container>
    );
  }

  /**
   * Renders messages list
   * @returns {ReactNode} Messages list component
   */
  private renderMessagesList(): ReactNode {
    const { theme } = this.props;
    const { messages } = this.state;

    if (messages.length === 0) {
      return (
        <Container variant="default" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          padding: theme.spacing.xl
        }}>
          <Text variant="body2" color="secondary">
            No messages yet. Start the conversation!
          </Text>
        </Container>
      );
    }

    return (
      <Container variant="default" style={{ padding: theme.spacing.md, flex: 1, overflowY: 'auto' }}>
        {messages.map((message: IChatMessage) => (
          <div
            key={message.id}
            style={{
              padding: theme.spacing.md,
              marginBottom: theme.spacing.sm,
              borderRadius: theme.radius.md,
              background: message.senderId === this.state.currentUser?.id
                ? theme.colors.background.secondary
                : 'transparent',
              cursor: 'pointer',
              border: `1px solid ${theme.colors.border.light}`
            }}
            onClick={() => this.handleMessageSelect(message.id)}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.sm, marginBottom: theme.spacing.xs }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: theme.colors.brand['500'],
                color: theme.colors.text.inverse,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                flexShrink: 0
              }}>
                {message.senderName?.charAt(0)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.xs }}>
                  <Text variant="body1" weight="medium">
                    {message.senderName}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </Text>
                </div>
                <Text variant="body2" color="primary">
                  {message.text}
                </Text>
              </div>
            </div>
          </div>
        ))}
      </Container>
    );
  }

  /**
   * Renders message input
   * @returns {ReactNode} Message input component
   */
  private renderMessageInput(): ReactNode {
    const { theme, showInput } = this.props;
    const { messageText, isLoading } = this.state;

    if (!showInput) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        gap: theme.spacing.sm
      }}>
        <input
          type="text"
          value={messageText}
          onChange={this.handleMessageTextChange}
          placeholder="Type a message..."
          disabled={isLoading}
          style={{
            flex: 1,
            padding: theme.spacing.sm,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            background: theme.colors.background.secondary,
            color: theme.colors.text.primary
          }}
        />
        <button
          onClick={() => this.handleSendMessage(messageText)}
          disabled={isLoading || !messageText.trim()}
          style={{
            padding: theme.spacing.sm,
            background: isLoading || !messageText.trim()
              ? theme.colors.text.secondary
              : theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: isLoading || !messageText.trim() ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </Container>
    );
  }

  /**
   * Renders analytics panel
   * @returns {ReactNode} Analytics component
   */
  private renderAnalytics(): ReactNode {
    const { theme } = this.props;
    const { messages, participants } = this.state;

    if (!this.state.showAnalytics) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.light}`,
        background: theme.colors.background.secondary
      }}>
        <Text variant="h4" size="md" style={{ marginBottom: theme.spacing.md }}>
          Chat Analytics
        </Text>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: theme.spacing.md }}>
          <div style={{ padding: theme.spacing.sm, border: `1px solid ${theme.colors.border.light}`, borderRadius: theme.radius.md }}>
            <Text variant="body2" weight="medium">Total Messages</Text>
            <Text variant="h3" color={theme.colors.brand['500']}>{messages.length}</Text>
          </div>
          <div style={{ padding: theme.spacing.sm, border: `1px solid ${theme.colors.border.light}`, borderRadius: theme.radius.md }}>
            <Text variant="body2" weight="medium">Participants</Text>
            <Text variant="h3" color={theme.colors.brand['500']}>{participants.length}</Text>
          </div>
          <div style={{ padding: theme.spacing.sm, border: `1px solid ${theme.colors.border.light}`, borderRadius: theme.radius.md }}>
            <Text variant="body2" weight="medium">Online Users</Text>
            <Text variant="h3" color={theme.colors.semantic.success}>{this.state.onlineUsers.length}</Text>
          </div>
        </div>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { isLoading, isError } = this.state;

    const containerStyles = createChatPanelStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderTypingIndicators()}
        {this.renderMessagesList()}
        {this.renderMessageInput()}
        {this.renderAnalytics()}
        {children}
      </div>
    );
  }
}

export default ChatPanel;
