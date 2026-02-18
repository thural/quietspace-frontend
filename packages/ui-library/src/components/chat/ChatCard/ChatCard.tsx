import React, { PureComponent } from 'react';
import { useParams } from "react-router-dom";
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { Container } from "@/shared/ui/components/layout/Container";
import { FlexContainer } from "@/shared/ui/components/layout/FlexContainer";
import Typography from "@shared/Typography";
import UserAvatarPhoto from "@/shared/UserAvatarPhoto";
import { IChatCardProps, IChatCardState } from './interfaces/IChatCard';

/**
 * ChatCard Component - Class-based implementation
 * 
 * Displays a chat card with user avatar, name, and recent message.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class ChatCard extends BaseClassComponent<IChatCardProps, IChatCardState> {
    private chatIdFromParams: string | undefined;

    constructor(props: IChatCardProps) {
        super(props);
        this.chatIdFromParams = undefined;
    }

    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.updateOnlineStatus();
    }

    componentDidUpdate(prevProps: IChatCardProps): void {
        if (prevProps.chat.contactId !== this.props.chat.contactId) {
            this.updateOnlineStatus();
        }
    }

    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Update online status based on chat data
     */
    private updateOnlineStatus = (): void => {
        const isOnline = this.props.chat.isActive || false;
        this.setState({ isOnline });
    };

    /**
     * Handle mouse enter event
     */
    private handleMouseEnter = (): void => {
        this.setState({ isHovered: true });
    };

    /**
     * Handle mouse leave event
     */
    private handleMouseLeave = (): void => {
        this.setState({ isHovered: false });
    };

    /**
     * Handle chat card click
     */
    private handleClick = (): void => {
        const { onClick, onChatSelect, chat } = this.props;

        if (onClick) {
            onClick();
        }

        if (onChatSelect) {
            onChatSelect(chat.id);
        }
    };

    /**
     * Get chat card styling classes
     */
    private getChatCardClasses = (): string => {
        const baseClass = 'chat-card';
        const isSelected = this.getIsSelected();
        const isCompact = this.props.compact || false;

        return [
            baseClass,
            isSelected ? 'selected' : '',
            isCompact ? 'compact' : '',
            this.state.isHovered ? 'hovered' : '',
            this.props.className || ''
        ].filter(Boolean).join(' ');
    };

    /**
     * Determine if chat is currently selected
     */
    private getIsSelected = (): boolean => {
        const { isSelected, chat } = this.props;

        // Get chatId from URL params if available
        this.chatIdFromParams = this.chatIdFromParams || useParams().chatId;
        const isCurrentlySelected = this.chatIdFromParams === chat.id;

        return isSelected || isCurrentlySelected;
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <Container className="chat-card loading">
                <div className="skeleton-avatar" />
                <FlexContainer className="chat-details">
                    <div className="skeleton-text" />
                    <div className="skeleton-text small" />
                </FlexContainer>
            </Container>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <Container className="chat-card error">
                <Typography size="sm" color="error">
                    Error loading chat: {error?.message}
                </Typography>
            </Container>
        );
    };

    /**
     * Render online status indicator
     */
    private renderOnlineStatus = (): React.ReactNode => {
        if (!this.props.showOnlineStatus) {
            return null;
        }

        const { isOnline, isTyping } = this.state;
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
    private renderUnreadCount = (): React.ReactNode => {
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
    private renderTimestamp = (): React.ReactNode => {
        const { chat, showTimestamp } = this.props;

        if (!showTimestamp || !chat.timestamp) {
            return null;
        }

        const formattedTime = new Date(chat.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        return (
            <Typography size="xs" className="timestamp">
                {formattedTime}
            </Typography>
        );
    };

    /**
     * Main render method
     */
    render(): React.ReactNode {
        const { chat, avatarSize = 'sm', testId } = this.props;
        const { hasError, error } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state (if needed)
        if (!chat) {
            return this.renderLoadingState();
        }

        const isSelected = this.getIsSelected();
        const chatCardClasses = this.getChatCardClasses();

        return (
            <Container
                id={chat.contactId}
                className={chatCardClasses}
                onClick={this.handleClick}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                data-testid={testId}
                data-chat-id={chat.id}
                data-selected={isSelected}
            >
                {/* User Avatar */}
                <UserAvatarPhoto
                    userId={chat.contactId}
                    size={avatarSize}
                    avatar={chat.avatar}
                    showOnlineStatus={this.props.showOnlineStatus}
                    isOnline={this.state.isOnline}
                />

                {/* Chat Details */}
                <FlexContainer className="chat-details" direction="column" alignItems="flex-start">
                    {/* Username */}
                    <Typography
                        size="sm"
                        weight={isSelected ? 'semibold' : 'normal'}
                        className="username"
                        lineClamp={1}
                    >
                        {chat.username}
                    </Typography>

                    {/* Recent Message */}
                    <Typography
                        size="xs"
                        color="secondary"
                        className="recent-text"
                        lineClamp={1}
                    >
                        {chat.recentText}
                    </Typography>

                    {/* Timestamp */}
                    {this.renderTimestamp()}
                </FlexContainer>

                {/* Status and Badges */}
                <div className="card-badges">
                    {this.renderOnlineStatus()}
                    {this.renderUnreadCount()}
                </div>
            </Container>
        );
    }
}

export default ChatCard;