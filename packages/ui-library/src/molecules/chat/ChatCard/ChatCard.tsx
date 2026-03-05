import React, { PureComponent, ReactNode } from 'react';
import { IChatCardData } from './interfaces/IChatCard';
import { ChatSkeleton } from '../../skeletons/ChatSkeleton';
import { AsyncState } from '../../AsyncState';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Extended props for ChatCard presentational component
 */
interface IChatCardPresentationalProps {
    chat: IChatCardData;
    isHovered?: boolean;
    isOnline?: boolean;
    isTyping?: boolean;
    error?: Error | null;
    isSelected?: boolean;
    showUnreadCount?: boolean;
    showTimestamp?: boolean;
    avatarSize?: 'sm' | 'md' | 'lg';
    showOnlineStatus?: boolean;
    compact?: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    onClick?: () => void;
    onClearError?: () => void;
    className?: string;
    testId?: string;
    theme: ThemeTokens
}

/**
 * ChatCard presentational component for chat display.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by ChatCardContainer.
 */
export class ChatCard extends PureComponent<IChatCardPresentationalProps> {
    static displayName = 'ChatCard';

    /**
     * Get chat card styling classes
     */
    private getChatCardClasses = (): string => {
        const { isSelected, compact, isHovered, className } = this.props;

        const baseClasses = [
            'chat-card',
            isSelected ? 'selected' : '',
            compact ? 'compact' : '',
            isHovered ? 'hovered' : '',
            className || ''
        ].filter(Boolean).join(' ');

        return baseClasses;
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => {
        return (
            <ChatSkeleton
                theme={this.props.theme}
                count={1}
                variant="card"
                showAvatar={true}
                showLastMessage={true}
                showTimestamp={true}
                className="chat-card loading"
            />
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        const { error, onClearError } = this.props;

        if (!error) {
            return null;
        }

        return (
            <AsyncState
                theme={this.props.theme}
                state="error"
                error={{
                    message: `Error loading chat: ${error.message}`,
                    showDismiss: !!onClearError,
                    onDismiss: onClearError
                }}
            />
        );
    };

    /**
     * Render online status indicator
     */
    private renderOnlineStatus = (): ReactNode => {
        const { showOnlineStatus, isOnline, isTyping } = this.props;

        if (!showOnlineStatus) {
            return null;
        }

        const statusClass = isOnline ? 'online' : 'offline';
        const typingClass = isTyping ? 'typing' : '';

        return (
            <div className={`status-indicator ${statusClass} ${typingClass}`}>
                <span className="status-dot" />
                {isTyping && <span className="typing-indicator">...</span>}
            </div>
        );
    };

    /**
     * Render unread count badge
     */
    private renderUnreadCount = (): ReactNode => {
        const { chat, showUnreadCount } = this.props;

        if (!showUnreadCount || !chat.unreadCount || chat.unreadCount <= 0) {
            return null;
        }

        return (
            <div className="unread-badge">
                <span className="unread-count">{chat.unreadCount}</span>
            </div>
        );
    };

    /**
     * Render timestamp
     */
    private renderTimestamp = (): ReactNode => {
        const { chat, showTimestamp } = this.props;

        if (!showTimestamp || !chat.timestamp) {
            return null;
        }

        const formattedTime = new Date(chat.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        return (
            <span style={{ fontSize: '12px', color: '#666' }}>
                {formattedTime}
            </span>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            chat,
            avatarSize = 'sm',
            testId,
            error,
            onMouseEnter,
            onMouseLeave,
            onClick
        } = this.props;

        // Handle error state
        if (error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (!chat) {
            return this.renderLoadingState();
        }

        const { isSelected } = this.props;
        const chatCardClasses = this.getChatCardClasses();

        return (
            <div
                id={chat.contactId}
                className={chatCardClasses}
                onClick={onClick}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                data-testid={testId}
                data-chat-id={chat.id}
                data-selected={isSelected}
                style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out',
                    backgroundColor: isSelected ? '#f0f9ff' : 'white'
                }}
            >
                {/* User Avatar */}
                <div
                    style={{
                        width: avatarSize === 'sm' ? '40px' : avatarSize === 'md' ? '48px' : '56px',
                        height: avatarSize === 'sm' ? '40px' : avatarSize === 'md' ? '48px' : '56px',
                        borderRadius: '50%',
                        backgroundColor: '#e5e7eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        marginRight: '12px'
                    }}
                >
                    {chat.avatar ? (
                        <img
                            src={chat.avatar}
                            alt={chat.username}
                            style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                        />
                    ) : (
                        <span>{chat.username.charAt(0).toUpperCase()}</span>
                    )}
                </div>

                {/* Chat Details */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    {/* Username */}
                    <div
                        style={{
                            fontSize: '14px',
                            fontWeight: isSelected ? '600' : '400',
                            color: '#1f2937',
                            marginBottom: '4px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {chat.username}
                    </div>

                    {/* Recent Message */}
                    <div
                        style={{
                            fontSize: '12px',
                            color: '#6b7280',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            marginBottom: '4px'
                        }}
                    >
                        {chat.recentText}
                    </div>

                    {/* Timestamp */}
                    {this.renderTimestamp()}
                </div>

                {/* Status and Badges */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    {this.renderOnlineStatus()}
                    {this.renderUnreadCount()}
                </div>
            </div>
        );
    }
}

export default ChatCard;
