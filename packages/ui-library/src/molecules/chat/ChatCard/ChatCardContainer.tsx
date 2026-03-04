import React, { PureComponent, ReactNode } from 'react';
import { IChatCardData, IChatCardProps, IChatCardState } from './interfaces/IChatCard';
import ChatCard from './ChatCard';

/**
 * Chat Card Container State
 */
interface IChatCardContainerState {
    isMounted: boolean;
    isHovered: boolean;
    isOnline: boolean;
    isTyping: boolean;
    error?: Error | null;
}

/**
 * Chat Card Container Component
 * 
 * Container component that manages all business logic for chat card display,
 * including online status, hover states, and user interactions.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class ChatCardContainer extends PureComponent<IChatCardProps, IChatCardContainerState> {
    static displayName = 'ChatCardContainer';

    /**
     * Get initial state for component
     */
    state: IChatCardContainerState = {
        isMounted: false,
        isHovered: false,
        isOnline: false,
        isTyping: false,
        error: null
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.updateOnlineStatus();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IChatCardProps): void {
        if (prevProps.chat.contactId !== this.props.chat.contactId) {
            this.updateOnlineStatus();
        }
    }

    /**
     * Component will unmount
     */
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

        try {
            if (onClick) {
                onClick();
            }

            if (onChatSelect) {
                onChatSelect(chat.id);
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Chat selection failed';
            this.setState({ error: error as Error });
            console.error('Chat card click failed:', error);
        }
    };

    /**
     * Clear error
     */
    private clearError = (): void => {
        this.setState({ error: null });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { chat } = this.props;
        const {
            isHovered,
            isOnline,
            isTyping,
            error
        } = this.state;

        return (
            <ChatCard
                chat={chat}
                isHovered={isHovered}
                isOnline={isOnline}
                isTyping={isTyping}
                error={error}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onClick={this.handleClick}
                onClearError={this.clearError}
                isSelected={this.props.isSelected}
                showUnreadCount={this.props.showUnreadCount}
                showTimestamp={this.props.showTimestamp}
                avatarSize={this.props.avatarSize}
                showOnlineStatus={this.props.showOnlineStatus}
                compact={this.props.compact}
            />
        );
    }
}

export default ChatCardContainer;
