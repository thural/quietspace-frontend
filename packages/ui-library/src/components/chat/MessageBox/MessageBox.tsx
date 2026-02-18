import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IMessageBoxProps, IMessageBoxState, IMessageData, IUserData } from './interfaces/IMessageBox';

/**
 * MessageBox Component - Class-based implementation
 * 
 * Displays a message and provides options for deletion and interaction.
 * Manages hover states, user data, and message status.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class MessageBox extends BaseClassComponent<IMessageBoxProps, IMessageBoxState> {
    private messageService: MessageService;
    private hoverTimeout: NodeJS.Timeout | null = null;

    constructor(props: IMessageBoxProps) {
        super(props);
        this.messageService = new MessageService();
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.loadUserData();
        this.updateMessageStatus();
    }

    override componentDidUpdate(prevProps: IMessageBoxProps): void {
        if (prevProps.message.id !== this.props.message.id) {
            this.loadUserData();
            this.updateMessageStatus();
        }

        if (prevProps.currentUser !== this.props.currentUser) {
            this.updateOwnershipStatus();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.clearHoverTimeout();
    }

    /**
     * Load user data for the message
     */
    private loadUserData = async (): Promise<void> => {
        const { message, currentUser } = this.props;

        try {
            this.setState({ isLoading: true });

            // In a real implementation, this would fetch user data from a service
            // For now, we'll simulate with the current user or a default
            const userData = message.senderId === currentUser?.id
                ? currentUser
                : {
                    id: message.senderId,
                    username: 'Unknown User',
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${message.senderId}`,
                    isOnline: false
                };

            this.setState({
                userData,
                isLoading: false,
                isOwnMessage: message.senderId === currentUser?.id
            });
        } catch (error) {
            this.setState({
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Update message status based on seen status
     */
    private updateMessageStatus = (): void => {
        const { message } = this.props;

        let status: 'sent' | 'delivered' | 'read' = 'sent';

        if (message.isSeen) {
            status = 'read';
        } else if (message.metadata?.delivered) {
            status = 'delivered';
        }

        this.setState({ messageStatus: status });
    };

    /**
     * Update ownership status
     */
    private updateOwnershipStatus = (): void => {
        const { message, currentUser } = this.props;
        const isOwnMessage = message.senderId === currentUser?.id;

        this.setState({ isOwnMessage });
    };

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (): void => {
        this.clearHoverTimeout();
        this.setState({ isHovering: true });
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (): void => {
        // Add a small delay before clearing hover state
        this.hoverTimeout = setTimeout(() => {
            this.setState({ isHovering: false });
        }, 100);
    };

    /**
     * Clear hover timeout
     */
    private clearHoverTimeout = (): void => {
        if (this.hoverTimeout) {
            clearTimeout(this.hoverTimeout);
            this.hoverTimeout = null;
        }
    };

    /**
     * Handle message deletion
     */
    private handleDeleteMessage = async (): Promise<void> => {
        const { message, onDelete } = this.props;

        if (this.state.isDeleting) {
            return;
        }

        try {
            this.setState({ isDeleting: true });

            if (onDelete) {
                await onDelete(message.id);
            } else {
                // Use default delete handler from service
                await this.messageService.deleteMessage(message.id);
            }

            this.setState({ isDeleting: false });
        } catch (error) {
            this.setState({
                error: error as Error,
                isDeleting: false
            });
        }
    };

    /**
     * Handle message click
     */
    private handleMessageClick = (): void => {
        const { message, onClick, onMarkAsRead } = this.props;

        if (onClick) {
            onClick(message.id);
        }

        // Mark as read if not already read
        if (!message.isSeen && onMarkAsRead) {
            this.handleMarkAsRead();
        }
    };

    /**
     * Handle mark as read
     */
    private handleMarkAsRead = async (): Promise<void> => {
        const { message, onMarkAsRead } = this.props;

        if (this.state.isMarkingRead || message.isSeen) {
            return;
        }

        try {
            this.setState({ isMarkingRead: true });

            if (onMarkAsRead) {
                await onMarkAsRead(message.id);
            } else {
                await this.messageService.markAsRead(message.id);
            }

            this.setState({
                isMarkingRead: false,
                messageStatus: 'read'
            });
        } catch (error) {
            this.setState({
                error: error as Error,
                isMarkingRead: false
            });
        }
    };

    /**
     * Get message card props
     */
    private getMessageCardProps = (): any => {
        const { message, showTimestamp = true, showAvatar = true, showStatus = true } = this.props;
        const { userData, isOwnMessage, messageStatus, isHovering } = this.state;

        return {
            message: message.text,
            sender: userData || {
                name: 'Unknown User',
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${message.senderId}`
            },
            timestamp: showTimestamp ? new Date(message.createDate || Date.now()).toLocaleString() : undefined,
            isOwn: isOwnMessage,
            status: messageStatus,
            showDelete: isOwnMessage && isHovering && this.props.showDelete !== false,
            showAvatar,
            showStatus,
            onDelete: this.handleDeleteMessage,
            onClick: this.handleClick,
            attachments: message.attachments,
            type: message.type
        };
    };

    /**
     * Handle card click
     */
    private handleClick = (): void => {
        console.log(`Message clicked: ${this.props.message.id}`);
        this.handleMessageClick();
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <div className="message-box loading">
                <div className="skeleton-avatar" />
                <div className="skeleton-content">
                    <div className="skeleton-text" />
                    <div className="skeleton-text small" />
                </div>
            </div>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <div className="message-box error">
                <div className="error-message">
                    Error loading message: {error?.message}
                </div>
            </div>
        );
    };

    /**
     * Render message status indicator
     */
    private renderStatusIndicator = (): React.ReactNode => {
        const { showStatus } = this.props;
        const { messageStatus, isOwnMessage } = this.state;

        if (!showStatus || !isOwnMessage) {
            return null;
        }

        const statusIcons = {
            sent: '✓',
            delivered: '✓✓',
            read: '✓✓'
        };

        return (
            <div className={`status-indicator ${messageStatus}`}>
                <span className="status-icon">{statusIcons[messageStatus]}</span>
            </div>
        );
    };

    /**
     * Render timestamp
     */
    private renderTimestamp = (): React.ReactNode => {
        const { message, showTimestamp = true } = this.props;

        if (!showTimestamp || !message.createDate) {
            return null;
        }

        const formattedTime = new Date(message.createDate).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        return (
            <div className="timestamp">
                {formattedTime}
            </div>
        );
    };

    /**
     * Render delete button
     */
    private renderDeleteButton = (): React.ReactNode => {
        const { showDelete = true } = this.props;
        const { isHovering, isOwnMessage, isDeleting } = this.state;

        if (!showDelete || !isOwnMessage || !isHovering || isDeleting) {
            return null;
        }

        return (
            <button
                className="delete-button"
                onClick={this.handleDeleteMessage}
                disabled={isDeleting}
                aria-label="Delete message"
            >
                🗑️
            </button>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { className = '', style, testId } = this.props;
        const { hasError, error, isLoading, isOwnMessage } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading) {
            return this.renderLoadingState();
        }

        const messageCardProps = this.getMessageCardProps();
        const boxClasses = [
            'message-box',
            isOwnMessage ? 'own-message' : 'other-message',
            this.state.isHovering ? 'hovering' : '',
            className
        ].filter(Boolean).join(' ');

        return (
            <div
                className={boxClasses}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                style={style}
                data-testid={testId}
                data-message-id={this.props.message.id}
                data-own-message={isOwnMessage}
                data-status={this.state.messageStatus}
            >
                {/* Message Content */}
                <div className="message-content">
                    {/* This would render the actual MessageCard component */}
                    <div className="message-card-placeholder">
                        <div className="message-header">
                            {this.props.showAvatar && this.state.userData && (
                                <div className="avatar">
                                    <img
                                        src={this.state.userData.avatar}
                                        alt={this.state.userData.username}
                                        className="user-avatar"
                                    />
                                </div>
                            )}
                            <div className="message-info">
                                <div className="sender-name">
                                    {this.state.userData?.username || 'Unknown User'}
                                </div>
                                {this.renderTimestamp()}
                            </div>
                            <div className="message-actions">
                                {this.renderStatusIndicator()}
                                {this.renderDeleteButton()}
                            </div>
                        </div>
                        <div className="message-body">
                            {this.props.message.text}
                        </div>
                        {this.props.message.attachments && (
                            <div className="message-attachments">
                                {this.props.message.attachments.map((attachment, index) => (
                                    <div key={index} className="attachment">
                                        📎 {attachment.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
}

/**
 * Message service class for handling message operations
 */
class MessageService {
    async deleteMessage(messageId: string): Promise<void> {
        // In a real implementation, this would call an API
        console.log('Deleting message:', messageId);
    }

    async markAsRead(messageId: string): Promise<void> {
        // In a real implementation, this would call an API
        console.log('Marking message as read:', messageId);
    }
}

/**
 * Memoized version of the MessageBox component for performance optimization.
 */
const MemoizedMessageBox = React.memo(MessageBox, (prevProps, nextProps) =>
    prevProps.message.id === nextProps.message.id &&
    prevProps.message.text === nextProps.message.text &&
    prevProps.message.isSeen === nextProps.message.isSeen
);

export { MessageBox, MemoizedMessageBox };
export default MessageBox;