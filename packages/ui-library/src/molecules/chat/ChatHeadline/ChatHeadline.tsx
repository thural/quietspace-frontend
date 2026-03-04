import React, { PureComponent, ReactNode } from 'react';

/**
 * Extended props for ChatHeadline presentational component
 */
interface IChatHeadlinePresentationalProps {
    userId: string;
    recipientName: string;
    isOnline?: boolean;
    isMenuOpen?: boolean;
    isLoading?: boolean;
    showMenu?: boolean;
    showAvatar?: boolean;
    showOnlineStatus?: boolean;
    subtitle?: string;
    onAvatarClick?: () => void;
    onTitleClick?: () => void;
    onMenuToggle?: () => void;
    onDeleteChat?: () => void;
    onClearLoading?: () => void;
    testId?: string;
    error?: Error | null;
}

/**
 * ChatHeadline presentational component for chat header.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by ChatHeadlineContainer.
 */
export class ChatHeadline extends PureComponent<IChatHeadlinePresentationalProps> {
    static displayName = 'ChatHeadline';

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
            <span style={{ marginLeft: '10px' }}>Loading...</span>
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
     * Render online status indicator
     */
    private renderOnlineStatus = (): ReactNode => {
        const { showOnlineStatus, isOnline } = this.props;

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
                    backgroundColor: isOnline ? '#10b981' : '#ef4444',
                    animation: 'pulse 2s infinite'
                }}></div>
                <span style={{
                    marginLeft: '4px',
                    fontSize: '12px',
                    color: isOnline ? '#10b981' : '#6b7280'
                }}>
                    {isOnline ? 'Online' : 'Offline'}
                </span>
            </div>
        );
    };

    /**
     * Render user avatar
     */
    private renderAvatar = (): ReactNode => {
        const { userId, recipientName, showAvatar, onAvatarClick } = this.props;

        if (!showAvatar) return null;

        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                marginRight: '12px'
            }} onClick={onAvatarClick}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}>
                    {recipientName.charAt(0)?.toUpperCase() || 'U'}
                </div>
                {this.renderOnlineStatus()}
            </div>
        );
    };

    /**
     * Render chat information
     */
    private renderChatInfo = (): ReactNode => {
        const { recipientName, subtitle, showAvatar, onTitleClick } = this.props;

        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                flex: 1
            }}>
                <div style={{ marginBottom: '8px' }}>
                    <h3
                        style={{
                            margin: 0,
                            cursor: 'pointer',
                            color: '#111827',
                            fontSize: '18px',
                            fontWeight: 'bold'
                        }}
                        onClick={onTitleClick}
                    >
                        {recipientName}
                    </h3>
                    {subtitle && (
                        <p style={{
                            margin: '4px 0 0 0',
                            color: '#6b7280',
                            fontSize: '14px'
                        }}>
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Render menu button
     */
    private renderMenuButton = (): ReactNode => {
        const { isMenuOpen, onMenuToggle } = this.props;

        return (
            <button
                style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '20px',
                    cursor: 'pointer',
                    color: '#6b7280',
                    padding: '4px 8px'
                }}
                onClick={onMenuToggle}
                aria-label="Chat menu"
            >
                ⋮
            </button>
        );
    };

    /**
     * Render menu dropdown
     */
    private renderMenuDropdown = (): ReactNode => {
        const { isMenuOpen, onDeleteChat } = this.props;

        if (!isMenuOpen) return null;

        return (
            <div style={{
                position: 'absolute',
                top: '100%',
                right: '10px',
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '4px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                zIndex: 1000
            }}>
                <button
                    style={{
                        background: 'none',
                        border: 'none',
                        width: '100%',
                        padding: '8px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        color: '#dc2626'
                    }}
                    onClick={onDeleteChat}
                >
                    Delete Chat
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
            showMenu = true,
            showAvatar = true,
            showOnlineStatus = true,
            subtitle,
            testId,
            error
        } = this.props;

        if (isLoading) return this.renderLoadingState();
        if (error) return this.renderErrorState();

        return (
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    backgroundColor: '#f9fafb',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                }}
                data-testid={testId}
            >
                {/* Left side - Avatar and Info */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {this.renderAvatar()}
                    <div style={{ marginLeft: '12px' }}>
                        {this.renderChatInfo()}
                    </div>
                </div>

                {/* Right side - Menu and Status */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {this.renderMenuButton()}
                    {this.renderOnlineStatus()}
                </div>

                {/* Menu Dropdown */}
                {this.renderMenuDropdown()}
            </div>
        );
    }
}

export default ChatHeadline;
