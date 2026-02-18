import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Notification tab configuration
 */
export interface INotificationTab {
    value: string;
    label: string;
    path: string;
    count?: number;
    disabled?: boolean;
}

/**
 * Props for NotificationContainer component
 * 
 * @interface INotificationContainerProps
 * @property {ReactNode} children - Child components to render
 * @property {INotificationTab[]} [tabs] - Configuration for notification tabs
 * @property {string} [defaultTab] - Default active tab
 * @property {boolean} [showSegmentedControl] - Whether to show segmented control
 * @property {(tabValue: string) => void} [onTabChange] - Tab change handler
 * @property {boolean} [enableNavigation] - Whether to enable navigation
 * @property {string} [basePath] - Base path for navigation
 * @property {boolean} [showLoading] - Whether to show loading state
 * @property {boolean} [showError] - Whether to show error state
 * @property {(error: Error) => void} [onError] - Error handler
 * @property {boolean} [autoRefresh] - Whether to enable auto refresh
 * @property {number} [refreshInterval] - Auto refresh interval in milliseconds
 */
export interface INotificationContainerProps extends ISharedComponentProps {
    children: ReactNode;
    tabs?: INotificationTab[];
    defaultTab?: string;
    showSegmentedControl?: boolean;
    onTabChange?: (tabValue: string) => void;
    enableNavigation?: boolean;
    basePath?: string;
    showLoading?: boolean;
    showError?: boolean;
    onError?: (error: Error) => void;
    autoRefresh?: boolean;
    refreshInterval?: number;
}

/**
 * Notification container state interface
 * 
 * @interface INotificationContainerState
 * @property {string} activeTab - Currently active tab
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {any} notificationData - Notification data
 * @property {boolean} isRefreshing - Refreshing state
 * @property {Date} lastRefresh - Last refresh timestamp
 */
export interface INotificationContainerState extends IBaseComponentState {
    activeTab: string;
    isLoading: boolean;
    isRefreshing: boolean;
    lastRefresh: Date;
    notificationData: any;
}
