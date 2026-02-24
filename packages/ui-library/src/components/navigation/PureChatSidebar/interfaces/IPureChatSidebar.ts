/**
 * Interface for PureChatSidebar component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure chat sidebar props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - No business logic dependencies
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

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
 * Props interface for PureChatSidebar component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureChatSidebarProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** List of chats to display */
  chats?: IChatItem[];

  /** Currently active chat ID */
  activeChatId?: string;

  /** Show search input */
  showSearch?: boolean;

  /** Show status indicators */
  showStatus?: boolean;

  /** Search input placeholder */
  placeholder?: string;

  /** Sidebar title */
  title?: string;

  /** Loading state from parent */
  isLoading?: boolean;

  /** Search change handler */
  onSearchChange?: (query: string) => void;

  /** Search submit handler */
  onSearchSubmit?: (query: string) => void;

  /** Chat selection handler */
  onChatSelect?: (chatId: string) => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureChatSidebar component
 * 
 * Pure UI component state - only manages UI-specific state
 * like search query and active chat selection.
 */
export interface IPureChatSidebarState {
  /** Current search query */
  searchQuery: string;

  /** Currently selected chat ID */
  activeChatId: string | null;
}
