import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Chat data interface for ChatSidebar
 */
export interface IChatSidebarData {
    id: string;
    name: string;
    username: string;
    recentText: string;
    contactId: string;
    timestamp?: Date;
    unreadCount?: number;
    isActive?: boolean;
    members?: Array<{ id: string; name: string }>;
}

/**
 * Props for ChatSidebar component
 * 
 * @interface IChatSidebarProps
 * @property {IChatSidebarData[]} chats - Array of chat data
 * @property {string} [selectedChatId] - Currently selected chat ID
 * @property {(chatId: string) => void} [onChatSelect] - Chat selection handler
 * @property {boolean} [showSearch] - Whether to show search functionality
 * @property {boolean} [showTypingIndicators] - Whether to show typing indicators
 * @property {boolean} [showOnlineStatus] - Whether to show online status
 * @property {boolean} [compact] - Whether to show compact version
 * @property {string} [searchPlaceholder] - Search input placeholder
 * @property {(query: string) => void} [onSearch] - Search handler
 * @property {ReactNode} [header] - Custom header component
 * @property {ReactNode} [footer] - Custom footer component
 * @property {any} [chat] - Chat instance from useUnifiedChat
 */
export interface IChatSidebarProps extends ISharedComponentProps {
    chats: IChatSidebarData[];
    selectedChatId?: string;
    onChatSelect?: (chatId: string) => void;
    showSearch?: boolean;
    showTypingIndicators?: boolean;
    showOnlineStatus?: boolean;
    compact?: boolean;
    searchPlaceholder?: string;
    onSearch?: (query: string) => void;
    header?: ReactNode;
    footer?: ReactNode;
    chat?: any;
}

/**
 * Chat sidebar state interface
 * 
 * @interface IChatSidebarState
 * @property {string} searchQuery - Current search query
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} isCollapsed - Collapsed state
 * @property {IChatSidebarData[]} filteredChats - Filtered chat list
 * @property {boolean} showCreateChat] - Create chat dialog visibility
 */
export interface IChatSidebarState extends IBaseComponentState {
    searchQuery: string;
    isLoading: boolean;
    isCollapsed: boolean;
    filteredChats: IChatSidebarData[];
    showCreateChat: boolean;
}
