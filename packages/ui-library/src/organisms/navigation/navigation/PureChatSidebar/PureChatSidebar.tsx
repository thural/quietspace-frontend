/**
 * PureChatSidebar Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for chat sidebar with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No business logic or service imports
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureChatSidebarProps,
  IPureChatSidebarState,
  IChatItem,
  IChatStatus
} from './interfaces/IPureChatSidebar';
import {
  createChatSidebarStyles,
  sidebar,
  header,
  title,
  searchContainer,
  searchInput,
  chatList,
  chatItem,
  chatAvatar,
  chatInfo,
  chatName,
  chatLastMessage,
  chatStatus,
  statusIndicator,
  emptyState,
  loadingOverlay
} from './styles/PureChatSidebar.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { Avatar } from '../../display/Avatar';
import { LoadingSpinner } from '../../feedback/LoadingSpinner';

/**
 * PureChatSidebar class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All chat logic is handled by the parent container.
 */
class PureChatSidebar extends PureComponent<IPureChatSidebarProps, IPureChatSidebarState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureChatSidebarProps> = {
    showSearch: true,
    showStatus: true,
    className: '',
    testId: 'pure-chat-sidebar'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureChatSidebarProps} props - Component props
   */
  constructor(props: IPureChatSidebarProps) {
    super(props);

    this.state = {
      searchQuery: '',
      activeChatId: this.props.activeChatId || null
    };

    // Explicit method binding for enterprise patterns
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleChatClick = this.handleChatClick.bind(this);
    this.handleSearchSubmit = this.handleSearchSubmit.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPureChatSidebarProps): void {
    // Handle active chat changes
    if (prevProps.activeChatId !== this.props.activeChatId) {
      this.setState({ activeChatId: this.props.activeChatId || null });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureChatSidebar: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles search input changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchQuery = event.target.value;
    this.setState({ searchQuery });

    // Notify parent of search change
    if (this.props.onSearchChange) {
      this.props.onSearchChange(searchQuery);
    }
  };

  /**
   * Handles search form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSearchSubmit = (event: React.FormEvent): void => {
    event.preventDefault();

    if (this.props.onSearchSubmit) {
      this.props.onSearchSubmit(this.state.searchQuery);
    }
  };

  /**
   * Handles chat item click
   * @param {string} chatId - Chat ID
   */
  private handleChatClick = (chatId: string): void => {
    this.setState({ activeChatId: chatId });

    // Notify parent of chat selection
    if (this.props.onChatSelect) {
      this.props.onChatSelect(chatId);
    }
  };

  /**
   * Filters chats based on search query
   * @returns {IChatItem[]} Filtered chat list
   */
  private getFilteredChats = (): IChatItem[] => {
    const { chats } = this.props;
    const { searchQuery } = this.state;

    if (!searchQuery.trim()) {
      return chats || [];
    }

    return (chats || []).filter((chat: IChatItem) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;
    const loadingStyles = loadingOverlay({ theme });

    return (
      <div className={loadingStyles}>
        <LoadingSpinner size="md" />
      </div>
    );
  }

  /**
   * Renders empty state
   * @returns {ReactNode} Empty state component
   */
  private renderEmpty(): ReactNode {
    const { theme } = this.props;
    const emptyStyles = emptyState({ theme });

    return (
      <div className={emptyStyles}>
        <Text variant="body2" color="secondary">
          No chats found
        </Text>
      </div>
    );
  }

  /**
   * Renders search input
   * @returns {ReactNode} Search component
   */
  private renderSearch(): ReactNode {
    const { theme, showSearch, placeholder } = this.props;
    const { searchQuery } = this.state;

    if (!showSearch) return null;

    const headerStyles = header({ theme });
    const searchContainerStyles = searchContainer({ theme });
    const searchInputStyles = searchInput({ theme });

    return (
      <div className={headerStyles}>
        <div className={searchContainerStyles}>
          <form onSubmit={this.handleSearchSubmit}>
            <input
              type="text"
              value={searchQuery}
              onChange={this.handleSearchChange}
              placeholder={placeholder || 'Search chats...'}
              className={searchInputStyles}
              aria-label="Search chats"
            />
          </form>
        </div>
      </div>
    );
  }

  /**
   * Renders chat status indicator
   * @param {IChatStatus} status - Chat status
   * @returns {ReactNode} Status indicator
   */
  private renderStatusIndicator = (status?: IChatStatus): ReactNode => {
    const { theme, showStatus } = this.props;

    if (!showStatus || !status) return null;

    const statusStyles = statusIndicator({ theme, status });

    return <div className={statusStyles} />;
  };

  /**
   * Renders chat list
   * @returns {ReactNode} Chat list component
   */
  private renderChatList(): ReactNode {
    const { theme } = this.props;
    const { activeChatId } = this.state;
    const filteredChats = this.getFilteredChats();

    if (filteredChats.length === 0) {
      return this.renderEmpty();
    }

    const sidebarStyles = sidebar({ theme });
    const chatListStyles = chatList({ theme });

    return (
      <div className={sidebarStyles}>
        <div className={chatListStyles}>
          {filteredChats.map((chat) => {
            const isActive = chat.id === activeChatId;
            const chatItemStyles = chatItem({ theme, isActive });
            const chatAvatarStyles = chatAvatar({ theme });
            const chatInfoStyles = chatInfo({ theme });
            const chatNameStyles = chatName({ theme });
            const chatLastMessageStyles = chatLastMessage({ theme });
            const chatStatusStyles = chatStatus({ theme });

            return (
              <div
                key={chat.id}
                className={chatItemStyles}
                onClick={() => this.handleChatClick(chat.id)}
                role="button"
                tabIndex={0}
                aria-label={`Chat with ${chat.name}`}
                aria-selected={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleChatClick(chat.id);
                  }
                }}
              >
                <div className={chatAvatarStyles}>
                  <Avatar
                    src={chat.avatar}
                    alt={chat.name}
                    size="sm"
                    variant="circle"
                  />
                  {this.renderStatusIndicator(chat.status || undefined)}
                </div>
                <div className={chatInfoStyles}>
                  <div className={chatNameStyles}>
                    <Text variant="body1" weight="medium" truncate>
                      {chat.name}
                    </Text>
                  </div>
                  <div className={chatLastMessageStyles}>
                    <Text variant="caption" color="secondary" truncate>
                      {chat.lastMessage}
                    </Text>
                  </div>
                </div>
                <div className={chatStatusStyles}>
                  <Text variant="caption" color="secondary">
                    {chat.timestamp}
                  </Text>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, isLoading, title, children } = this.props;

    const sidebarStyles = createChatSidebarStyles({ theme });
    const titleStyles = title({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <div className={cx(sidebarStyles, className)} data-testid={testId}>
        {title && (
          <div className={titleStyles}>
            <Text variant="h3" size="lg">
              {title}
            </Text>
          </div>
        )}

        {this.renderSearch()}
        {this.renderChatList()}

        {children}
      </div>
    );
  }
}

export default PureChatSidebar;
