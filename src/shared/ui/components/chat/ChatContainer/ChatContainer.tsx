import useUserQueries from "@/core/network/api/queries/userQueries";
import DefaultContainer from "@/shared/DefaultContainer";
import ErrorComponent from "@/shared/errors/ErrorComponent";
import { useUnifiedChat } from "@features/chat/application/hooks/useUnifiedChat";
import { ChatPresenceBar, PresenceIndicator } from "@features/chat/components/ChatPresenceComponents";
import { AnalyticsProvider, useAnalytics } from "@features/chat/presentation/components/analytics/AnalyticsProvider";
import AnalyticsDashboard from "@features/chat/presentation/components/analytics/AnalyticsDashboard";
import MetricsDisplay from "@features/chat/presentation/components/analytics/MetricsDisplay";
import {
    ErrorBoundaryEnhanced,
    errorClassifier,
    errorReporter,
    type ErrorContext
} from "@features/chat/presentation/components/errors";
import withErrorBoundary from "@shared/hooks/withErrorBoundary";
import { Container, Contacts, Messages } from "../styles/chatContainerStyles";
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { LoadingSpinner } from "@/shared/ui/components";
import ChatSidebar from "./sidebar/ChatSidebar";
import React from 'react';
import { FiBarChart2, FiX, FiRefreshCw } from "react-icons/fi";
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IChatContainerProps, IChatContainerState, IChatData, IChatMetrics, IPerformanceSummary } from './interfaces/IChatContainer';

/**
 * ChatContainer Service - Handles chat operations and data management
 */
class ChatContainerService {
    private userQueries: any;
    private errorClassifier: any;
    private errorReporter: any;

    constructor(userQueries: any, errorClassifier: any, errorReporter: any) {
        this.userQueries = userQueries;
        this.errorClassifier = errorClassifier;
        this.errorReporter = errorReporter;
    }

    /**
     * Get current user data
     */
    async getCurrentUser(): Promise<any> {
        try {
            return this.userQueries.getSignedUserElseThrow();
        } catch (error) {
            throw new Error(`Authentication error: ${(error as Error).message}`);
        }
    }

    /**
     * Classify and report error
     */
    async handleChatError(error: Error, context: {
        component: string;
        action: string;
        userId: string;
        environment?: string;
        userAgent?: string;
        url?: string;
    }): Promise<void> {
        const classification = this.errorClassifier.classifyError(error, {
            ...context,
            environment: context.environment || process.env.NODE_ENV || 'development',
            timestamp: new Date(),
            userAgent: context.userAgent || navigator.userAgent,
            url: context.url || window.location.href
        });

        await this.errorReporter.reportError(error, classification, context);
    }

    /**
     * Get performance metrics summary
     */
    getPerformanceSummary(chat: any): IPerformanceSummary | null {
        try {
            return chat.getPerformanceSummary?.() || null;
        } catch (error) {
            console.error('Error getting performance summary:', error);
            return null;
        }
    }

    /**
     * Get error summary from chat
     */
    getErrorSummary(chat: any): any {
        try {
            return chat.getErrorSummary?.() || null;
        } catch (error) {
            console.error('Error getting error summary:', error);
            return null;
        }
    }
}

