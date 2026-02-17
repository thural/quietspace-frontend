/**
 * EmojiInput Component Interfaces
 * 
 * Type definitions for the EmojiInput component with emoji support.
 */

import { IBaseComponentProps } from '../../../components/base/BaseClassComponent';
import { ForwardedRef } from 'react';

export interface IEmojiInputProps extends IBaseComponentProps {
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
  /** Theme object */
  theme?: any;
}
