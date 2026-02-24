/**
 * ChatSidebar Component - Enterprise Business Logic Container
 * 
 * Business logic container for chat sidebar functionality that orchestrates
 * the pure UI chat sidebar components with chat services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all chat sidebar business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles chat sidebar flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IChatSidebarProps,
  IChatSidebarState,
  IChatItem
} from '../interfaces/IChatSidebar';
import { createChatSidebarStyles } from '../styles/ChatSidebar.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * ChatSidebar class component with enterprise patterns
 * 
 * This component contains ALL business logic for chat sidebar:
 * - Service integration and chat sidebar calls
 * - State management for chat sidebar flow
 * - Error handling and validation
 * - Mock chat sidebar for development
 */
class ChatSidebar extends PureComponent<IChatSidebarProps, IChatSidebarState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IChatSidebarProps> = {
    showHeader: true,
    showSearch: true,
    showOnlineUsers: true,
    layout: 'default',
    className: '',
    testId: 'chat-sidebar'
  };

  /**
   * Constructor with proper initialization
   * @param {IChatSidebarProps} props - Component props
   */
  constructor(props: IChatSidebarProps) {
    super(props);

    this.state = {
      chats: [],
      onlineUsers: [],
      isLoading: false,
      isError: false,
      error: null,
      selectedChatId: '',
      searchQuery: '',
      filteredChats: []
    };

    // Explicit method binding for enterprise patterns
    this.handleChatSelect = this.handleChatSelect.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.handleCreateChat = this.handleCreateChat.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load chat sidebar data
    this.loadChatSidebarData();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IChatSidebarProps): void {
    // Handle prop changes
    if (prevProps.selectedChatId !== this.props.selectedChatId) {
      this.setState({ selectedChatId: this.props.selectedChatId || '' });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('ChatSidebar: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads chat sidebar data from service or mock
   */
  private loadChatSidebarData = async (): Promise<void> => {
    const { chatService, onChatsLoad } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load chat sidebar data
      let chatSidebarData: any;

      if (chatService) {
        chatSidebarData = await chatService.getChatList();
      } else {
        // Mock chat sidebar data for development
        chatSidebarData = await this.mockChatSidebarData();
      }

      // Update state
      this.setState({
        chats: chatSidebarData.chats || [],
        onlineUsers: chatSidebarData.onlineUsers || [],
        filteredChats: chatSidebarData.chats || [],
        selectedChatId: this.props.selectedChatId || '',
        isLoading: false
      });

      // Callbacks
      if (onChatsLoad) {
        onChatsLoad(chatSidebarData);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load chat sidebar';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles chat selection
   * @param {string} chatId - Chat ID to select
   */
  private handleChatSelect = (chatId: string): void => {
    this.setState({ selectedChatId: chatId });

    // Notify parent of chat selection
    if (this.props.onChatSelect) {
      this.props.onChatSelect(chatId);
    }
  };

  /**
   * Handles search query changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchQuery = event.target.value;

    this.setState({ searchQuery });

    // Filter chats based on search query
    const filteredChats = this.state.chats.filter((chat: IChatItem) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    this.setState({ filteredChats });
  };

  /**
   * Handles refresh
   */
  private handleRefresh = (): void => {
    this.loadChatSidebarData();

    // Notify parent
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadChatSidebarData();
  };

  /**
   * Handles create new chat
   */
  private handleCreateChat = (): void => {
    // Notify parent of create chat request
    if (this.props.onCreateChat) {
      this.props.onCreateChat();
    }
  };

  /**
   * Mock chat sidebar data for development
   * @returns {Promise<Object>} Mock chat sidebar data
   */
  private mockChatSidebarData = async (): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockChats: IChatItem[] = [
      {
        id: 'chat-1',
        name: 'Alice Smith',
        avatar: 'https://i.pravatar.cc/150?u=alice',
        lastMessage: 'Hey! How are you doing?',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        unreadCount: 2,
        isOnline: true,
        isTyping: false,
        members: ['user-1', 'user-2']
      },
      {
        id: 'chat-2',
        name: 'Bob Johnson',
        avatar: 'https://i.pravatar.cc/150?u=bob',
        lastMessage: 'Sure, let\'s discuss that tomorrow',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        unreadCount: 0,
        isOnline: true,
        isTyping: false,
        members: ['user-1', 'user-3']
      },
      {
        id: 'chat-3',
        name: 'Carol Davis',
        avatar: 'https://i.pravatar.cc/150?u=carol',
        lastMessage: 'Thanks for the help!',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        unreadCount: 0,
        isOnline: false,
        isTyping: false,
        members: ['user-1', 'user-4']
      },
      {
        id: 'chat-4',
        name: 'Development Team',
        avatar: 'https://i.pravatar.cc/150?u=team',
        lastMessage: 'Meeting at 3pm today',
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        unreadCount: 5,
        isOnline: false,
        isTyping: true,
        members: ['user-1', 'user-2', 'user-3', 'user-4']
      }
    ];

    return {
      chats: mockChats,
      onlineUsers: mockChats.filter(chat => chat.isOnline),
      totalUnreadCount: mockChats.reduce((sum, chat) => sum + chat.unreadCount, 0)
    };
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
          Chat Sidebar Error
        </Text>
        <Text variant="body2" color="secondary">
          Failed to load chats. Please try again later.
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
          {title || 'Chats'}
        </Text>
        <button
          onClick={this.handleCreateChat}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          New Chat
        </button>
      </Container>
    );
  }

  /**
   * Renders search section
   * @returns {ReactNode} Search component
   */
  private renderSearch(): ReactNode {
    const { theme, showSearch } = this.props;

    if (!showSearch) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.light}`
      }}>
        <input
          type="text"
          value={this.state.searchQuery}
          onChange={this.handleSearchChange}
          placeholder="Search chats..."
          style={{
            width: '100%',
            padding: theme.spacing.sm,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            background: theme.colors.background.secondary,
            color: theme.colors.text.primary
          }}
        />
      </Container>
    );
  }

  /**
   * Renders online users section
   * @returns {ReactNode} Online users component
   */
  private renderOnlineUsers(): ReactNode {
    const { theme, showOnlineUsers } = this.props;
    const { onlineUsers } = this.state;

    if (!showOnlineUsers || onlineUsers.length === 0) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.light}`
      }}>
        <Text variant="body2" weight="medium" style={{ marginBottom: theme.spacing.sm }}>
          Online Users ({onlineUsers.length})
        </Text>
        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
          {onlineUsers.map((user: any) => (
            <div
              key={user.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing.xs,
                padding: theme.spacing.xs,
                borderRadius: theme.radius.sm,
                background: theme.colors.background.secondary,
                cursor: 'pointer'
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: theme.colors.semantic.success,
                flexShrink: 0
              }} />
              <Text variant="caption" color="secondary">
                {user.name}
              </Text>
            </div>
          ))}
        </div>
      </Container>
    );
  }

  /**
   * Renders chat list
   * @returns {ReactNode} Chat list component
   */
  private renderChatList(): ReactNode {
    const { theme } = this.props;
    const { filteredChats, selectedChatId } = this.state;

    if (filteredChats.length === 0) {
      return (
        <Container variant="default" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          padding: theme.spacing.xl
        }}>
          <Text variant="body2" color="secondary">
            No chats found
          </Text>
        </Container>
      );
    }

    return (
      <Container variant="default" style={{ flex: 1, overflowY: 'auto' }}>
        {filteredChats.map((chat: IChatItem) => (
          <div
            key={chat.id}
            style={{
              padding: theme.spacing.md,
              borderBottom: `1px solid ${theme.colors.border.light}`,
              cursor: 'pointer',
              background: selectedChatId === chat.id
                ? theme.colors.background.secondary
                : 'transparent'
            }}
            onClick={() => this.handleChatSelect(chat.id)}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.sm }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: `url(${chat.avatar}) center/cover`,
                flexShrink: 0,
                position: 'relative'
              }}>
                {chat.isOnline && (
                  <div style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '2px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: theme.colors.semantic.success,
                    border: '2px solid ' + theme.colors.background.primary
                  }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.xs }}>
                  <Text variant="body1" weight="medium">
                    {chat.name}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {new Date(chat.timestamp).toLocaleTimeString()}
                  </Text>
                </div>
                <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.xs }}>
                  {chat.lastMessage}
                </Text>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {chat.isTyping && (
                    <Text variant="caption" color={theme.colors.brand['500']}>
                      typing...
                    </Text>
                  )}
                  {chat.unreadCount > 0 && (
                    <div style={{
                      padding: '2px 6px',
                      background: theme.colors.brand['500'],
                      color: theme.colors.text.inverse,
                      borderRadius: theme.radius.sm,
                      fontSize: '11px'
                    }}>
                      {chat.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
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

    const containerStyles = createChatSidebarStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderSearch()}
        {this.renderOnlineUsers()}
        {this.renderChatList()}
        {children}
      </div>
    );
  }
}

export default ChatSidebar;
