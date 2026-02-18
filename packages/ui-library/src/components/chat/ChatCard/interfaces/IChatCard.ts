import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Chat data interface for ChatCard
 */
export interface IChatCardData {
    id: string;
    name: string;
    username: string;
    recentText: string;
    contactId: string;
    timestamp?: Date;
    unreadCount?: number;
    isActive?: boolean;
    avatar?: string;
}

/**
 * Props for ChatCard component
 * 
 * @interface IChatCardProps
 * @property {IChatCardData} chat - Chat data to display
 * @property {boolean} [isSelected] - Whether the chat is selected
 * @property {boolean} [showUnreadCount] - Whether to show unread count
 * @property {boolean} [showTimestamp] - Whether to show timestamp
 * @property {'sm' | 'md' | 'lg'} [avatarSize] - Avatar size
 * @property {() => void} [onClick] - Click handler
 * @property {(chatId: string) => void} [onChatSelect] - Chat selection handler
 * @property {string} [className] - Additional CSS classes
 * @property {boolean} [showOnlineStatus] - Whether to show online status
 * @property {boolean} [compact] - Whether to show compact version
 */
export interface IChatCardProps extends ISharedComponentProps {
    chat: IChatCardData;
    isSelected?: boolean;
    showUnreadCount?: boolean;
    showTimestamp?: boolean;
    avatarSize?: 'sm' | 'md' | 'lg';
    onClick?: () => void;
    onChatSelect?: (chatId: string) => void;
    showOnlineStatus?: boolean;
    compact?: boolean;
}

/**
 * Chat card state interface
 * 
 * @interface IChatCardState
 * @property {boolean} isHovered - Hover state
 * @property {boolean} isOnline - Online status
 * @property {boolean} isTyping - Typing status
 * @property {Error | null} error - Error state
 */
export interface IChatCardState extends IBaseComponentState {
    isHovered: boolean;
    isOnline: boolean;
    isTyping: boolean;
}
