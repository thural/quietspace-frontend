/**
 * ChatContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for chat functionality that orchestrates
 * the pure UI ChatSidebar component with chat services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all chat business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI component
 * - Handles chat flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IChatContainerProps,
  IChatContainerState,
  IChatItem
} from './interfaces/IChatContainer';
import { createChatContainerStyles } from './styles/ChatContainer.styles';

import { PureChatSidebar } from '@quiet-space/ui-library';
import ErrorComponent from '@/shared/errors/ErrorComponent';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * ChatContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for chats:
 * - Service integration and chat calls
 * - State management for chat flow
 * - Error handling and validation
 * - Mock chat for development
 */
class ChatContainer extends PureComponent<IChatContainerProps, IChatContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IChatContainerProps> = {
    showSearch: true,
    showStatus: true,
    className: '',
    testId: 'chat-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IChatContainerProps} props - Component props
   */
  constructor(props: IChatContainerProps) {
    super(props);

    this.state = {
      chats: [],
      selectedChatId: props.selectedChatId || null,
      isLoading: false,
      isError: false,
      error: null,
      searchQuery: '',
      showAnalytics: false,
      showMetrics: false
    };

    // Explicit method binding for enterprise patterns
    this.handleChatSelect = this.handleChatSelect.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleSearchSubmit = this.handleSearchSubmit.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.toggleAnalytics = this.toggleAnalytics.bind(this);
    this.toggleMetrics = this.toggleMetrics.bind(this);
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
  public override componentDidUpdate(prevProps: IChatContainerProps): void {
    // Handle prop changes
    if (prevProps.selectedChatId !== this.props.selectedChatId) {
      this.setState({ selectedChatId: this.props.selectedChatId || null });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('ChatContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads chat data from service or mock
   */
  private loadChatData = async (): Promise<void> => {
    const { chatService, onChatsLoad, onChatSelect } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load chat data
      let chatsData: IChatItem[];
      
      if (chatService) {
        chatsData = await chatService.getChats();
      } else {
        // Mock chat for development
        chatsData = await this.mockChats();
      }

      // Update state
      this.setState({
        chats: chatsData,
        isLoading: false
      });

      // Callbacks
      if (onChatsLoad) {
        onChatsLoad(chatsData);
      }

      // Auto-select first chat if none selected
      if (chatsData.length > 0 && !this.state.selectedChatId) {
        const firstChat = chatsData[0];
        if (firstChat) {
          this.setState({ selectedChatId: firstChat.id });
          
          if (onChatSelect) {
            onChatSelect(firstChat.id);
          }
        }
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load chats';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles chat selection
   * @param {string} chatId - Chat ID
   */
  private handleChatSelect = (chatId: string): void => {
    const { onChatSelect } = this.props;

    // Update selected chat state
    this.setState({ selectedChatId: chatId });

    // Notify parent
    if (onChatSelect) {
      onChatSelect(chatId);
    }
  };

  /**
   * Handles search input changes
   * @param {string} query - Search query
   */
  private handleSearchChange = (query: string): void => {
    this.setState({ searchQuery: query });

    // Notify parent
    if (this.props.onSearchChange) {
      this.props.onSearchChange(query);
    }
  };

  /**
   * Handles search form submission
   * @param {string} query - Search query
   */
  private handleSearchSubmit = (query: string): void => {
    // Notify parent
    if (this.props.onSearchSubmit) {
      this.props.onSearchSubmit(query);
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadChatData();
  };

  /**
   * Toggles analytics panel
   */
  private toggleAnalytics = (): void => {
    this.setState((prevState) => ({
      showAnalytics: !prevState.showAnalytics,
      showMetrics: false // Close metrics when opening analytics
    }));
  };

  /**
   * Toggles metrics panel
   */
  private toggleMetrics = (): void => {
    this.setState((prevState) => ({
      showMetrics: !prevState.showMetrics,
      showAnalytics: false // Close analytics when opening metrics
    }));
  };

  /**
   * Mock chats for development
   * @returns {Promise<IChatItem[]>} Mock chat data
   */
  private mockChats = async (): Promise<IChatItem[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return [
      {
        id: 'chat-1',
        name: 'Alice Johnson',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
        lastMessage: 'Hey! How are you doing today?',
        timestamp: '2:30 PM',
        status: 'online' as any,
        unreadCount: 2
      },
      {
        id: 'chat-2',
        name: 'Bob Smith',
        avatar: 'https://i.pravatar.cc/150?u=b02a581f4e29026704d',
        lastMessage: 'Can we schedule a meeting tomorrow?',
        timestamp: '1:45 PM',
        status: 'away' as any,
        unreadCount: 0
      },
      {
        id: 'chat-3',
        name: 'Carol Davis',
        avatar: 'https://i.pravatar.cc/150?u=c02a581f4e29026704d',
        lastMessage: 'Thanks for the update!',
        timestamp: '12:30 PM',
        status: 'offline' as any,
        unreadCount: 0
      },
      {
        id: 'chat-4',
        name: 'Development Team',
        avatar: 'https://i.pravatar.cc/150?u=d02a581f4e29026704d',
        lastMessage: 'The new feature is ready for review',
        timestamp: '11:15 AM',
        status: 'busy' as any,
        unreadCount: 5
      }
    ];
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
    const { theme, onRetry } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl
      }}>
        <ErrorComponent
          message="Failed to load chats"
          onRetry={onRetry}
        />
      </div>
    );
  }

  /**
   * Renders analytics panel
   * @returns {ReactNode} Analytics component
   */
  private renderAnalytics(): ReactNode {
    const { theme } = this.props;

    if (!this.state.showAnalytics) return null;

    return (
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '400px',
        height: '100%',
        background: theme.colors.background.primary,
        borderLeft: `1px solid ${theme.colors.border.light}`,
        zIndex: 1000
      }}>
        <div style={{
          padding: theme.spacing.md,
          borderBottom: `1px solid ${theme.colors.border.light}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>Analytics</span>
          <button onClick={this.toggleAnalytics}>×</button>
        </div>
        <div style={{ padding: theme.spacing.md }}>
          <div>Chat analytics would be displayed here</div>
        </div>
      </div>
    );
  }

  /**
   * Renders metrics panel
   * @returns {ReactNode} Metrics component
   */
  private renderMetrics(): ReactNode {
    const { theme } = this.props;

    if (!this.state.showMetrics) return null;

    return (
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '300px',
        background: theme.colors.background.primary,
        border: `1px solid ${theme.colors.border.light}`,
        borderRadius: theme.radius.md,
        padding: theme.spacing.md,
        margin: theme.spacing.md,
        zIndex: 999
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: theme.spacing.sm
        }}>
          <span>Metrics</span>
          <button onClick={this.toggleMetrics}>×</button>
        </div>
        <div>
          <div>Total chats: {this.state.chats.length}</div>
          <div>Selected: {this.state.selectedChatId || 'None'}</div>
        </div>
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, showSearch, showStatus, title, children } = this.props;
    const { chats, selectedChatId, isLoading, isError, searchQuery } = this.state;

    const containerStyles = createChatContainerStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        <PureChatSidebar
          theme={theme}
          chats={chats}
          activeChatId={selectedChatId}
          showSearch={showSearch}
          showStatus={showStatus}
          title={title}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onChatSelect={this.handleChatSelect}
          onSearchChange={this.handleSearchChange}
          onSearchSubmit={this.handleSearchSubmit}
        />
        
        <div style={{ flex: 1, position: 'relative' }}>
          {children}
          
          {/* Control buttons */}
          <div style={{
            position: 'absolute',
            top: theme.spacing.md,
            right: theme.spacing.md,
            display: 'flex',
            gap: theme.spacing.sm,
            zIndex: 100
          }}>
            <button
              onClick={this.toggleAnalytics}
              style={{
                padding: theme.spacing.sm,
                background: theme.colors.brand['500'],
                color: theme.colors.text.inverse,
                border: 'none',
                borderRadius: theme.radius.md,
                cursor: 'pointer'
              }}
            >
              Analytics
            </button>
            <button
              onClick={this.toggleMetrics}
              style={{
                padding: theme.spacing.sm,
                background: theme.colors.brand['600'],
                color: theme.colors.text.inverse,
                border: 'none',
                borderRadius: theme.radius.md,
                cursor: 'pointer'
              }}
            >
              Metrics
            </button>
          </div>
        </div>

        {this.renderAnalytics()}
        {this.renderMetrics()}
      </div>
    );
  }
}

export default ChatContainer;
