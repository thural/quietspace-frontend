/**
 * Interface for ChatPanel component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for chat panel props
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
 * Chat message interface
 * 
 * Defines the structure of chat messages
 * with explicit typing for enterprise validation.
 */
export interface IChatMessage {
  /** Message unique identifier */
  id: string;

  /** Chat ID */
  chatId: string;

  /** Message text content */
  text: string;

  /** Sender user ID */
  senderId: string;

  /** Sender display name */
  senderName: string;

  /** Message timestamp */
  timestamp: string;

  /** Whether the message is read */
  isRead: boolean;

  /** Message type */
  type: 'text' | 'image' | 'file' | 'system';

  /** Optional message metadata */
  metadata?: Record<string, any>;
}

/**
 * Chat participant interface
 * 
 * Defines the structure of chat participants
 * with explicit typing for enterprise validation.
 */
export interface IChatParticipant {
  /** Participant unique identifier */
  id: string;

  /** Participant display name */
  name: string;

  /** Avatar image URL */
  avatar?: string;

  /** Participant status */
  status: 'online' | 'offline' | 'away' | 'busy';

  /** Optional participant metadata */
  metadata?: Record<string, any>;
}

/**
 * Chat user interface
 * 
 * Defines the structure of chat users
 * with explicit typing for enterprise validation.
 */
export interface IChatUser extends IChatParticipant {
  /** User is typing indicator */
  isTyping?: boolean;
}

/**
 * Props interface for ChatPanel component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for chat.
 */
export interface IChatPanelProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Chat ID to display */
  chatId?: string;

  /** Chat service instance - optional for dependency injection */
  chatService?: IChatService;

  /** Show header section */
  showHeader?: boolean;

  /** Show message input */
  showInput?: boolean;

  /** Show typing indicators */
  showTypingIndicators?: boolean;

  /** Show presence bar */
  showPresenceBar?: boolean;

  /** Chat layout variant */
  layout?: 'default' | 'compact' | 'full';

  /** Panel title */
  title?: string;

  /** Message send handler */
  onMessageSent?: (message: IChatMessage) => void;

  /** Message selection handler */
  onMessageSelect?: (messageId: string) => void;

  /** Chat load handler */
  onChatLoad?: (chatData: any) => void;

  /** Refresh handler */
  onRefresh?: () => void;

  /** Analytics toggle handler */
  onAnalyticsToggle?: () => void;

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
   * @returns {Promise<any>} Promise that resolves with chat data
   * @throws {Error} When chat retrieval fails
   */
  getChat(chatId: string): Promise<any>;

  /**
   * Sends a message
   * 
   * @param {IChatMessage} message - Message to send
   * @returns {Promise<void>} Promise that resolves on successful send
   * @throws {Error} When message send fails
   */
  sendMessage(message: IChatMessage): Promise<void>;

  /**
   * Marks messages as read
   * 
   * @param {string} chatId - Chat ID
   * @param {string[]} messageIds - Message IDs to mark as read
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markAsRead(chatId: string, messageIds: string[]): Promise<void>;

  /**
   * Starts typing indicator
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<void>} Promise that resolves on successful start
   * @throws {Error} When typing start fails
   */
  startTyping(chatId: string): Promise<void>;

  /**
   * Stops typing indicator
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<void>} Promise that resolves on successful stop
   * @throws {Error} When typing stop fails
   */
  stopTyping(chatId: string): Promise<void>;

  /**
   * Gets online users
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<IChatUser[]>} Promise that resolves with online users
   * @throws {Error} When retrieval fails
   */
  getOnlineUsers(chatId: string): Promise<IChatUser[]>;

  /**
   * Gets typing users
   * 
   * @param {string} chatId - Chat ID
   * @returns {Promise<IChatUser[]>} Promise that resolves with typing users
   * @throws {Error} When retrieval fails
   */
  getTypingUsers(chatId: string): Promise<IChatUser[]>;
}

/**
 * State interface for ChatPanel component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for chat flow.
 */
export interface IChatPanelState {
  /** Current chat ID */
  chatId: string;

  /** Chat messages array */
  messages: IChatMessage[];

  /** Chat participants array */
  participants: IChatParticipant[];

  /** Online users array */
  onlineUsers: IChatUser[];

  /** Typing users array */
  typingUsers: IChatUser[];

  /** Chat loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Current user */
  currentUser: IChatUser | null;

  /** Recipient user */
  recipient: IChatParticipant | null;

  /** Whether current user is typing */
  isTyping: boolean;

  /** Current message text */
  messageText: string;

  /** Whether to show analytics */
  showAnalytics: boolean;
}
