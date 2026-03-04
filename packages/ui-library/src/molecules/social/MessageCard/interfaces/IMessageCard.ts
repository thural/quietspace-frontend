/**
 * MessageCard Component Interface
 * 
 * Defines the contract for the MessageCard component with enterprise-grade
 * message display functionality including sender information, status indicators,
 * and interactive features.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { IBaseComponentProps } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Message sender interface
 */
export interface IMessageSender {
  /** Sender name */
  name: string;
  /** Sender avatar URL */
  avatar?: string;
}

/**
 * Message status types
 */
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

/**
 * Message variant types
 */
export type MessageVariant = 'default' | 'compact' | 'detailed';

/**
 * MessageCard component props interface
 */
export interface IMessageCardProps extends IBaseComponentProps {
  /** Message content */
  message: string;
  /** Sender information */
  sender?: IMessageSender;
  /** Message timestamp */
  timestamp?: string;
  /** Whether the message is from the current user */
  isOwn?: boolean;
  /** Message status */
  status?: MessageStatus;
  /** Whether to show delete button */
  showDelete?: boolean;
  /** Delete handler */
  onDelete?: () => void;
  /** Click handler */
  onClick?: () => void;
  /** Message variant */
  variant?: MessageVariant;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * MessageCard component state interface
 */
export interface IMessageCardState {
  /** Whether the message is being hovered */
  isHovered: boolean;
  /** Whether the message is being deleted */
  isDeleting: boolean;
}
