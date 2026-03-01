import { ForwardedRef } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * EmojiInput component props interface
 */
export interface IEmojiInputProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;

  /** Input value */
  value?: string;

  /** Change handler */
  onChange?: (value: string, event?: React.ChangeEvent<HTMLInputElement>) => void;

  /** Maximum length */
  maxLength?: number;

  /** Font size */
  fontSize?: number;

  /** Placeholder text */
  placeholder?: string;

  /** Whether disabled */
  disabled?: boolean;

  /** Enter key handler */
  onEnter?: () => void;

  /** Forwarded ref */
  forwardedRef?: ForwardedRef<HTMLInputElement>;

  /** Input variant */
  variant?: ComponentVariant | 'default';

  /** Input size */
  size?: ComponentSize;

  /** Show emoji button */
  showEmojiButton?: boolean;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;

  /** Custom inline styles */
  style?: React.CSSProperties;

  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
}

/**
 * EmojiInput component state interface
 */
export interface IEmojiInputState {
  /** Input value */
  value: string;

  /** Component focused state */
  isFocused: boolean;

  /** Show emoji picker state */
  showEmojiPicker: boolean;
}
