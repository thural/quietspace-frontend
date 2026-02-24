import React, { PureComponent, ReactNode } from 'react';
import { IMessageBoxProps, IMessageData, IUserData } from './interfaces/IMessageBox';

/**
 * Extended props for MessageBox presentational component
 */
interface IMessageBoxPresentationalProps {
    message: IMessageData;
    currentUser?: IUserData;
    isHovering?: boolean;
    isDeleting?: boolean;
    isMarkingRead?: boolean;
    userData?: IUserData | null;
    isOwnMessage?: boolean;
    messageStatus?: 'sent' | 'delivered' | 'read';
    showDelete?: boolean;
    showTimestamp?: boolean;
    showAvatar?: boolean;
    showStatus?: boolean;
    onDelete?: (messageId: string) => void;
    onMarkAsRead?: (messageId: string) => void;
    onClick?: (messageId: string) => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    onClearLoading?: () => void;
    onClearError?: () => void;
    className?: string;
    style?: React.CSSProperties;
    testId?: string;
    error?: Error | null;
}

/**
 * MessageBox presentational component for message display.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by MessageBoxContainer.
 */
export class MessageBox extends PureComponent<IMessageBoxPresentationalProps> {
    static displayName = 'MessageBox';

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1rem'
        }}>
            <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                animation: 'spin 1s linear infinite'
            }}></div>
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
                padding: '0.5rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '4px',
                color: '#dc2626',
                marginBottom: '0.5rem'
            }}>
                <p style={{ margin: 0, fontSize: '12px' }}>Error: {error.message}</p>
            </div>
        );
    };

    /**
     * Render message avatar
     */
    private renderAvatar = (): ReactNode => {
        const { showAvatar = true, userData, isOwnMessage } = this.props;

        if (!showAvatar || !userData) return null;

        return (
            <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: isOwnMessage ? '#3b82f6' : '#10b981',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold',
                marginRight: '8px',
                flexShrink: 0,
                position: 'relative'
            }}>
                {userData.avatar ? (
                    <img
                        src={userData.avatar}
                        alt={userData.username}
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            objectFit: 'cover'
                        }}
                    />
                ) : (
                    <span>{userData.username.charAt(0)?.toUpperCase() || 'U'}</span>
                )}

                {/* Online status indicator */}
                {userData.isOnline && (
                    <div style={{
                        position: 'absolute',
                        bottom: '0',
                        right: '0',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#10b981',
                        border: '2px solid white'
                    }}></div>
                )}
            </div>
        );
    };

    /**
     * Render message content
     */
    private renderMessageContent = (): ReactNode => {
        const { message, isOwnMessage } = this.props;

        if (message.type === 'image') {
            return (
                <div style={{
                    backgroundColor: isOwnMessage ? '#3b82f6' : '#f3f4f6',
                    color: isOwnMessage ? 'white' : '#111827',
                    padding: '8px',
                    borderRadius: '8px',
                    maxWidth: '200px'
                }}>
                    <img
                        src={message.attachments?.[0]?.url}
                        alt="Image attachment"
                        style={{
                            width: '100%',
                            borderRadius: '4px',
                            maxHeight: '150px',
                            objectFit: 'cover'
                        }}
                    />
                </div>
            );
        }

        if (message.type === 'file') {
            return (
                <div style={{
                    backgroundColor: isOwnMessage ? '#3b82f6' : '#f3f4f6',
                    color: isOwnMessage ? 'white' : '#111827',
                    padding: '8px',
                    borderRadius: '8px',
                    maxWidth: '200px'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <div style={{
                            width: '24px',
                            height: '24px',
                            backgroundColor: '#6b7280',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '12px'
                        }}>
                            📎
                        </div>
                        <div>
                            <div style={{ fontSize: '14px', fontWeight: '500' }}>
                                {message.attachments?.[0]?.name}
                            </div>
                            {message.attachments?.[0]?.size && (
                                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                                    ({(message.attachments[0].size / 1024).toFixed(1)} KB)
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div style={{
                backgroundColor: isOwnMessage ? '#3b82f6' : '#f3f4f6',
                color: isOwnMessage ? 'white' : '#111827',
                padding: '8px 12px',
                borderRadius: '8px',
                maxWidth: '300px',
                wordWrap: 'break-word'
            }}>
                {message.text}
            </div>
        );
    };

    /**
     * Render message status
     */
    private renderMessageStatus = (): ReactNode => {
        const { showStatus = true, messageStatus = 'sent', isDeleting, isMarkingRead } = this.props;

        if (!showStatus || isDeleting || isMarkingRead) return null;

        const statusConfig = {
            sent: { icon: '✓', color: '#6b7280' },
            delivered: { icon: '✓✓', color: '#6b7280' },
            read: { icon: '✓✓', color: '#10b981' }
        };

        const config = statusConfig[messageStatus] || statusConfig.sent;

        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                marginLeft: '4px',
                fontSize: '12px',
                color: config.color
            }}>
                {config.icon}
            </div>
        );
    };

    /**
     * Render timestamp
     */
    private renderTimestamp = (): ReactNode => {
        const { showTimestamp = true, message } = this.props;

        if (!showTimestamp) return null;

        const date = typeof message.createDate === 'string'
            ? new Date(message.createDate)
            : message.createDate;

        return (
            <div style={{
                fontSize: '11px',
                color: '#9ca3af',
                marginTop: '4px',
                textAlign: 'right'
            }}>
                {date.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                })}
            </div>
        );
    };

    /**
     * Render action buttons
     */
    private renderActionButtons = (): ReactNode => {
        const {
            message,
            showDelete = true,
            isOwnMessage = false,
            isHovering = false,
            isDeleting,
            isMarkingRead,
            onDelete,
            onMarkAsRead
        } = this.props;

        if (!showDelete || !isOwnMessage || !isHovering || isDeleting || isMarkingRead) return null;

        return (
            <div style={{
                display: 'flex',
                gap: '8px',
                marginTop: '8px'
            }}>
                {!message.isSeen && onMarkAsRead && (
                    <button
                        onClick={() => onMarkAsRead(message.id)}
                        disabled={isMarkingRead}
                        style={{
                            background: 'none',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '12px',
                            cursor: isMarkingRead ? 'not-allowed' : 'pointer',
                            color: '#6b7280'
                        }}
                        onMouseEnter={(e) => {
                            if (!isMarkingRead) {
                                e.currentTarget.style.backgroundColor = '#f3f4f6';
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                    >
                        {isMarkingRead ? 'Marking...' : 'Mark as read'}
                    </button>
                )}

                {onDelete && (
                    <button
                        onClick={() => onDelete(message.id)}
                        disabled={isDeleting}
                        style={{
                            background: 'none',
                            border: '1px solid #ef4444',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '12px',
                            cursor: isDeleting ? 'not-allowed' : 'pointer',
                            color: '#ef4444'
                        }}
                        onMouseEnter={(e) => {
                            if (!isDeleting) {
                                e.currentTarget.style.backgroundColor = '#fef2f2';
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                )}
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            message,
            isOwnMessage,
            isDeleting,
            isMarkingRead,
            error,
            className,
            style,
            testId,
            onMouseEnter,
            onMouseLeave,
            onClick
        } = this.props;

        if (isDeleting || isMarkingRead) return this.renderLoadingState();
        if (error) return this.renderErrorState();

        return (
            <div
                className={className}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isOwnMessage ? 'flex-end' : 'flex-start',
                    marginBottom: '12px',
                    padding: '0 16px',
                    ...style
                }}
                data-testid={testId}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                onClick={() => onClick?.(message.id)}
            >
                <div style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    maxWidth: '70%',
                    gap: '8px'
                }}>
                    {this.renderAvatar()}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {this.renderMessageContent()}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {this.renderMessageStatus()}
                            {this.renderTimestamp()}
                        </div>
                        {this.renderActionButtons()}
                    </div>
                </div>
            </div>
        );
    }
}

export default MessageBox;
