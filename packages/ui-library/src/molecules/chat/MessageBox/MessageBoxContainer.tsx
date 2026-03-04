import React, { PureComponent, ReactNode } from 'react';
import { IMessageBoxProps, IMessageBoxState, IMessageData, IUserData } from './interfaces/IMessageBox';
import MessageBox from './MessageBox';

/**
 * MessageBox Container Component
 * 
 * Container component that manages all business logic for message display,
 * including user data loading, message status tracking, typing indicators,
 * and message interactions.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class MessageBoxContainer extends PureComponent<IMessageBoxProps, IMessageBoxState> {
    static displayName = 'MessageBoxContainer';

    /**
     * Get initial state for component
     */
    state: IMessageBoxState = {
        isHovering: false,
        isDeleting: false,
        isMarkingRead: false,
        userData: null,
        isOwnMessage: false,
        messageStatus: 'sent'
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.loadUserData();
        this.updateMessageStatus();
        this.updateOwnershipStatus();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IMessageBoxProps): void {
        if (prevProps.message.id !== this.props.message.id) {
            this.loadUserData();
            this.updateMessageStatus();
        }

        if (prevProps.currentUser !== this.props.currentUser) {
            this.updateOwnershipStatus();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.clearHoverTimeout();
    }

    /**
     * Load user data for message
     */
    private loadUserData = async (): Promise<void> => {
        const { message, currentUser } = this.props;

        try {
            this.setState({ isMarkingRead: true });

            // In a real implementation, this would fetch user data from a service
            // For now, we'll simulate with current user or a default
            const userData = message.senderId === currentUser?.id
                ? currentUser
                : await this.mockFetchUserData(message.senderId);

            this.setState({
                userData,
                isMarkingRead: false,
                isOwnMessage: message.senderId === currentUser?.id
            });
        } catch (error) {
            this.setState({
                error: error as Error,
                isMarkingRead: false
            });
        }
    };

    /**
     * Mock fetch user data (in real implementation, this would use a service)
     */
    private mockFetchUserData = async (senderId: string): Promise<IUserData> => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 300));

        return {
            id: senderId,
            username: `User${senderId}`,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${senderId}`,
            isOnline: Math.random() > 0.5
        };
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
     * Handle message hover
     */
    private handleMouseEnter = (): void => {
        this.clearHoverTimeout();
        this.hoverTimeout = setTimeout(() => {
            this.setState({ isHovering: true });
        }, 100);
    };

    /**
     * Handle message leave
     */
    private handleMouseLeave = (): void => {
        this.clearHoverTimeout();
        this.setState({ isHovering: false });
    };

    /**
     * Handle message click
     */
    private handleMessageClick = (): void => {
        const { message, onClick } = this.props;
        onClick?.(message.id);
    };

    /**
     * Handle delete message
     */
    private handleDelete = async (): Promise<void> => {
        const { message, onDelete } = this.props;

        if (!onDelete) return;

        try {
            this.setState({ isDeleting: true });

            // Simulate delete operation
            await new Promise(resolve => setTimeout(resolve, 500));

            onDelete(message.id);
            this.setState({ isDeleting: false });
        } catch (error) {
            this.setState({
                error: error as Error,
                isDeleting: false
            });
        }
    };

    /**
     * Handle mark as read
     */
    private handleMarkAsRead = async (): Promise<void> => {
        const { message, onMarkAsRead } = this.props;

        if (!onMarkAsRead || message.isSeen) return;

        try {
            this.setState({ isMarkingRead: true });

            // Simulate mark as read operation
            await new Promise(resolve => setTimeout(resolve, 300));

            onMarkAsRead(message.id);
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
     * Clear hover timeout
     */
    private clearHoverTimeout = (): void => {
        if (this.hoverTimeout) {
            clearTimeout(this.hoverTimeout);
            this.hoverTimeout = null;
        }
    };

    /**
     * Clear loading state
     */
    private clearLoading = (): void => {
        this.setState({ 
            isMarkingRead: false,
            isDeleting: false
        });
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
            message,
            currentUser,
            showDelete = true,
            showTimestamp = true,
            showAvatar = true,
            showStatus = true,
            className,
            style,
            testId
        } = this.props;

        const { 
            isHovering,
            isDeleting,
            isMarkingRead,
            userData,
            isOwnMessage,
            messageStatus
        } = this.state;

        return (
            <MessageBox
                message={message}
                currentUser={currentUser}
                isHovering={isHovering}
                isDeleting={isDeleting}
                isMarkingRead={isMarkingRead}
                userData={userData}
                isOwnMessage={isOwnMessage}
                messageStatus={messageStatus}
                showDelete={showDelete}
                showTimestamp={showTimestamp}
                showAvatar={showAvatar}
                showStatus={showStatus}
                className={className}
                style={style}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onClick={this.handleMessageClick}
                onDelete={this.handleDelete}
                onMarkAsRead={this.handleMarkAsRead}
                onClearLoading={this.clearLoading}
                onClearError={this.clearError}
                testId={testId}
            />
        );
    }

    /**
     * Hover timeout for debouncing
     */
    private hoverTimeout: NodeJS.Timeout | null = null;
}

export default MessageBoxContainer;
