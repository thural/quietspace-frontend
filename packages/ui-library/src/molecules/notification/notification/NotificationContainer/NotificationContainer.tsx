import React, { Component, ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../utils';
import { INotificationContainerProps, INotificationContainerState, INotificationTab, INotificationData } from './interfaces/INotificationContainer';
import Container from '../../layout/Container';
import { SegmentedControl } from '../../navigation';
import Button from '../../interactive/Button';
import Text from '../../typography/Text';

/**
 * Notification service class for handling notification operations
 */
class NotificationService {
    async getNotifications(): Promise<INotificationData[]> {
        // In a real implementation, this would call an API
        console.log('Fetching notifications');
        return [];
    }

    async markAllAsRead(): Promise<void> {
        console.log('Marking all notifications as read');
    }
}

/**
 * NotificationContainer Component - Class-based implementation
 * 
 * Serves as a wrapper for displaying notifications. Manages loading state
 * and error handling for fetching notifications. Users can navigate between different types
 * of notifications using a segmented control interface.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class NotificationContainer extends BaseClassComponent<INotificationContainerProps, INotificationContainerState> {
    private notificationService: NotificationService;
    private refreshInterval: NodeJS.Timeout | null = null;

    constructor(props: INotificationContainerProps) {
        super(props);
        this.notificationService = new NotificationService();
    }

    /**
     * Get initial state for the component
     */
    protected getInitialState(): Partial<INotificationContainerState> {
        const { defaultTab, tabs } = this.props;
        const activeTab = defaultTab || (tabs?.[0]?.value) || 'all';

        return {
            activeTab,
            isLoading: false,
            isRefreshing: false,
            lastRefresh: new Date(),
            notificationData: null
        };
    }

    /**
     * Called when component mounts
     */
    protected onMount(): void {
        this.loadNotifications();
        this.setupAutoRefresh();
    }

    /**
     * Called when component will unmount
     */
    protected onUnmount(): void {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }

    /**
     * Setup auto refresh if enabled
     */
    private setupAutoRefresh(): void {
        const { autoRefresh, refreshInterval = 30000 } = this.props;

        if (autoRefresh) {
            this.refreshInterval = setInterval(() => {
                this.handleRefresh();
            }, refreshInterval);
        }
    }

    /**
     * Load notifications data
     */
    private loadNotifications = async (): Promise<void> => {
        try {
            this.safeSetState({ isLoading: true });

            const notifications = await this.notificationService.getNotifications();

            this.safeSetState({
                notificationData: notifications,
                isLoading: false,
                lastRefresh: new Date()
            });
        } catch (error) {
            this.safeSetState({
                notificationData: null,
                isLoading: false
            });

            if (this.props.onError) {
                this.props.onError(error as Error);
            }
        }
    };

    /**
     * Handle tab change
     */
    private handleTabChange = (tabValue: string): void => {
        this.safeSetState({ activeTab: tabValue });

        if (this.props.onTabChange) {
            this.props.onTabChange(tabValue);
        }

        // Navigate if navigation is enabled
        if (this.props.enableNavigation && this.props.basePath) {
            const path = `${this.props.basePath}/${tabValue}`;
            // Note: Navigation would need to be handled by a parent component
            // or through a callback prop since we can't use hooks in class components
            console.log('Navigate to:', path);
        }
    };

    /**
     * Handle refresh
     */
    private handleRefresh = async (): Promise<void> => {
        try {
            this.safeSetState({ isRefreshing: true });
            await this.loadNotifications();
            this.safeSetState({ isRefreshing: false });

            if (this.props.onRefresh) {
                this.props.onRefresh();
            }
        } catch (error) {
            this.safeSetState({ isRefreshing: false });
        }
    };

    /**
     * Handle mark all as read
     */
    private handleMarkAllAsRead = async (): Promise<void> => {
        try {
            this.safeSetState({ isRefreshing: true });

            await this.notificationService.markAllAsRead();

            // Update notification data to reflect read status
            const { notificationData } = this.state;
            if (notificationData) {
                const updatedData = notificationData.map((notification: INotificationData) => ({
                    ...notification,
                    read: true
                }));

                this.safeSetState({
                    notificationData: updatedData,
                    isRefreshing: false
                });
            }

            if (this.props.onMarkAllAsRead) {
                this.props.onMarkAllAsRead();
            }
        } catch (error) {
            this.safeSetState({
                isRefreshing: false
            });

            if (this.props.onError) {
                this.props.onError(error as Error);
            }
        }
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => {
        if (!this.props.showLoading) return null;

        return (
            <Container className="notification-container loading" testId="notification-loading">
                <div className="loading-header">
                    <div className="skeleton-tabs" />
                </div>
                <div className="loading-content">
                    <div className="skeleton-list">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="skeleton-item">
                                <div className="skeleton-icon" />
                                <div className="skeleton-content">
                                    <div className="skeleton-title" />
                                    <div className="skeleton-message" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        if (!this.props.showError) return null;

        return (
            <Container className="notification-container error" testId="notification-error">
                <div className="error-content">
                    <Text variant="h3">Error loading notifications</Text>
                    <Text variant="body1">Please try again later.</Text>
                    <Button
                        variant="secondary"
                        theme={this.props.theme}
                        onClick={this.loadNotifications}
                        disabled={this.state.isLoading}
                    >
                        Retry
                    </Button>
                </div>
            </Container>
        );
    };

    /**
     * Render control panel
     */
    private renderControlPanel = (theme: any): ReactNode => {
        const { tabs, showSegmentedControl = true } = this.props;
        const { activeTab, isRefreshing } = this.state;

        return (
            <div className="control-panel">
                {showSegmentedControl && tabs && tabs.length > 0 && (
                    <SegmentedControl
                        fullWidth
                        value={activeTab}
                        onChange={this.handleTabChange}
                        data={tabs.map(tab => ({
                            label: `${tab.label}${tab.count ? ` (${tab.count})` : ''}`,
                            value: tab.value,
                            disabled: tab.disabled
                        }))}
                    />
                )}

                <div className="panel-actions">
                    <Button
                        variant="secondary"
                        size="sm"
                        theme={this.props.theme}
                        onClick={this.handleRefresh}
                        disabled={isRefreshing}
                        aria-label="Refresh notifications"
                    >
                        🔄 {isRefreshing ? 'Refreshing...' : 'Refresh'}
                    </Button>

                    {this.props.showMarkAllRead && (
                        <Button
                            variant="secondary"
                            size="sm"
                            theme={this.props.theme}
                            onClick={this.handleMarkAllAsRead}
                            disabled={isRefreshing}
                            aria-label="Mark all as read"
                        >
                            ✓ Mark all as read
                        </Button>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Render notification stats
     */
    private renderNotificationStats = (): ReactNode => {
        const { notificationData } = this.state;

        if (!notificationData || notificationData.length === 0) {
            return null;
        }

        const unreadCount = notificationData.filter((n: INotificationData) => !n.read).length;
        const totalCount = notificationData.length;

        return (
            <div className="notification-stats">
                <div className="stat-item">
                    <span className="stat-count">{totalCount}</span>
                    <span className="stat-label">Total</span>
                </div>
                <div className="stat-item unread">
                    <span className="stat-count">{unreadCount}</span>
                    <span className="stat-label">Unread</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Last refresh:</span>
                    <span className="stat-time">
                        {this.state.lastRefresh.toLocaleTimeString()}
                    </span>
                </div>
            </div>
        );
    };

    /**
     * Render component content
     */
    protected renderContent(): ReactNode {
        const { children, className = '', testId } = this.props;
        const { isLoading, notificationData } = this.state;

        // Handle loading state
        if (isLoading && !notificationData) {
            return this.renderLoadingState();
        }

        // Handle error state
        if (!notificationData && this.props.showError) {
            return this.renderErrorState();
        }

        return (
            <Container className={`notification-container ${className}`}>
                {children}
            </Container>
        );
    }
}

export default NotificationContainer;