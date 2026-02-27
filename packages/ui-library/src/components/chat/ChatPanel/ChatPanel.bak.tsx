import ChatHeadline from "./ChatHeadline";
import MessageInput from "./MessageInput";
import MessagesList from "./MessageList";
import Placeholder from "./Placeholder";
import { ChatBoard } from "../../styles/ChatPanelStyles";
import ErrorComponent from "@/shared/errors/ErrorComponent";
import { Text } from "../../../../shared/ui/components";
import { useUnifiedChat } from "@features/chat/application/hooks/useUnifiedChat";
import { MessageInputWithTyping, ChatPresenceBar, PresenceIndicator, TypingIndicator } from "@features/chat/components/ChatPresenceComponents";
import withErrorBoundary from "@shared/hooks/withErrorBoundary";
import styles from "../../styles/chatPanelStyles";
import { validateIsNotUndefined } from "@/shared/utils/validations";
import { PiChatsCircle } from "react-icons/pi";
import { useParams } from "react-router-dom";
import useUserQueries from "@/core/network/api/queries/userQueries";
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "../../base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for the ChatPanel component.
 */
export interface IChatPanelProps extends IBaseComponentProps {
    // No additional props needed - uses URL params
}

/**
 * State for the ChatPanel component.
 */
interface IChatPanelState extends IBaseComponentState {
    showAnalytics: boolean;
    chatId: string;
    user: any;
    validatedChatId: string;
    chat: any;
    isLoading: boolean;
    isError: boolean;
    error: any;
    messages: any;
    participants: any;
    onlineUsers: any[];
    typingUsers: any[];
    recipient: any;
    recipientId: string;
    recipientName: string;
    performanceSummary: any;
}

/**
 * ChatPanel component that handles displaying and sending messages in a chat.
 * 
 * This component manages the chat interface, including message display,
 * input handling, and real-time updates. It follows enterprise patterns
 * with proper state management and error handling.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IChatPanelProps} props - The component props.
 * @returns {JSX.Element} - The rendered ChatPanel component.
 */
class ChatPanel extends BaseClassComponent<IChatPanelProps, IChatPanelState> {
    private userQueries: any;
    private chatService: any;

    constructor(props: IChatPanelProps) {
        super(props);

        this.userQueries = useUserQueries();
        this.chatService = useUnifiedChat();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            showAnalytics: false,
            chatId: '',
            validatedChatId: '',
            user: null,
            chat: null,
            isLoading: false,
            isError: false,
            error: null,
            messages: [],
            participants: [],
            onlineUsers: [],
            typingUsers: [],
            recipient: null,
            recipientId: '',
            recipientName: '',
            performanceSummary: null
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeChat();
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.cleanupChat();
    }

    /**
     * Initialize chat data
     */
    private initializeChat = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true });

            const params = useParams();
            const chatId = params.chatId || '';

            if (!chatId) {
                throw new Error('Chat ID is required');
            }

            const user = await this.userQueries.getSignedUserElseThrow();
            const chat = await this.chatService.getChat(chatId);
            const messages = await this.chatService.getMessages(chatId);
            const participants = await this.chatService.getParticipants(chatId);

            this.setState({
                chatId,
                validatedChatId: chatId,
                user,
                chat,
                messages,
                participants,
                isLoading: false
            });
        } catch (error) {
            this.setState({
                isError: true,
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Cleanup chat resources
     */
    private cleanupChat = (): void => {
        if (this.chatService && this.state.chatId) {
            this.chatService.leaveChat(this.state.chatId);
        }
    };

    /**
     * Handle message send
     */
    private handleMessageSend = async (content: string): Promise<void> => {
        try {
            if (!this.state.chatId || !content.trim()) return;

            await this.chatService.sendMessage(this.state.chatId, {
                content: content.trim(),
                senderId: this.state.user.id,
                timestamp: new Date().toISOString()
            });

            // Update local state optimistically
            this.setState(prevState => ({
                messages: [...prevState.messages, {
                    id: Date.now().toString(),
                    content: content.trim(),
                    senderId: this.state.user.id,
                    timestamp: new Date().toISOString(),
                    status: 'sent'
                }]
            }));
        } catch (error) {
            this.setState({
                isError: true,
                error: error as Error
            });
        }
    };

    /**
     * Handle analytics toggle
     */
    private handleToggleAnalytics = (): void => {
        this.setState(prevState => ({
            showAnalytics: !prevState.showAnalytics
        }));
    };

    /**
     * Handle user select
     */
    private handleUserSelect = (userId: string): void => {
        const user = this.state.participants.find((p: any) => p.id === userId);
        if (user) {
            this.setState({
                recipient: user,
                recipientId: user.id,
                recipientName: user.name
            });
        }
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.isError) return null;

        return (
            <ErrorComponent
                error={this.state.error}
                onRetry={this.initializeChat}
                context="ChatPanel"
            />
        );
    };

    /**
     * Render loading state
     */
    protected override renderLoading = (): React.ReactNode => {
        if (!this.state.isLoading) return null;

        return (
            <div className="chat-panel-loading">
                <div>Loading chat...</div>
            </div>
        );
    };

    /**
     * Main render method
     */
    protected override renderContent = (): React.ReactNode => {
        const {
            chat,
            messages,
            participants,
            onlineUsers,
            typingUsers,
            recipient,
            recipientName,
            showAnalytics,
            performanceSummary
        } = this.state;

        if (!this.state.isMounted) return null;

        if (!chat) {
            return <Placeholder />;
        }

        return (
            <ErrorBoundaryEnhanced
                onError={(error, errorInfo) => {
                    console.error('ChatPanel error:', error, errorInfo);
                }}
            >
                <div className="chat-panel">
                    <ChatHeadline
                        chat={chat}
                        recipient={recipient}
                        onToggleAnalytics={this.handleToggleAnalytics}
                        showAnalytics={showAnalytics}
                    />

                    <div className="chat-content">
                        <MessagesList
                            messages={messages}
                            currentUser={this.state.user}
                        />

                        <div className="chat-input-area">
                            <MessageInputWithTyping
                                onSendMessage={this.handleMessageSend}
                                typingUsers={typingUsers}
                            />

                            <ChatPresenceBar
                                onlineUsers={onlineUsers}
                                participants={participants}
                                onUserSelect={this.handleUserSelect}
                            />
                        </div>
                    </div>

                    {showAnalytics && performanceSummary && (
                        <div className="chat-analytics">
                            <div className="analytics-header">
                                <h3>Chat Analytics</h3>
                                <button onClick={this.handleToggleAnalytics}>
                                    ×
                                </button>
                            </div>
                            <div className="analytics-content">
                                <div className="metric">
                                    <span className="metric-label">Total Messages:</span>
                                    <span className="metric-value">{performanceSummary.totalMessages}</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-label">Active Users:</span>
                                    <span className="metric-value">{performanceSummary.activeUsers}</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-label">Response Time:</span>
                                    <span className="metric-value">{performanceSummary.averageResponseTime}ms</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </ErrorBoundaryEnhanced>
        );
    }
}

export default ChatPanel;
