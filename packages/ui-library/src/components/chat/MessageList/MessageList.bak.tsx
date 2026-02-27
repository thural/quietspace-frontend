import { MessageResponse } from "@/features/chat/data/models/chat";
import { ResId } from "@/shared/api/models/commonNative";
import PostMessageCard from "@/features/feed/presentation/components/post/PostMessageCard";
import InfinateScrollContainer, { InfinateScrollContainerProps } from "@/shared/ui/components/layout/InfinateScrollContainer/InfinateScrollContainer";
import { Messages } from "../../styles/MessageListStyles";
import { extractId } from "@/shared/utils/stringUtils";
import MessageBox from "./MessageBox";
import { PresenceIndicator } from "@features/chat/components/ChatPresenceComponents";
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "../../base/BaseClassComponent";
import { ReactNode } from "react";
import { useParams } from "react-router-dom";
import useUserQueries from "@/core/network/api/queries/userQueries";

/**
 * Props for MessagesList component, extending InfinateScrollContainerProps.
 *
 * @interface IMessageListProps
 * @extends InfinateScrollContainerProps
 * @property {Array<MessageResponse>} messages - The array of message objects to display.
 * @property {ResId} signedUserId - The ID of signed-in user for styling purposes.
 */
export interface IMessageListProps extends IBaseComponentProps, InfinateScrollContainerProps {
    messages: Array<MessageResponse>;
    signedUserId: ResId;
}

/**
 * State for MessagesList component.
 */
interface IMessageListState extends IBaseComponentState {
    onlineUsers: Set<string>;
    typingUsers: Set<string>;
    user: any;
    chatId: string;
    onlineInterval: NodeJS.Timeout | null;
    typingInterval: NodeJS.Timeout | null;
}

/**
 * Enhanced MessageList component with real-time updates and presence indicators.
 * 
 * This component renders a list of chat messages with real-time presence indicators,
 * typing indicators, and infinite scroll functionality. It simulates real-time updates
 * that would normally come from WebSocket connections.
 * 
 * Converted to class-based component following enterprise patterns.
 */
class MessagesList extends BaseClassComponent<IMessageListProps, IMessageListState> {

    private userQueries: any;

    constructor(props: IMessageListProps) {
        super(props);

        this.userQueries = useUserQueries();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            onlineUsers: new Set(),
            typingUsers: new Set(),
            user: null,
            chatId: '',
            onlineInterval: null,
            typingInterval: null
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializePresenceTracking();
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.cleanupPresenceTracking();
    }

    /**
     * Initialize presence tracking
     */
    private initializePresenceTracking = (): void => {
        const params = useParams();
        const chatId = params.chatId || '';

        this.setState({ chatId });

        // Simulate online users updates
        const onlineInterval = setInterval(() => {
            this.updateOnlineUsers();
        }, 5000);

        // Simulate typing indicators
        const typingInterval = setInterval(() => {
            this.updateTypingUsers();
        }, 3000);

        this.setState({
            onlineInterval,
            typingInterval
        });
    };

    /**
     * Cleanup presence tracking
     */
    private cleanupPresenceTracking = (): void => {
        if (this.state.onlineInterval) {
            clearInterval(this.state.onlineInterval);
        }
        if (this.state.typingInterval) {
            clearInterval(this.state.typingInterval);
        }
    };

    /**
     * Update online users (simulated)
     */
    private updateOnlineUsers = (): void => {
        // Simulate random online users
        const mockOnlineUsers = new Set(['user1', 'user2', 'user3']);
        this.setState({ onlineUsers: mockOnlineUsers });
    };

    /**
     * Update typing users (simulated)
     */
    private updateTypingUsers = (): void => {
        // Simulate random typing users
        const mockTypingUsers = new Set(['user1']);
        this.setState({ typingUsers: mockTypingUsers });
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="message-list-error">
                <p>Error loading messages: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Render loading state
     */
    protected override renderLoading = (): React.ReactNode => {
        return (
            <div className="message-list-loading">
                <div>Loading messages...</div>
            </div>
        );
    };

    /**
     * Render message item
     */
    private renderMessageItem = (message: MessageResponse): ReactNode => {
        const { signedUserId } = this.props;
        const isOwn = message.senderId === signedUserId;

        return (
            <MessageBox
                key={extractId(message)}
                message={message}
                isOwn={isOwn}
                theme={this.props.theme}
            />
        );
    };

    /**
     * Main render method
     */
    protected override renderContent = (): React.ReactNode => {
        const { messages, theme } = this.props;
        const { onlineUsers, typingUsers } = this.state;

        if (!this.state.isMounted) return null;

        return (
            <div className="message-list">
                <InfinateScrollContainer
                    items={messages}
                    renderItem={this.renderMessageItem}
                    theme={theme}
                />

                <PresenceIndicator
                    onlineUsers={Array.from(onlineUsers)}
                    typingUsers={Array.from(typingUsers)}
                    theme={theme}
                />
            </div>
        );
    }
}

export default MessagesList;
