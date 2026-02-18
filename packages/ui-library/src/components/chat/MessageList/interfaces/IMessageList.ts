import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Message data interface
 */
export interface IMessageData {
    id: string;
    content: string;
    senderId: string;
    senderName: string;
    timestamp: Date;
    isOwn: boolean;
    type: 'text' | 'image' | 'file' | 'system';
    status?: 'sending' | 'sent' | 'delivered' | 'read';
    reactions?: Array<{
        emoji: string;
        count: number;
        users: string[];
    }>;
    attachments?: Array<{
        type: string;
        url: string;
        name: string;
        size?: number;
    }>;
}

/**
 * Infinite scroll container props
 */
export interface IInfiniteScrollProps {
    onLoadMore?: () => void;
    hasMore?: boolean;
    isLoading?: boolean;
    threshold?: number;
}

/**
 * Props for MessageList component
 * 
 * @interface IMessageListProps
 * @property {IMessageData[]} messages - Array of messages to display
 * @property {string} currentUserId - Current user ID
 * @property {string} [chatId] - Current chat ID
 * @property {boolean} [showPresenceIndicators] - Whether to show presence indicators
 * @property {boolean} [showTypingIndicators] - Whether to show typing indicators
 * @property {boolean} [enableInfiniteScroll] - Whether to enable infinite scroll
 * @property {() => void} [onLoadMore] - Load more messages handler
 * @property {boolean} [hasMore] - Whether there are more messages to load
 * @property {boolean} [isLoading] - Loading state
 * @property {(messageId: string) => void} [onMessageClick] - Message click handler
 * @property {(messageId: string, reaction: string) => void} [onReactionAdd] - Reaction add handler
 * @property {(messageId: string) => void} [onMessageDelete] - Message delete handler
 */
export interface IMessageListProps extends ISharedComponentProps, IInfiniteScrollProps {
    messages: IMessageData[];
    currentUserId: string;
    chatId?: string;
    showPresenceIndicators?: boolean;
    showTypingIndicators?: boolean;
    enableInfiniteScroll?: boolean;
    onLoadMore?: () => void;
    hasMore?: boolean;
    isLoading?: boolean;
    onMessageClick?: (messageId: string) => void;
    onReactionAdd?: (messageId: string, reaction: string) => void;
    onMessageDelete?: (messageId: string) => void;
}

/**
 * Message list state interface
 * 
 * @interface IMessageListState
 * @property {Set<string>} onlineUsers - Set of online user IDs
 * @property {Set<string>} typingUsers - Set of typing user IDs
 * @property {any} user - Current user data
 * @property {string} chatId - Current chat ID
 * @property {NodeJS.Timeout | null} onlineInterval - Online status update interval
 * @property {NodeJS.Timeout | null} typingInterval - Typing indicator update interval
 * @property {boolean} isScrolledToBottom - Whether scrolled to bottom
 * @property {Map<string, HTMLElement>} messageElements - Message element references
 */
export interface IMessageListState extends IBaseComponentState {
    onlineUsers: Set<string>;
    typingUsers: Set<string>;
    user: any;
    chatId: string;
    onlineInterval: NodeJS.Timeout | null;
    typingInterval: NodeJS.Timeout | null;
    isScrolledToBottom: boolean;
    messageElements: Map<string, HTMLElement>;
}
