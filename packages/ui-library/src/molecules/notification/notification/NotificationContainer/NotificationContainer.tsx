import React, { Component, ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { BaseClassComponent, IBaseComponentState } from '../../../utils';
import { INotificationContainerProps, INotificationContainerState, INotificationTab, INotificationData } from './interfaces/INotificationContainer';
import Container from '../../layout/Container';
import { SegmentedControl } from '../../navigation';
import Button from '../../interactive/Button';
import Text from '../../typography/Text';
import { NotificationSkeleton } from '../../../skeletons/NotificationSkeleton';
import { AsyncState } from '../../../AsyncState';
import { StatGroup } from '../../../stat';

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
            <NotificationSkeleton
                theme={this.props.theme}
                count={5}
                variant="default"
                className="notification-container loading"
            />
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        if (!this.props.showError) return null;

        return (
            <AsyncState
                theme={this.props.theme}
                state="error"
                error={{
                    message: 'Error loading notifications',
                    showRetry: true,
                    onRetry: this.loadNotifications
                }}
            />
        );
    };

    /**
     * Render control panel
     */
    private renderControlPanel = (theme: ThemeTokens): ReactNode => {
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

        const stats = [
            {
                label: 'Total',
                value: totalCount,
                variant: 'notification' as const
            },
            {
                label: 'Unread',
                value: unreadCount,
                variant: 'unread' as const,
                highlighted: unreadCount > 0
            },
            {
                label: 'Last refresh',
                value: this.state.lastRefresh.toLocaleTimeString(),
                variant: 'compact' as const
            }
        ];

        return (
            <StatGroup
                theme={this.props.theme}
                stats={stats}
                layout="horizontal"
                spacing="sm"
                showBorders={true}
                className="notification-stats"
                testId="notification-stats"
            />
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