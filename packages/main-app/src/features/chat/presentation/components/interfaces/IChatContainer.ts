/**
 * Interface for ChatContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for chat container props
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
 * Chat status enum
 * 
 * Defines the possible status values for chat items
 * with explicit typing for enterprise validation.
 */
export enum IChatStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  AWAY = 'away',
  BUSY = 'busy',
  INVISIBLE = 'invisible'
}

/**
 * Chat item interface
 * 
 * Defines the structure of chat data
 * with explicit typing for enterprise validation.
 */
export interface IChatItem {
  /** Chat unique identifier */
  id: string;

  /** Chat display name */
  name: string;

  /** Avatar image URL */
  avatar?: string;

  /** Last message preview */
  lastMessage?: string;

  /** Timestamp for last message */
  timestamp?: string;

  /** Chat status */
  status?: IChatStatus;

  /** Unread message count */
  unreadCount?: number;

  /** Optional chat metadata */
  metadata?: Record<string, any>;
}

/**
 * Chat service interface
 * 
 * Defines the contract for chat services
 * following dependency inversion principle.
 */
export interface IChatService {
  /**
   * Gets all chats for a user
   * 
   * @param {string} userId - User ID
   * @returns {Promise<IChatItem[]>} Promise that resolves with chat list
   * @throws {Error} When chat retrieval fails
   */
  getChats(userId?: string): Promise<IChatItem[]>;

  /**
   * Gets a specific chat by ID
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<IChatItem>} Promise that resolves with chat data
   * @throws {Error} When chat retrieval fails
   */
  getChat(chatId: string): Promise<IChatItem>;

  /**
   * Creates a new chat
   * 
   * @param {IChatItem} chatData - Chat data
   * @returns {Promise<IChatItem>} Promise that resolves with created chat
   * @throws {Error} When chat creation fails
   */
  createChat(chatData: IChatItem): Promise<IChatItem>;

  /**
   * Updates an existing chat
   * 
   * @param {string} chatId - Chat ID
   * @param {IChatItem} chatData - Updated chat data
   * @returns {Promise<IChatItem>} Promise that resolves with updated chat
   * @throws {Error} When chat update fails
   */
  updateChat(chatId: string, chatData: IChatItem): Promise<IChatItem>;

  /**
   * Deletes a chat
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When chat deletion fails
   */
  deleteChat(chatId: string): Promise<void>;

  /**
   * Searches chats
   * 
   * @param {string} query - Search query
   * @returns {Promise<IChatItem[]>} Promise that resolves with search results
   * @throws {Error} When search fails
   */
  searchChats(query: string): Promise<IChatItem[]>;

  /**
   * Marks chat as read
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<void>} Promise that resolves on success
   * @throws {Error} When marking as read fails
   */
  markAsRead(chatId: string): Promise<void>;
}

/**
 * Props interface for ChatContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for chats.
 */
export interface IChatContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Chat service instance - optional for dependency injection */
  chatService?: IChatService;

  /** Show search input */
  showSearch?: boolean;

  /** Show status indicators */
  showStatus?: boolean;

  /** Sidebar title */
  title?: string;

  /** Currently selected chat ID */
  selectedChatId?: string;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** On chats load callback */
  onChatsLoad?: (chats: IChatItem[]) => void;

  /** On chat selection callback */
  onChatSelect?: (chatId: string) => void;

  /** On search change callback */
  onSearchChange?: (query: string) => void;

  /** On search submit callback */
  onSearchSubmit?: (query: string) => void;

  /** Retry handler for errors */
  onRetry?: () => void;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for ChatContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for chat flow.
 */
export interface IChatContainerState {
  /** Current chat list */
  chats: IChatItem[];

  /** Currently selected chat ID */
  selectedChatId: string | null;

  /** Chat loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Current search query */
  searchQuery: string;

  /** Show analytics panel */
  showAnalytics: boolean;

  /** Show metrics panel */
  showMetrics: boolean;
}