/**
 * ChatContainer Component - Class-based implementation
 * 
 * Main chat container with analytics and real-time features. Manages chat data fetching,
 * performance monitoring, error handling, and provides analytics dashboard capabilities.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class ChatContainer extends BaseClassComponent<IChatContainerProps, IChatContainerState> {
    private chatService: ChatContainerService;
    private userQueries: any;
    private chat: any;

    constructor(props: IChatContainerProps) {
        super(props);

        this.userQueries = useUserQueries();
        this.chatService = new ChatContainerService(
            this.userQueries,
            errorClassifier,
            errorReporter
        );

        this.state = {
            isMounted: false,
            isLoading: true,
            hasError: false,
            error: undefined,
            chats: [],
            selectedChatId: null,
            showAnalytics: false,
            showMetrics: false,
            performanceSummary: null,
            metrics: {
                totalMessages: 0,
                activeUsers: 0,
                responseTime: 0,
                errorRate: 0,
                performance: 'good'
            }
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeChatContainer();
    }

    override componentDidUpdate(prevProps: IChatContainerProps): void {
        if (prevProps.userId !== this.props.userId) {
            this.initializeChatContainer();
        }

        if (prevProps.showAnalytics !== this.props.showAnalytics) {
            this.setState({ showAnalytics: !!this.props.showAnalytics });
        }

        if (prevProps.showMetrics !== this.props.showMetrics) {
            this.setState({ showMetrics: !!this.props.showMetrics });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Initialize chat container with user data and chat functionality
     */
    private initializeChatContainer = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true, hasError: false, error: undefined });

            const user = await this.chatService.getCurrentUser();

            // Initialize unified chat with modern features
            this.chat = useUnifiedChat(user.id, undefined, {
                enableRealTime: this.props.enableRealTime !== false,
                enableOptimisticUpdates: this.props.enableOptimisticUpdates !== false,
                cacheStrategy: this.props.cacheStrategy || 'moderate'
            });

            const { chats, isLoading, isError, error, getMetrics } = this.chat;

            // Update state with chat data
            this.setState({
                isLoading: isLoading || false,
                hasError: isError || false,
                error: error || undefined,
                chats: chats?.content || [],
                performanceSummary: this.chatService.getPerformanceSummary(this.chat)
            });

            // Set initial analytics and metrics visibility from props
            if (this.props.showAnalytics !== undefined) {
                this.setState({ showAnalytics: this.props.showAnalytics });
            }
            if (this.props.showMetrics !== undefined) {
                this.setState({ showMetrics: this.props.showMetrics });
            }

        } catch (error) {
            await this.handleError(error as Error);
        }
    };

    /**
     * Handle errors with classification and reporting
     */
    private handleError = async (error: Error): Promise<void> => {
        try {
            const user = await this.chatService.getCurrentUser();

            await this.chatService.handleChatError(error, {
                component: 'ChatContainer',
                action: 'initialize-chat-container',
                userId: user.id
            });

            this.setState({
                hasError: true,
                error,
                isLoading: false
            });

            if (this.props.onError) {
                this.props.onError(error);
            }

        } catch (reportingError) {
            console.error('Error in error handling:', reportingError);
            this.setState({
                hasError: true,
                error,
                isLoading: false
            });
        }
    };

    /**
     * Handle retry operation
     */
    private handleRetry = async (): Promise<void> => {
        try {
            if (this.props.onRetry) {
                await this.props.onRetry();
            } else if (this.chat?.retryFailedQueries) {
                await this.chat.retryFailedQueries();
            } else {
                await this.initializeChatContainer();
            }
        } catch (error) {
            await this.handleError(error as Error);
        }
    };

    /**
     * Handle chat selection
     */
    private handleChatSelect = (chatId: string): void => {
        this.setState({ selectedChatId: chatId });

        if (this.props.onChatSelect) {
            this.props.onChatSelect(chatId);
        }
    };

    /**
     * Toggle analytics dashboard
     */
    private toggleAnalytics = (): void => {
        const newShowAnalytics = !this.state.showAnalytics;
        this.setState({ showAnalytics: newShowAnalytics });

        if (this.props.onAnalyticsToggle) {
            this.props.onAnalyticsToggle(newShowAnalytics);
        }
    };

    /**
     * Toggle metrics display
     */
    private toggleMetrics = (): void => {
        const newShowMetrics = !this.state.showMetrics;
        this.setState({ showMetrics: newShowMetrics });

        if (this.props.onMetricsToggle) {
            this.props.onMetricsToggle(newShowMetrics);
        }
    };

    /**
     * Get metrics data for display
     */
    private getMetricsData = (): IChatMetrics => {
        if (this.chat?.getMetrics) {
            try {
                return this.chat.getMetrics();
            } catch (error) {
                console.error('Error getting metrics:', error);
            }
        }
        return this.state.metrics;
    };

    /**
     * Handle metrics click for debugging
     */
    private handleMetricsClick = (): void => {
        const metrics = this.getMetricsData();
        console.log('ChatContainer Metrics:', metrics);
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return <LoadingSpinner size="md" />;
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        const errors = this.chatService.getErrorSummary(this.chat);

        return (
            <ErrorComponent
                message={`Could not fetch chat data: ${error?.message || 'Unknown error'}`}
                action={
                    <button
                        onClick={this.handleRetry}
                        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Retry
                    </button>
                }
            />
        );
    };

    /**
     * Render empty state
     */
    private renderEmptyState = (): React.ReactNode => {
        return <ErrorComponent message="No chat data available!" />;
    };

    /**
     * Render analytics toggle buttons
     */
    private renderAnalyticsButtons = (): React.ReactNode => {
        if (!this.props.showAnalyticsToggle && !this.props.showMetricsToggle) {
            return null;
        }

        return (
            <div className="fixed top-4 right-4 z-50 flex flex-col space-y-2">
                {this.props.showAnalyticsToggle !== false && (
                    <button
                        onClick={this.toggleAnalytics}
                        className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
                        title="Toggle Analytics Dashboard"
                    >
                        {this.state.showAnalytics ? <FiX /> : <FiBarChart2 />}
                    </button>
                )}

                {this.props.showMetricsToggle !== false && (
                    <button
                        onClick={this.toggleMetrics}
                        className="p-2 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors text-xs"
                        title="Toggle Metrics Display"
                    >
                        {this.state.showMetrics ? '✕' : '📊'}
                    </button>
                )}
            </div>
        );
    };

    /**
     * Render analytics dashboard overlay
     */
    private renderAnalyticsDashboard = (user: any): React.ReactNode => {
        if (!this.state.showAnalytics) {
            return null;
        }

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                    <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
                        <h4 className="text-lg font-semibold">Chat Analytics Dashboard</h4>
                        <button
                            onClick={this.toggleAnalytics}
                            className="p-2 hover:bg-gray-100 rounded-full"
                        >
                            <FiX className="text-xl" />
                        </button>
                    </div>
                    <div className="p-4">
                        <AnalyticsDashboard userId={user.id} chatId={this.state.selectedChatId || undefined} />
                    </div>
                </div>
            </div>
        );
    };

    /**
     * Render metrics display bar
     */
    private renderMetricsDisplay = (): React.ReactNode => {
        if (!this.state.showMetrics) {
            return null;
        }

        return (
            <div className="fixed bottom-4 left-4 right-4 z-40">
                <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4">
                    <div className="flex items-center justify-between mb-2">
                        <h5 className="text-md font-medium">Real-time Metrics</h5>
                        <button
                            onClick={this.toggleMetrics}
                            className="p-1 hover:bg-gray-100 rounded"
                        >
                            <FiX />
                        </button>
                    </div>
                    <MetricsDisplay compact={true} />
                </div>
            </div>
        );
    };

    /**
     * Render performance indicator
     */
    private renderPerformanceIndicator = (user: any): React.ReactNode => {
        if (!this.props.showPerformanceIndicator || !this.state.performanceSummary) {
            return null;
        }

        const { performanceSummary } = this.state;
        const metrics = this.getMetricsData();

        return (
            <div className={`px-4 py-2 border-b text-sm ${performanceSummary.overall === 'excellent' ? 'bg-green-50 text-green-700' :
                    performanceSummary.overall === 'good' ? 'bg-blue-50 text-blue-700' :
                        performanceSummary.overall === 'fair' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-red-50 text-red-700'
                }`}>
                <div className="flex items-center justify-between">
                    <span>Performance: {performanceSummary.overall.toUpperCase()}</span>
                    <div className="flex items-center space-x-2">
                        <PresenceIndicator userId={user.id} showStatus={true} showTyping={false} />
                        {this.chat?.getMetrics && (
                            <button
                                onClick={this.handleMetricsClick}
                                className="text-xs px-2 py-1 bg-white rounded hover:bg-gray-100"
                            >
                                Metrics
                            </button>
                        )}
                    </div>
                </div>
                {performanceSummary.issues.length > 0 && (
                    <div className="text-xs mt-1">
                        Issues: {performanceSummary.issues.join(', ')}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { children, className = '', style, testId } = this.props;
        const { hasError, error, isLoading, chats } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading) {
            return this.renderLoadingState();
        }

        // Handle empty state
        if (!chats || chats.length === 0) {
            return this.renderEmptyState();
        }

        try {
            const user = this.chatService.getCurrentUser();

            return (
                <AnalyticsProvider userId={user.id} chatId={this.state.selectedChatId || undefined} autoRefresh={true}>
                    <Container className={className} style={style} data-testid={testId}>
                        {/* Analytics Toggle Buttons */}
                        {this.renderAnalyticsButtons()}

                        {/* Analytics Dashboard Overlay */}
                        {this.renderAnalyticsDashboard(user)}

                        {/* Metrics Display Bar */}
                        {this.renderMetricsDisplay()}

                        {/* Performance Indicator */}
                        {this.renderPerformanceIndicator(user)}

                        {/* Chat Sidebar with real-time updates */}
                        <ChatSidebar
                            chats={chats}
                            className="chat-sidebar"
                            selectedChatId={this.state.selectedChatId || undefined}
                            onChatSelect={this.handleChatSelect}
                            chat={this.chat}
                        />

                        {/* Main content area */}
                        <div className="flex-1">
                            {children}
                        </div>
                    </Container>
                </AnalyticsProvider>
            );
        } catch (error: unknown) {
            console.error(error);
            const errorMessage = `Authentication error: ${(error as Error).message}`;
            return <ErrorComponent message={errorMessage} />;
        }
    }
}

export default withErrorBoundary(ChatContainer);