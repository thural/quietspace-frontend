/**
 * Interface for BatchSendForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for batch send form props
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
 * User data interface
 * 
 * Defines the structure of user data
 * with explicit typing for enterprise validation.
 */
export interface IUserData {
  /** User unique identifier */
  id: string;

  /** User display name */
  name: string;

  /** User email address */
  email: string;

  /** User avatar URL */
  avatar?: string;

  /** Whether the user is online */
  isOnline?: boolean;

  /** User status */
  status?: 'active' | 'away' | 'offline' | 'busy';

  /** Optional user metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for BatchSendForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for batch sharing.
 */
export interface IBatchSendFormProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post ID to share */
  postId: string;

  /** Chat service instance - optional for dependency injection */
  chatService?: IChatService;

  /** Show header section */
  showHeader?: boolean;

  /** Show search functionality */
  showSearch?: boolean;

  /** Show preview mode */
  showPreview?: boolean;

  /** Form layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Batch send success callback */
  onBatchSent?: (batchData: any) => void;

  /** Form toggle callback */
  toggleForm?: () => void;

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
   * Gets available users for batch sharing
   * 
   * @returns {Promise<IUserData[]>} Promise that resolves with available users
   * @throws {Error} When user retrieval fails
   */
  getAvailableUsers(): Promise<IUserData[]>;

  /**
   * Sends batch message to multiple users
   * 
   * @param {Object} batchData - Batch message data
   * @returns {Promise<void>} Promise that resolves on successful send
   * @throws {Error} When batch send fails
   */
  sendBatchMessage(batchData: {
    postId: string;
    message: string;
    recipientIds: string[];
  }): Promise<void>;

  /**
   * Gets user data
   * 
   * @param {string} userId - User ID
   * @returns {Promise<IUserData>} Promise that resolves with user data
   * @throws {Error} When user retrieval fails
   */
  getUser(userId: string): Promise<IUserData>;

  /**
   * Sends direct message to user
   * 
   * @param {string} userId - User ID
   * @param {string} message - Message content
   * @returns {Promise<void>} Promise that resolves on successful send
   * @throws {Error} When message send fails
   */
  sendDirectMessage(userId: string, message: string): Promise<void>;

  /**
   * Gets chat history with user
   * 
   * @param {string} userId - User ID
   * @returns {Promise<any[]>} Promise that resolves with chat history
   * @throws {Error} When chat history retrieval fails
   */
  getChatHistory(userId: string): Promise<any[]>;

  /**
   * Marks messages as read
   * 
   * @param {string} userId - User ID
   * @param {string[]} messageIds - Message IDs to mark as read
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markMessagesAsRead(userId: string, messageIds: string[]): Promise<void>;
}

/**
 * State interface for BatchSendForm component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for batch sharing flow.
 */
export interface IBatchSendFormState {
  /** Post ID */
  postId: string;

  /** Selected users for sharing */
  selectedUsers: IUserData[];

  /** Search query for filtering users */
  searchQuery: string;

  /** Available users list */
  availableUsers: IUserData[];

  /** Search results */
  searchResults: IUserData[];

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Batch sending state */
  isSending: boolean;

  /** Message to send */
  message: string;

  /** Whether preview mode is active */
  isPreviewMode: boolean;
}
