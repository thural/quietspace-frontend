import React, { PureComponent, ReactNode } from 'react';
import { IChatSidebarProps, IChatSidebarData } from './interfaces/IChatSidebar';

/**
 * Extended props for ChatSidebar presentational component
 */
interface IChatSidebarPresentationalProps {
    chats: IChatSidebarData[];
    searchQuery?: string;
    isLoading?: boolean;
    isCollapsed?: boolean;
    filteredChats?: IChatSidebarData[];
    showCreateChat?: boolean;
    selectedChatId?: string;
    showSearch?: boolean;
    showTypingIndicators?: boolean;
    showOnlineStatus?: boolean;
    compact?: boolean;
    searchPlaceholder?: string;
    header?: ReactNode;
    footer?: ReactNode;
    onSearch?: (query: string) => void;
    onChatSelect?: (chatId: string) => void;
    onToggleCollapse?: () => void;
    onCreateChat?: () => void;
    onCloseCreateChat?: () => void;
    onClearLoading?: () => void;
    onClearError?: () => void;
    testId?: string;
    error?: Error | null;
}

/**
 * ChatSidebar presentational component for chat list.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by ChatSidebarContainer.
 */
export class ChatSidebar extends PureComponent<IChatSidebarPresentationalProps> {
    static displayName = 'ChatSidebar';

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem'
        }}>
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                animation: 'spin 1s linear infinite'
            }}></div>
            <span style={{ marginLeft: '10px' }}>Loading chats...</span>
        </div>
    );

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        const { error } = this.props;

        if (!error) return null;

        return (
            <div style={{
                padding: '1rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '4px',
                color: '#dc2626',
                marginBottom: '1rem'
            }}>
                <p>Error: {error.message}</p>
            </div>
        );
    };

    /**
     * Render search input
     */
    private renderSearchInput = (): ReactNode => {
        const { showSearch = true, searchQuery = '', searchPlaceholder, onSearch } = this.props;

        if (!showSearch) return null;

        return (
            <div style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                <input
                    type="text"
                    placeholder={searchPlaceholder || 'Search chats...'}
                    value={searchQuery}
                    onChange={(e) => onSearch?.(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        outline: 'none'
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#3b82f6';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = '#d1d5db';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                />
            </div>
        );
    };

    /**
     * Render online status indicator
     */
    private renderOnlineStatus = (chat: IChatSidebarData): ReactNode => {
        const { showOnlineStatus } = this.props;

        if (!showOnlineStatus) return null;

        return (
            <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                marginLeft: '8px'
            }}>
                <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: chat.isActive ? '#10b981' : '#ef4444',
                    animation: chat.isActive ? 'pulse 2s infinite' : 'none'
                }}></div>
            </div>
        );
    };

    /**
     * Render typing indicator
     */
    private renderTypingIndicator = (chat: IChatSidebarData): ReactNode => {
        const { showTypingIndicators } = this.props;

        if (!showTypingIndicators) return null;

        return (
            <div style={{
                fontSize: '12px',
                color: '#6b7280',
                fontStyle: 'italic',
                marginTop: '4px'
            }}>
                Someone is typing...
            </div>
        );
    };

    /**
     * Render chat item
     */
    private renderChatItem = (chat: IChatSidebarData): ReactNode => {
        const { selectedChatId, onChatSelect, compact } = this.props;
        const isSelected = chat.id === selectedChatId;

        return (
            <div
                key={chat.id}
                onClick={() => onChatSelect?.(chat.id)}
                onMouseEnter={(e) => {
                    if (!isSelected) {
                        e.currentTarget.style.backgroundColor = '#f9fafb';
                    }
                }}
                onMouseLeave={(e) => {
                    if (!isSelected) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                    } else {
                        e.currentTarget.style.backgroundColor = '#eff6ff';
                    }
                }}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: compact ? '8px 12px' : '12px',
                    borderBottom: '1px solid #f3f4f6',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? '#eff6ff' : 'transparent',
                    transition: 'background-color 0.2s ease'
                }}
            >
                {/* Avatar */}
                <div style={{
                    width: compact ? '32px' : '40px',
                    height: compact ? '32px' : '40px',
                    borderRadius: '50%',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: compact ? '12px' : '16px',
                    fontWeight: 'bold',
                    marginRight: '12px',
                    flexShrink: 0
                }}>
                    {chat.name.charAt(0)?.toUpperCase() || 'C'}
                </div>

                {/* Chat Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '4px'
                    }}>
                        <span style={{
                            fontWeight: '500',
                            color: '#111827',
                            fontSize: compact ? '14px' : '16px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                        }}>
                            {chat.name}
                        </span>
                        {this.renderOnlineStatus(chat)}
                    </div>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px'
                    }}>
                        <span style={{
                            color: '#6b7280',
                            fontSize: compact ? '12px' : '14px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            flex: 1
                        }}>
                            {chat.recentText}
                        </span>

                        {chat.timestamp && (
                            <span style={{
                                color: '#9ca3af',
                                fontSize: '12px',
                                whiteSpace: 'nowrap'
                            }}>
                                {new Date(chat.timestamp).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </span>
                        )}
                    </div>

                    {this.renderTypingIndicator(chat)}
                </div>

                {/* Unread Count */}
                {chat.unreadCount && chat.unreadCount > 0 && (
                    <div style={{
                        backgroundColor: '#ef4444',
                        color: 'white',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        marginLeft: '8px',
                        flexShrink: 0
                    }}>
                        {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Render chat list
     */
    private renderChatList = (): ReactNode => {
        const { filteredChats = [] } = this.props;

        if (filteredChats.length === 0) {
            return (
                <div style={{
                    padding: '2rem',
                    textAlign: 'center',
                    color: '#6b7280'
                }}>
                    No chats found
                </div>
            );
        }

        return (
            <div style={{
                overflowY: 'auto',
                flex: 1,
                backgroundColor: 'white'
            }}>
                {filteredChats.map(chat => this.renderChatItem(chat))}
            </div>
        );
    };

    /**
     * Render header
     */
    private renderHeader = (): ReactNode => {
        const { header, isCollapsed, onToggleCollapse } = this.props;

        if (header) return header;

        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                borderBottom: '1px solid #e5e7eb',
                backgroundColor: '#f9fafb'
            }}>
                <h2 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#111827'
                }}>
                    Chats
                </h2>
                <button
                    onClick={onToggleCollapse}
                    style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '20px',
                        cursor: 'pointer',
                        color: '#6b7280',
                        padding: '4px'
                    }}
                >
                    {isCollapsed ? '→' : '←'}
                </button>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            isLoading,
            error,
            header,
            footer,
            testId
        } = this.props;

        if (isLoading) return this.renderLoadingState();
        if (error) return this.renderErrorState();

        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    overflow: 'hidden'
                }}
                data-testid={testId}
            >
                {this.renderHeader()}
                {this.renderSearchInput()}
                {this.renderChatList()}
                {footer && (
                    <div style={{
                        borderTop: '1px solid #e5e7eb',
                        padding: '12px',
                        backgroundColor: '#f9fafb'
                    }}>
                        {footer}
                    </div>
                )}
            </div>
        );
    }
}

export default ChatSidebar;
