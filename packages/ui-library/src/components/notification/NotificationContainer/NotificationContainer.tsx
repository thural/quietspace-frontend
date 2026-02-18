import React from 'react';
import { useNavigate } from "react-router-dom";
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { INotificationContainerProps, INotificationContainerState } from './interfaces/INotificationContainer';
import { DefaultContainer } from "@/shared/DefaultContainer";
import { SegmentedControl } from "@/shared/ui/components";

/**
 * NotificationContainer Component - Class-based implementation
 * 
 * Serves as a wrapper for displaying notifications. Manages loading state
 * and error handling for fetching notifications. Users can navigate between different types
 * of notifications using a segmented control interface.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class NotificationContainer extends BaseClassComponent<INotificationContainerProps, INotificationContainerState> {
    private navigate: any;
    private notificationService: NotificationService;

    constructor(props: INotificationContainerProps) {
        super(props);
        this.navigate = useNavigate();
        this.notificationService = new NotificationService();
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.loadNotifications();
        this.initializeActiveTab();
    }

    override componentDidUpdate(prevProps: INotificationContainerProps): void {
        if (prevProps.tabs !== this.props.tabs) {
            this.updateTabs();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Load notifications data
     */
    private loadNotifications = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true });

            const notifications = await this.notificationService.getNotifications();

            this.setState({
                notificationData: notifications,
                isLoading: false
            });
        } catch (error) {
            this.setState({
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Initialize active tab from props or default
     */
    private initializeActiveTab = (): void => {
        const { defaultTab, tabs } = this.props;
        const activeTab = defaultTab || (tabs?.[0]?.value) || 'all';

        this.setState({
            activeTab,
            notificationData: null
        });
    };

    /**
     * Update tabs when props change
     */
    private updateTabs = (): void => {
        const { tabs } = this.props;
        const { activeTab } = this.state;

        // Check if current active tab still exists in new tabs
        const tabExists = tabs?.some(tab => tab.value === activeTab);

        if (!tabExists && tabs?.length > 0) {
            this.setState({ activeTab: tabs[0].value });
        }
    };

    /**
     * Navigate to a specified notification page
     */
    private navigateToPage = (tabValue: string): void => {
        this.setState({ activeTab: tabValue });
        this.navigate(tabValue);

        if (this.props.onTabChange) {
            this.props.onTabChange(tabValue);
        }
    };

    /**
     * Handle tab change
     */
    private handleTabChange = (tabValue: string): void => {
        this.navigateToPage(tabValue);
    };

    /**
     * Handle refresh
     */
    private handleRefresh = async (): Promise<void> => {
        await this.loadNotifications();

        if (this.props.onRefresh) {
            this.props.onRefresh();
        }
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <DefaultContainer className="notification-container loading">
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
            </DefaultContainer>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <DefaultContainer className="notification-container error">
                <div className="error-content">
                    <h3>Error loading notifications</h3>
                    <p>{error?.message}</p>
                    <button
                        className="retry-button"
                        onClick={() => this.loadNotifications()}
                    >
                        Retry
                    </button>
                </div>
            </DefaultContainer>
        );
    };

    /**
     * Render control panel
     */
    private renderControlPanel = (): React.ReactNode => {
        const { tabs, showTabs = true, showRefresh = true } = this.props;
        const { activeTab } = this.state;

        return (
            <div className="control-panel">
                {showTabs && tabs && (
                    <SegmentedControl
                        fullWidth
                        color="rgba(32, 32, 32, 1)"
                        value={activeTab}
                        onChange={this.handleTabChange}
                        data={tabs.map(tab => ({
                            label: tab.label,
                            value: tab.value
                        }))}
                    />
                )}

                <div className="panel-actions">
                    {showRefresh && (
                        <button
                            className="refresh-button"
                            onClick={this.handleRefresh}
                            disabled={this.state.isLoading}
                            aria-label="Refresh notifications"
                        >
                            🔄
                        </button>
                    )}

                    {this.props.showMarkAllRead && (
                        <button
                            className="mark-all-read-button"
                            onClick={this.handleMarkAllAsRead}
                            disabled={this.state.isLoading}
                            aria-label="Mark all as read"
                        >
                            ✓ Mark all as read
                        </button>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Handle mark all as read
     */
    private handleMarkAllAsRead = async (): Promise<void> => => {
        try {
            this.setState({ isLoading: true });

            await this.notificationService.markAllAsRead();

            // Update notification data to reflect read status
            if (this.state.notificationData) {
                const updatedData = this.state.notificationData.map(notification => ({
                    ...notification,
                    read: true
                }));

                this.setState({
                    notificationData: updatedData
                });
            }

            if (this.props.onMarkAllAsRead) {
                this.props.onMarkAllAsRead();
            }
        } catch (error) {
            this.setState({
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Render notification stats
     */
    private renderNotificationStats = (): React.ReactNode => {
        const { notificationData } = this.state;

        if (!notificationData || notificationData.length === 0) {
            return null;
        }

        const unreadCount = notificationData.filter(n => !n.read).length;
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
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { children, className = '', testId } = this.props;
        const { hasError, error, isLoading, notificationData } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading && !notificationData) {
            return this.renderLoadingState();
        }

        return (
            <DefaultContainer
                className={`notification-container ${className}`}
                data-testid={testId}
            >
                {/* Control Panel */}
                {this.renderControlPanel()}

                {/* Notification Stats */}
                {this.renderNotificationStats()}

                {/* Child Components */}
                {children && (
                    <div className="notification-content">
                        {children}
                    </div>
                )}
            </DefaultContainer>
        );
    }
}

/**
 * Notification service class for handling notification operations
 */
class NotificationService {
    async getNotifications(): Promise<any[]> {
        // In a real implementation, this would call an API
        console.log('Fetching notifications');
        return [];
    }

    async markAllAsRead(): Promise<void> {
        console.log('Marking all notifications as read');
    }
}

export default NotificationContainer;