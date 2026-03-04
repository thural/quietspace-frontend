import { ISharedComponentProps } from "@/interfaces/ISharedComponents";
import { IBaseComponentState } from "../../base/BaseClassComponent";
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
 * @property {string} [testId] - Test ID for testing
 */
export interface IChatSidebarProps {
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
    testId?: string;
    // Container props
    searchQuery?: string;
    isLoading?: boolean;
    isCollapsed?: boolean;
    filteredChats?: IChatSidebarData[];
    showCreateChat?: boolean;
    onToggleCollapse?: () => void;
    onCreateChat?: () => void;
    onCloseCreateChat?: () => void;
    onClearLoading?: () => void;
    onClearError?: () => void;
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
 * @property {IChatSidebarData[]} chats - All chats
 * @property {string} selectedChatId - Currently selected chat ID
 */
export interface IChatSidebarState {
    searchQuery: string;
    isLoading: boolean;
    isCollapsed: boolean;
    filteredChats: IChatSidebarData[];
    showCreateChat: boolean;
    chats?: IChatSidebarData[];
    selectedChatId?: string;
    error?: Error | null;
}
