import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { ChatHeadline as ChatHeadlineStyles } from "../../styles/chatHeadlineStyles";
import { FlexContainer, Title } from "@/shared/ui/components";
import { IChatHeadlineProps, IChatHeadlineState, ConsumerFn } from './interfaces/IChatHeadline';

/**
 * ChatHeadline Component - Class-based implementation
 * 
 * Displays the chat header with the recipient's avatar, name, and menu.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class ChatHeadline extends BaseClassComponent<IChatHeadlineProps, IChatHeadlineState> {
    constructor(props: IChatHeadlineProps) {
        super(props);
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.loadUserStatus();
    }

    override componentDidUpdate(prevProps: IChatHeadlineProps): void {
        if (prevProps.userId !== this.props.userId) {
            this.loadUserStatus();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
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
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <ChatHeadlineStyles className="loading">
                <div className="skeleton-avatar" />
                <div className="skeleton-title" />
                <div className="skeleton-menu" />
            </ChatHeadlineStyles>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <ChatHeadlineStyles className="error">
                <Title variant="h5" color="error">
                    Error loading chat header: {error?.message}
                </Title>
            </ChatHeadlineStyles>
        );
    };

    /**
     * Render online status indicator
     */
    private renderOnlineStatus = (): React.ReactNode => {
        const { showOnlineStatus } = this.props;
        const { isOnline } = this.state;

        if (!showOnlineStatus) {
            return null;
        }

        return (
            <div className={`online-status ${isOnline ? 'online' : 'offline'}`}>
                <span className="status-dot" />
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            userId,
            recipientName,
            showMenu = true,
            showAvatar = true,
            subtitle,
            testId
        } = this.props;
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
            <ChatHeadlineStyles
                className="chat-headline"
                data-testid={testId}
            >
                {/* User Avatar */}
                {showAvatar && (
                    <div className="avatar-container" onClick={this.handleAvatarClick}>
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`}
                            alt={`${recipientName} avatar`}
                            className="user-avatar"
                        />
                        {this.renderOnlineStatus()}
                    </div>
                )}

                {/* Chat Information */}
                <FlexContainer
                    className="chat-info"
                    direction="column"
                    alignItems="flex-start"
                    flex={1}
                >
                    <Title
                        variant="h5"
                        className="recipient-name"
                        onClick={this.handleTitleClick}
                    >
                        {recipientName}
                    </Title>

                    {subtitle && (
                        <p className="subtitle">{subtitle}</p>
                    )}
                </FlexContainer>

                {/* Chat Menu */}
                {showMenu && (
                    <div className="menu-container">
                        <button
                            className="menu-button"
                            onClick={this.handleMenuToggle}
                            aria-label="Chat menu"
                        >
                            ⋮
                        </button>

                        {this.state.isMenuOpen && (
                            <div className="menu-dropdown">
                                <button onClick={this.handleDeleteChat}>
                                    Delete Chat
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </ChatHeadlineStyles>
        );
    }
}

export default ChatHeadline;