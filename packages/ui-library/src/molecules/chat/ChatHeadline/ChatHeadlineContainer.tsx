import React, { PureComponent, ReactNode } from 'react';
import { IChatHeadlineProps, IChatHeadlineState } from './interfaces/IChatHeadline';
import ChatHeadline from './ChatHeadline';

/**
 * ChatHeadline Container Component
 * 
 * Container component that manages all business logic for chat header display,
 * including user status, avatar management, and menu interactions.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class ChatHeadlineContainer extends PureComponent<IChatHeadlineProps, IChatHeadlineState> {
    static displayName = 'ChatHeadlineContainer';

    /**
     * Get initial state for component
     */
    state: IChatHeadlineState = {
        isOnline: false,
        isMenuOpen: false,
        isLoading: false
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.loadUserStatus();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IChatHeadlineProps): void {
        if (prevProps.userId !== this.props.userId) {
            this.loadUserStatus();
        }
    }

    /**
     * Load user online status
     */
    private loadUserStatus = (): void => {
        // In a real implementation, this would fetch user status from a service
        // For now, we'll simulate with a default value
        this.setState({
            isOnline: true,
            isLoading: false
        });
    };

    /**
     * Handle avatar click
     */
    private handleAvatarClick = (): void => {
        const { onAvatarClick } = this.props;
        if (onAvatarClick) {
            onAvatarClick();
        }
    };

    /**
     * Handle title click
     */
    private handleTitleClick = (): void => {
        const { onTitleClick } = this.props;
        if (onTitleClick) {
            onTitleClick();
        }
    };

    /**
     * Handle menu toggle
     */
    private handleMenuToggle = (): void => {
        this.setState(prevState => ({
            isMenuOpen: !prevState.isMenuOpen
        }));
    };

    /**
     * Handle chat deletion
     */
    private handleDeleteChat = (): void => {
        const { handleDeleteChat } = this.props;
        if (handleDeleteChat) {
            handleDeleteChat();
        }
        this.setState({ isMenuOpen: false });
    };

    /**
     * Clear loading state
     */
    private clearLoading = (): void => {
        this.setState({ isLoading: false });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { 
            userId,
            recipientName,
            showMenu = true,
            showAvatar = true,
            showOnlineStatus = true,
            subtitle,
            testId
        } = this.props;

        const { 
            isOnline, 
            isMenuOpen, 
            isLoading 
        } = this.state;

        return (
            <ChatHeadline
                userId={userId}
                recipientName={recipientName}
                isOnline={isOnline}
                isMenuOpen={isMenuOpen}
                isLoading={isLoading}
                showMenu={showMenu}
                showAvatar={showAvatar}
                showOnlineStatus={showOnlineStatus}
                subtitle={subtitle}
                onAvatarClick={this.handleAvatarClick}
                onTitleClick={this.handleTitleClick}
                onMenuToggle={this.handleMenuToggle}
                onDeleteChat={this.handleDeleteChat}
                onClearLoading={this.clearLoading}
                testId={testId}
            />
        );
    }
}

export default ChatHeadlineContainer;
