/**
 * Interface for ChatSidebar component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for chat sidebar props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - Business logic integration patterns
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Chat item interface
 * 
 * Defines the structure of chat items
 * with explicit typing for enterprise validation.
 */
export interface IChatItem {
  /** Chat unique identifier */
  id: string;

  /** Chat display name */
  name: string;

  /** Avatar image URL */
  avatar: string;

  /** Last message */
  lastMessage?: string;

  /** Message timestamp */
  timestamp: string;

  /** Unread message count */
  unreadCount: number;

  /** Whether the chat is online */
  isOnline: boolean;

  /** Whether someone is typing */
  isTyping: boolean;

  /** Chat members */
  members: string[];

  /** Optional chat metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for ChatSidebar component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for chat sidebar.
 */
export interface IChatSidebarProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Chat service instance - optional for dependency injection */
  chatService?: IChatService;

  /** Currently selected chat ID */
  selectedChatId?: string;

  /** Show header section */
  showHeader?: boolean;

  /** Show search functionality */
  showSearch?: boolean;

  /** Show online users section */
  showOnlineUsers?: boolean;

  /** Sidebar layout variant */
  layout?: 'default' | 'compact' | 'full';

  /** Sidebar title */
  title?: string;

  /** Chat selection handler */
  onChatSelect?: (chatId: string) => void;

  /** Chats load handler */
  onChatsLoad?: (chatData: any) => void;

  /** Create chat handler */
  onCreateChat?: () => void;

  /** Refresh handler */
  onRefresh?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * Chat service interface
 * 
 * Defines the contract for chat services
 * following dependency inversion principle.
 */
export interface IChatService {
  /**
   * Gets chat list
   * 
   * @returns {Promise<any>} Promise that resolves with chat list data
   * @throws {Error} When chat list retrieval fails
   */
  getChatList(): Promise<any>;

  /**
   * Creates a new chat
   * 
   * @param {Object} chatData - Chat creation data
   * @returns {Promise<IChatItem>} Promise that resolves with created chat
   * @throws {Error} When chat creation fails
   */
  createChat(chatData: any): Promise<IChatItem>;

  /**
   * Deletes a chat
   * 
   * @param {string} chatId - Chat ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When chat deletion fails
   */
  deleteChat(chatId: string): Promise<void>;

  /**
   * Marks chat as read
   * 
   * @param {string} chatId - Chat ID to mark as read
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markAsRead(chatId: string): Promise<void>;

  /**
   * Archives a chat
   * 
   * @param {string} chatId - Chat ID to archive
   * @returns {Promise<void>} Promise that resolves on successful archive
   * @throws {Error} When archiving fails
   */
  archiveChat(chatId: string): Promise<void>;
}

/**
 * State interface for ChatSidebar component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for chat sidebar flow.
 */
export interface IChatSidebarState {
  /** Chat items array */
  chats: IChatItem[];

  /** Online users array */
  onlineUsers: any[];

  /** Chat loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Currently selected chat ID */
  selectedChatId: string;

  /** Search query */
  searchQuery: string;

  /** Filtered chats array */
  filteredChats: IChatItem[];
}
