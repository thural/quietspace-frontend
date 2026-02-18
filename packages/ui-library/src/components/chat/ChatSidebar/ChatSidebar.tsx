import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IChatSidebarProps, IChatSidebarState, IChatData } from './interfaces/IChatSidebar';
import { Container } from "@/shared/ui/components";
import Typography from "@/shared/Typography";
import ChatCard from "./ChatCard";
import ChatQuery from "./ChatQuery";

/**
 * ChatSidebar Component - Class-based implementation
 * 
 * Displays a list of chats with search, typing indicators, and presence indicators.
 * Manages chat selection, filtering, and real-time updates.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class ChatSidebar extends BaseClassComponent<IChatSidebarProps, IChatSidebarState> {
    private chatService: ChatService;
    private searchTimeout: NodeJS.Timeout | null = null;

    constructor(props: IChatSidebarProps) {
        super(props);
        this.chatService = new ChatService();
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.loadChats();
        this.setupPresenceIndicators();
    }

    override componentDidUpdate(prevProps: IChatSidebarProps): void {
        if (prevProps.chats !== this.props.chats) {
            this.updateChats();
        }

        if (prevProps.selectedChatId !== this.props.selectedChatId) {
            this.updateSelectedChat();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.clearSearchTimeout();
    }

    /**
     * Load chats data
     */
    private loadChats = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true });

            // Use props chats or fetch from service
            const chats = this.props.chats || await this.chatService.getChats();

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
     * Update chats when props change
     */
    private updateChats = (): void => {
        const { chats } = this.props;
        const { searchQuery } = this.state;

        this.setState({ chats });

        if (searchQuery) {
            this.filterChats(searchQuery);
        } else {
            this.setState({ filteredChats: chats });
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
        if (this.props.showOnlineStatus || this.props.showTypingStatus) {
            // Initialize presence tracking
            this.chatService.initializePresenceTracking();
        }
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
     * Handle search input change
     */
    private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const query = event.target.value;

        this.setState({ searchQuery: query });

        // Debounce search
        this.clearSearchTimeout();
        this.searchTimeout = setTimeout(() => {
            this.filterChats(query);
        }, 300);
    };

    /**
     * Filter chats based on search query
     */
    private filterChats = (query: string): void => {
        const { chats } = this.state;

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
        const { onChatSelect } = this.props;

        this.setState({ selectedChatId: chatId });

        if (onChatSelect) {
            onChatSelect(chatId);
        }
    };

    /**
     * Handle create chat
     */
    private handleCreateChat = (): void => {
        this.setState({ showCreateChatDialog: true });
    };

    /**
     * Handle close create chat dialog
     */
    private handleCloseCreateChat = (): void => {
        this.setState({ showCreateChatDialog: false });
    };

    /**
     * Handle chat created
     */
    private handleChatCreated = (newChat: IChatData): void => {
        const { chats } = this.state;
        const updatedChats = [newChat, ...chats];

        this.setState({
            chats: updatedChats,
            filteredChats: updatedChats,
            showCreateChatDialog: false
        });

        if (this.props.onChatCreate) {
            this.props.onChatCreate(newChat);
        }
    };

    /**
     * Get participant IDs for typing indicators
     */
    private getParticipantIds = (chat: IChatData): string[] => {
        return chat.members?.map(member => member.id) || [];
    };

    /**
     * Render search input
     */
    private renderSearchInput = (): React.ReactNode => {
        const { showSearch = true, searchPlaceholder = 'Search chats...' } = this.props;
        const { searchQuery } = this.state;

        if (!showSearch) {
            return null;
        }

        return (
            <div className="search-input-container">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={this.handleSearchChange}
                    placeholder={searchPlaceholder}
                    className="search-input"
                    data-testid="chat-search-input"
                />
                {searchQuery && (
                    <button
                        className="clear-search-button"
                        onClick={() => this.setState({ searchQuery: '', filteredChats: this.state.chats })}
                        aria-label="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>
        );
    };

    /**
     * Render create chat button
     */
    private renderCreateChatButton = (): React.ReactNode => {
        const { showCreateChat = true } = this.props;

        if (!showCreateChat) {
            return null;
        }

        return (
            <button
                className="create-chat-button"
                onClick={this.handleCreateChat}
                aria-label="Create new chat"
            >
                ➕ New Chat
            </button>
        );
    };

    /**
     * Render typing indicator
     */
    private renderTypingIndicator = (chat: IChatData): React.ReactNode => {
        const { showTypingStatus = true } = this.props;

        if (!showTypingStatus) {
            return null;
        }

        return (
            <div className="typing-indicator">
                <span className="typing-text">...</span>
            </div>
        );
    };

    /**
     * Render presence indicators
     */
    private renderPresenceIndicators = (chat: IChatData): React.ReactNode => {
        const { showOnlineStatus = true } = this.props;

        if (!showOnlineStatus || !chat.members || chat.members.length <= 2) {
            return null;
        }

        return (
            <div className="presence-indicators">
                <div className="member-avatars">
                    {chat.members.slice(0, 3).map((member, index) => (
                        <div
                            key={member.id}
                            className="member-avatar"
                            style={{
                                backgroundImage: `url(${member.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.id}`})`,
                                zIndex: 3 - index
                            }}
                        />
                    ))}
                    {chat.members.length > 3 && (
                        <div className="more-members">
                            +{chat.members.length - 3}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Render chat list
     */
    private renderChatList = (): React.ReactNode => {
        const { filteredChats, selectedChatId } = this.state;
        const { compact = false } = this.props;

        if (filteredChats.length === 0) {
            return (
                <div className="empty-state">
                    <Typography ta="center" className="empty-message">
                        {this.state.searchQuery ? 'No chats found' : 'No chats yet'}
                    </Typography>
                </div>
            );
        }

        return (
            <div className={`chat-list ${compact ? 'compact' : ''}`}>
                {filteredChats.map((chat) => (
                    <div key={chat.id} className="chat-item-container">
                        <ChatCard
                            chat={chat}
                            isSelected={selectedChatId === chat.id}
                            onClick={() => this.handleChatSelect(chat.id)}
                            compact={compact}
                        />

                        {/* Typing indicator */}
                        {this.renderTypingIndicator(chat)}

                        {/* Presence indicators for group chats */}
                        {this.renderPresenceIndicators(chat)}
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Render create chat dialog
     */
    private renderCreateChatDialog = (): React.ReactNode => {
        const { showCreateChatDialog } = this.state;

        if (!showCreateChatDialog) {
            return null;
        }

        return (
            <div className="create-chat-dialog-overlay">
                <div className="create-chat-dialog">
                    <div className="dialog-header">
                        <h3>Create New Chat</h3>
                        <button
                            className="close-button"
                            onClick={this.handleCloseCreateChat}
                            aria-label="Close dialog"
                        >
                            ×
                        </button>
                    </div>
                    <div className="dialog-content">
                        <input
                            type="text"
                            placeholder="Chat name"
                            className="chat-name-input"
                        />
                        <textarea
                            placeholder="Chat description (optional)"
                            className="chat-description-input"
                        />
                    </div>
                    <div className="dialog-actions">
                        <button
                            className="cancel-button"
                            onClick={this.handleCloseCreateChat}
                        >
                            Cancel
                        </button>
                        <button
                            className="create-button"
                            onClick={() => this.handleChatCreated({
                                id: `chat-${Date.now()}`,
                                name: 'New Chat',
                                username: 'New Chat',
                                recentText: 'Start a conversation...',
                                contactId: 'system',
                                timestamp: new Date(),
                                unreadCount: 0,
                                isActive: false,
                                members: []
                            })}
                        >
                            Create
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <Container className="chat-sidebar loading">
                <div className="skeleton-search" />
                <div className="skeleton-list">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="skeleton-chat-card">
                            <div className="skeleton-avatar" />
                            <div className="skeleton-content">
                                <div className="skeleton-title" />
                                <div className="skeleton-message" />
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <Container className="chat-sidebar error">
                <div className="error-content">
                    <Typography ta="center" color="error">
                        Error loading chats: {error?.message}
                    </Typography>
                    <button
                        className="retry-button"
                        onClick={() => this.loadChats()}
                    >
                        Retry
                    </button>
                </div>
            </Container>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { testId, className = '', customHeader, customFooter } = this.props;
        const { hasError, error, isLoading } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading) {
            return this.renderLoadingState();
        }

        return (
            <Container
                className={`chat-sidebar ${className}`}
                data-testid={testId}
            >
                {/* Custom Header */}
                {customHeader}

                {/* Default Header */}
                {!customHeader && (
                    <div className="sidebar-header">
                        <Typography variant="h4" className="sidebar-title">
                            Chats
                        </Typography>
                        {this.renderCreateChatButton()}
                    </div>
                )}

                {/* Search Input */}
                {this.renderSearchInput()}

                {/* Chat Query Component */}
                <ChatQuery chat={this.props.chat} />

                {/* Chat List */}
                <div className="chat-list-container">
                    {this.renderChatList()}
                </div>

                {/* Custom Footer */}
                {customFooter}

                {/* Create Chat Dialog */}
                {this.renderCreateChatDialog()}
            </Container>
        );
    }
}

/**
 * Chat service class for handling chat operations
 */
class ChatService {
    async getChats(): Promise<IChatData[]> {
        // In a real implementation, this would call an API
        console.log('Fetching chats');
        return [];
    }

    initializePresenceTracking(): void {
        console.log('Initializing presence tracking');
    }
}

export default ChatSidebar;