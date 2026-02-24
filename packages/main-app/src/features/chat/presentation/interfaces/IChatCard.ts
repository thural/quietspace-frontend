/**
 * Interface for ChatCard component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for chat card props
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
 * Chat data interface
 * 
 * Defines the structure of chat data
 * with explicit typing for enterprise validation.
 */
export interface IChatData {
  /** Chat unique identifier */
  id: string;

  /** Chat name */
  name?: string;

  /** Chat avatar URL */
  avatar?: string;

  /** Chat participants */
  participants?: Array<{
    id: string;
    name: string;
    avatar?: string;
  }>;

  /** Chat creation timestamp */
  createdAt?: string;

  /** Last message */
  lastMessage?: {
    id: string;
    content: string;
    timestamp: string;
    sender: {
      id: string;
      name: string;
      avatar: string;
    };
    isRead: boolean;
  };

  /** Whether the chat is online */
  isOnline?: boolean;

  /** Unread message count */
  unreadCount?: number;

  /** Chat type */
  type?: 'direct' | 'group';

  /** Optional chat metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for ChatCard component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for chat cards.
 */
export interface IChatCardProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Chat data to display */
  chat: IChatData;

  /** Chat service instance - optional for dependency injection */
  chatService?: IChatService;

  /** Show header section */
  showHeader?: boolean;

  /** Show action buttons */
  showActions?: boolean;

  /** Card layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Card click handler */
  onClick?: (chatId: string) => void;

  /** Mark as read handler */
  onMarkAsRead?: (chatId: string) => void;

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
   * Gets chat data
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<IChatData>} Promise that resolves with chat data
   * @throws {Error} When chat retrieval fails
   */
  getChat(chatId: string): Promise<IChatData>;

  /**
   * Marks chat as read
   * 
   * @param {string} chatId - Chat ID to mark as read
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markAsRead(chatId: string): Promise<void>;

  /**
   * Gets chat messages
   * 
   * @param {string} chatId - Chat ID
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} Promise that resolves with messages data
   * @throws {Error} When message retrieval fails
   */
  getChatMessages(chatId: string, params: {
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<{
    messages: any[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
  }>;

  /**
   * Sends message to chat
   * 
   * @param {string} chatId - Chat ID
   * @param {Object} messageData - Message data to send
   * @returns {Promise<Object>} Promise that resolves with sent message
   * @throws {Error} When message send fails
   */
  sendMessage(chatId: string, messageData: {
    content: string;
    type?: 'text' | 'image' | 'file';
    metadata?: Record<string, any>;
  }): Promise<any>;

  /**
   * Gets chat participants
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<Array>} Promise that resolves with participants
   * @throws {Error} When participant retrieval fails
   */
  getChatParticipants(chatId: string): Promise<Array<{
    id: string;
    name: string;
    avatar?: string;
    role?: 'admin' | 'moderator' | 'member';
  }>>;

  /**
   * Adds participant to chat
   * 
   * @param {string} chatId - Chat ID
   * @param {string} userId - User ID to add
   * @returns {Promise<void>} Promise that resolves on successful addition
   * @throws {Error} When addition fails
   */
  addParticipant(chatId: string, userId: string): Promise<void>;

  /**
   * Removes participant from chat
   * 
   * @param {string} chatId - Chat ID
   * @param {string} userId - User ID to remove
   * @returns {Promise<void>} Promise that resolves on successful removal
   * @throws {Error} When removal fails
   */
  removeParticipant(chatId: string, userId: string): Promise<void>;

  /**
   * Updates chat settings
   * 
   * @param {string} chatId - Chat ID
   * @param {Object} settings - Settings to update
   * @returns {Promise<Object>} Promise that resolves with updated settings
   * @throws {Error} When update fails
   */
  updateChatSettings(chatId: string, settings: {
    name?: string;
    avatar?: string;
    type?: 'direct' | 'group';
    metadata?: Record<string, any>;
  }): Promise<IChatData>;

  /**
   * Deletes chat
   * 
   * @param {string} chatId - Chat ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When deletion fails
   */
  deleteChat(chatId: string): Promise<void>;
}

/**
 * State interface for ChatCard component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for chat card flow.
 */
export interface IChatCardState {
  /** Chat data */
  chat: IChatData | null;

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Whether chat is online */
  isOnline: boolean;

  /** Unread message count */
  unreadCount: number;

  /** Last message data */
  lastMessage: any | null;
}
