import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Chat data interface
 */
export interface IChatData {
    id: string;
    name: string;
    lastMessage?: string;
    timestamp?: Date;
    unreadCount?: number;
    participants?: string[];
    isActive?: boolean;
}

/**
 * Chat metrics interface
 */
export interface IChatMetrics {
    totalMessages: number;
    activeUsers: number;
    responseTime: number;
    errorRate: number;
    performance: 'excellent' | 'good' | 'fair' | 'poor';
}

/**
 * Performance summary interface
 */
export interface IPerformanceSummary {
    overall: 'excellent' | 'good' | 'fair' | 'poor';
    issues: string[];
    metrics: IChatMetrics;
}

/**
 * Props for ChatContainer component
 * 
 * @interface IChatContainerProps
 * @property {ReactNode} children - Child components to render
 * @property {string} [userId] - User ID for chat functionality
 * @property {boolean} [showAnalytics] - Whether to show analytics dashboard
 * @property {boolean} [showMetrics] - Whether to show metrics display
 * @property {boolean} [enableRealTime] - Whether to enable real-time updates
 * @property {boolean} [enableOptimisticUpdates] - Whether to enable optimistic updates
 * @property {'minimal' | 'moderate' | 'aggressive'} [cacheStrategy] - Cache strategy
 * @property {(chatId: string) => void} [onChatSelect] - Chat selection handler
 * @property {(error: Error) => void} [onError] - Error handler
 * @property {(metrics: IChatMetrics) => void} [onMetricsUpdate] - Metrics update handler
 */
export interface IChatContainerProps extends ISharedComponentProps {
    children: ReactNode;
    userId?: string;
    showAnalytics?: boolean;
    showMetrics?: boolean;
    enableRealTime?: boolean;
    enableOptimisticUpdates?: boolean;
    cacheStrategy?: 'minimal' | 'moderate' | 'aggressive';
    onChatSelect?: (chatId: string) => void;
    onError?: (error: Error) => void;
    onMetricsUpdate?: (metrics: IChatMetrics) => void;
}

/**
 * Chat container state interface
 * 
 * @interface IChatContainerState
 * @property {IChatData[]} chats - Available chats
 * @property {string | null} selectedChatId - Currently selected chat ID
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} showAnalytics - Analytics dashboard visibility
 * @property {boolean} showMetrics - Metrics display visibility
 * @property {IPerformanceSummary} performanceSummary - Performance summary
 * @property {IChatMetrics} metrics - Current chat metrics
 */
export interface IChatContainerState extends IBaseComponentState {
    chats: IChatData[];
    selectedChatId: string | null;
    isLoading: boolean;
    showAnalytics: boolean;
    showMetrics: boolean;
    performanceSummary: IPerformanceSummary | null;
    metrics: IChatMetrics;
}
