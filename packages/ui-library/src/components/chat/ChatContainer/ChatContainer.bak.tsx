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
import { BaseClassComponent } from "../../base/BaseClassComponent";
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
     * Format chat metrics
     */
    formatChatMetrics(metrics: any): IChatMetrics {
        return {
            totalMessages: metrics.totalMessages || 0,
            activeUsers: metrics.activeUsers || 0,
            responseTime: metrics.responseTime || 0,
            errorRate: metrics.errorRate || 0,
            uptime: metrics.uptime || 0
        };
    }

    /**
     * Calculate performance summary
     */
    calculatePerformanceSummary(metrics: IChatMetrics): IPerformanceSummary {
        return {
            overall: 'good',
            messageThroughput: metrics.totalMessages,
            averageResponseTime: metrics.responseTime,
            errorRate: metrics.errorRate,
            recommendations: []
        };
    }

    /**
     * Handle chat errors
     */
    handleChatError(error: Error, context: ErrorContext): void {
        const classifiedError = this.errorClassifier.classify(error, context);
        this.errorReporter.report(classifiedError);
    }
}

/**
 * ChatContainer Component - Class-based implementation
 * 
 * This component renders a comprehensive chat interface with real-time messaging,
 * user presence, analytics dashboard, and error handling.
 * It follows enterprise patterns with theme integration and responsive design.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IChatContainerProps} props - The component props.
 * @returns {JSX.Element} - The rendered ChatContainer component.
 */
class ChatContainer extends BaseClassComponent<IChatContainerProps, IChatContainerState> {
    private chatContainerService: ChatContainerService;
    private analytics: any;

    constructor(props: IChatContainerProps) {
        super(props);

        this.chatContainerService = new ChatContainerService(
            useUserQueries(),
            errorClassifier,
            errorReporter
        );

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            isLoading: false,
            chatData: {
                messages: [],
                users: [],
                activeUsers: 0
            },
            metrics: {
                totalMessages: 0,
                activeUsers: 0,
                responseTime: 0,
                errorRate: 0,
                uptime: 0
            },
            showAnalytics: false,
            sidebarOpen: true
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.loadChatData();
        this.setupAnalytics();
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.cleanupAnalytics();
    }

    /**
     * Load initial chat data
     */
    private loadChatData = async (): Promise<void> => {
        this.setState({ isLoading: true });

        try {
            const currentUser = await this.chatContainerService.getCurrentUser();
            const chatData = await this.props.loadChatData?.(currentUser);

            if (chatData) {
                this.setState({ 
                    chatData,
                    isLoading: false 
                });
            }
        } catch (error) {
            this.chatContainerService.handleChatError(error as Error, {
                component: 'ChatContainer',
                action: 'loadChatData'
            });
            
            this.setState({ 
                hasError: true, 
                error: error as Error,
                isLoading: false 
            });
        }
    };

    /**
     * Setup analytics tracking
     */
    private setupAnalytics = (): void => {
        this.analytics = useAnalytics();
        this.analytics.trackEvent('chat_container_mounted', {
            timestamp: Date.now()
        });
    };

