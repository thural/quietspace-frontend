/**
 * EmojiInput Component Interfaces
 * 
 * Type definitions for the EmojiInput component with emoji support.
 */

import { ForwardedRef } from 'react';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: any;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

export interface IEmojiInputProps extends BaseComponentProps {
  /** Whether emoji input is enabled */
  isEnabled?: boolean;
  /** Input value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Maximum length */
  maxLength?: number;
  /** Font size */
  fontSize?: number;
  /** Enter key handler */
  onEnter?: () => void;
  /** Forwarded ref */
  forwardedRef?: ForwardedRef<any>;
  /** Input variant */
  variant?: 'default' | 'outlined' | 'filled';
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  /** Placeholder text */
  placeholder?: string;
  /** Whether disabled */
  disabled?: boolean;
  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
  /** Element ID */
  id?: string;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Child elements */
  children?: React.ReactNode;
}
