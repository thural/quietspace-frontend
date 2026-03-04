import React, { PureComponent, ReactNode } from 'react';
import { IChatSidebarProps, IChatSidebarState, IChatSidebarData } from './interfaces/IChatSidebar';
import ChatSidebar from './ChatSidebar';

/**
 * ChatSidebar Container Component
 * 
 * Container component that manages all business logic for chat sidebar,
 * including chat list management, search functionality, filtering,
 * and real-time presence tracking.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class ChatSidebarContainer extends PureComponent<IChatSidebarProps, IChatSidebarState> {
    static displayName = 'ChatSidebarContainer';

    /**
     * Get initial state for component
     */
    state: IChatSidebarState = {
        searchQuery: '',
        isLoading: false,
        isCollapsed: false,
        filteredChats: [],
        showCreateChat: false
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.loadChats();
        this.setupPresenceIndicators();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IChatSidebarProps): void {
        if (prevProps.chats !== this.props.chats) {
            this.updateChats();
        }

        if (prevProps.selectedChatId !== this.props.selectedChatId) {
            this.updateSelectedChat();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.clearSearchTimeout();
    }

    /**
     * Load chats data
     */
    private loadChats = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true });

            // Use props chats or fetch from service
            const chats = this.props.chats || await this.mockFetchChats();

            this.setState({
                chats,
                filteredChats: chats,
                isLoading: false
            });
        } catch (error) {
            this.setState({
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Mock fetch chats (in real implementation, this would use a service)
     */
    private mockFetchChats = async (): Promise<IChatSidebarData[]> => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        return [
            {
                id: '1',
                name: 'John Doe',
                username: 'johndoe',
                recentText: 'Hey, how are you?',
                contactId: 'user1',
                timestamp: new Date(),
                unreadCount: 2,
                isActive: true
            },
            {
                id: '2',
                name: 'Sarah Wilson',
                username: 'sarahw',
                recentText: 'See you tomorrow!',
                contactId: 'user2',
                timestamp: new Date(Date.now() - 3600000),
                unreadCount: 0,
                isActive: false
            },
            {
                id: '3',
                name: 'Team Chat',
                username: 'team',
                recentText: 'Mike: Great work everyone!',
                contactId: 'group1',
                timestamp: new Date(Date.now() - 7200000),
                unreadCount: 5,
                isActive: false,
                members: [
                    { id: 'user1', name: 'John Doe' },
                    { id: 'user2', name: 'Sarah Wilson' },
                    { id: 'user3', name: 'Mike Chen' }
                ]
            }
        ];
    };

    /**
     * Update chats when props change
     */
    private updateChats = (): void => {
        const { chats } = this.props;
        const { searchQuery } = this.state;

        this.setState({ chats: chats || [] });

        if (searchQuery) {
            this.filterChats(searchQuery);
        } else {
            this.setState({ filteredChats: chats || [] });
        }
    };

    /**
     * Update selected chat
     */
    private updateSelectedChat = (): void => {
        const { selectedChatId } = this.props;
        this.setState({ selectedChatId });
    };

    /**
     * Setup presence indicators
     */
    private setupPresenceIndicators = (): void => {
        if (this.props.showOnlineStatus || this.props.showTypingIndicators) {
            // Initialize presence tracking
            // In real implementation, this would connect to presence service
        }
    };

    /**
     * Handle search input
     */
    private handleSearch = (query: string): void => {
        this.setState({ searchQuery: query });

        // Clear existing timeout
        this.clearSearchTimeout();

        // Debounce search
        this.searchTimeout = setTimeout(() => {
            this.filterChats(query);
            this.props.onSearch?.(query);
        }, 300);
    };

    /**
     * Filter chats based on search query
     */
    private filterChats = (query: string): void => {
        const { chats = [] } = this.state;

        if (!query.trim()) {
            this.setState({ filteredChats: chats });
            return;
        }

        const filtered = chats.filter(chat =>
            chat.name.toLowerCase().includes(query.toLowerCase()) ||
            chat.username.toLowerCase().includes(query.toLowerCase()) ||
            chat.recentText.toLowerCase().includes(query.toLowerCase())
        );

        this.setState({ filteredChats: filtered });
    };

    /**
     * Handle chat selection
     */
    private handleChatSelect = (chatId: string): void => {
        this.props.onChatSelect?.(chatId);
    };

    /**
     * Handle sidebar toggle
     */
    private handleToggleCollapse = (): void => {
        this.setState(prevState => ({
            isCollapsed: !prevState.isCollapsed
        }));
    };

    /**
     * Handle create chat
     */
    private handleCreateChat = (): void => {
        this.setState({ showCreateChat: true });
    };

    /**
     * Handle close create chat dialog
     */
    private handleCloseCreateChat = (): void => {
        this.setState({ showCreateChat: false });
    };

    /**
     * Clear search timeout
     */
    private clearSearchTimeout = (): void => {
        if (this.searchTimeout) {
            clearTimeout(this.searchTimeout);
            this.searchTimeout = null;
        }
    };

    /**
     * Clear loading state
     */
    private clearLoading = (): void => {
        this.setState({ isLoading: false });
    };

    /**
     * Clear error state
     */
    private clearError = (): void => {
        this.setState({ error: null });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            chats,
            selectedChatId,
            showSearch = true,
            showTypingIndicators = true,
            showOnlineStatus = true,
            compact = false,
            searchPlaceholder = 'Search chats...',
            header,
            footer,
            testId
        } = this.props;

        const {
            searchQuery,
            isLoading,
            isCollapsed,
            filteredChats,
            showCreateChat
        } = this.state;

        return (
            <ChatSidebar
                chats={chats}
                searchQuery={searchQuery}
                isLoading={isLoading}
                isCollapsed={isCollapsed}
                filteredChats={filteredChats}
                showCreateChat={showCreateChat}
                selectedChatId={selectedChatId}
                showSearch={showSearch}
                showTypingIndicators={showTypingIndicators}
                showOnlineStatus={showOnlineStatus}
                compact={compact}
                searchPlaceholder={searchPlaceholder}
                header={header}
                footer={footer}
                onSearch={this.handleSearch}
                onChatSelect={this.handleChatSelect}
                onToggleCollapse={this.handleToggleCollapse}
                onCreateChat={this.handleCreateChat}
                onCloseCreateChat={this.handleCloseCreateChat}
                onClearLoading={this.clearLoading}
                onClearError={this.clearError}
                testId={testId}
            />
        );
    }

    /**
     * Search timeout for debouncing
     */
    private searchTimeout: NodeJS.Timeout | null = null;
}

export default ChatSidebarContainer;