    /**
     * Cleanup analytics
     */
    private cleanupAnalytics = (): void => {
        if (this.analytics) {
            this.analytics.trackEvent('chat_container_unmounted', {
                timestamp: Date.now()
            });
        }
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <ErrorComponent
                error={this.state.error}
                onRetry={this.loadChatData}
                context="ChatContainer"
            />
        );
    };

    /**
     * Render loading state
     */
    protected override renderLoading = (): React.ReactNode => {
        if (!this.state.isLoading) return null;

        return (
            <div className="chat-container-loading">
                <LoadingSpinner size="large" />
                <p>Loading chat...</p>
            </div>
        );
    };

    /**
     * Render analytics dashboard
     */
    private renderAnalyticsDashboard = (): React.ReactNode => {
        if (!this.state.showAnalytics) return null;

        const { metrics } = this.state;
        const performanceSummary = this.chatContainerService.calculatePerformanceSummary(metrics);

        return (
            <div className="analytics-dashboard">
                <div className="analytics-header">
                    <h3>Chat Analytics</h3>
                    <button onClick={() => this.setState({ showAnalytics: false })}>
                        <FiX />
                    </button>
                </div>
                
                <AnalyticsDashboard metrics={metrics} />
                <MetricsDisplay summary={performanceSummary} />
            </div>
        );
    };

    /**
     * Handle message send
     */
    private handleMessageSend = async (message: string): Promise<void> => {
        try {
            await this.props.onMessageSend?.(message);
            
            // Update local state optimistically
            this.setState(prevState => ({
                chatData: {
                    ...prevState.chatData,
                    messages: [...prevState.chatData.messages, {
                        id: Date.now().toString(),
                        content: message,
                        timestamp: new Date(),
                        sender: 'current-user'
                    }]
                }
            }));
        } catch (error) {
            this.chatContainerService.handleChatError(error as Error, {
                component: 'ChatContainer',
                action: 'handleMessageSend'
            });
        }
    };

    /**
     * Handle user selection
     */
    private handleUserSelect = (userId: string): void => {
        this.props.onUserSelect?.(userId);
    };

    /**
     * Toggle sidebar
     */
    private toggleSidebar = (): void => {
        this.setState(prevState => ({
            sidebarOpen: !prevState.sidebarOpen
        }));
    };

    /**
     * Toggle analytics
     */
    private toggleAnalytics = (): void => {
        this.setState(prevState => ({
            showAnalytics: !prevState.showAnalytics
        }));
    };

    /**
     * Main render method
     */
    protected override renderContent = (): React.ReactNode {
        const { className, theme } = this.props;
        const { 
            chatData, 
            metrics, 
            sidebarOpen, 
            showAnalytics 
        } = this.state;

        if (!this.state.isMounted) return null;

        return (
            <ErrorBoundaryEnhanced
                onError={(error, errorInfo) => {
                    this.chatContainerService.handleChatError(error, {
                        component: 'ChatContainer',
                        errorInfo
                    });
                }}
            >
                <AnalyticsProvider>
                    <div className={`chat-container ${className || ''}`} style={{
                        backgroundColor: theme?.colors?.background?.primary || '#ffffff',
                        color: theme?.colors?.text?.primary || '#000000'
                    }}>
                        {/* Header */}
                        <div className="chat-header">
                            <div className="header-left">
                                <button onClick={this.toggleSidebar}>
                                    {sidebarOpen ? <FiX /> : '☰'}
                                </button>
                                <h2>Chat</h2>
                            </div>
                            
                            <div className="header-right">
                                <div className="presence-indicator">
                                    <PresenceIndicator 
                                        activeUsers={chatData.activeUsers} 
                                    />
                                </div>
                                
                                <button onClick={this.toggleAnalytics}>
                                    <FiBarChart2 />
                                </button>
                                
                                <button onClick={this.loadChatData}>
                                    <FiRefreshCw />
                                </button>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="chat-main">
                            {/* Sidebar */}
                            {sidebarOpen && (
                                <div className="chat-sidebar">
                                    <ChatSidebar
                                        users={chatData.users}
                                        onUserSelect={this.handleUserSelect}
                                        theme={theme}
                                    />
                                </div>
                            )}

                            {/* Messages Area */}
                            <div className="chat-messages">
                                <Messages
                                    messages={chatData.messages}
                                    onMessageSend={this.handleMessageSend}
                                    theme={theme}
                                />
                            </div>
                        </div>

                        {/* Analytics Dashboard */}
                        {showAnalytics && this.renderAnalyticsDashboard()}

                        {/* Presence Bar */}
                        <div className="chat-footer">
                            <ChatPresenceBar
                                activeUsers={chatData.activeUsers}
                                metrics={metrics}
                                theme={theme}
                            />
                        </div>
                    </div>
                </AnalyticsProvider>
            </ErrorBoundaryEnhanced>
        );
    }
}

export default ChatContainer;
