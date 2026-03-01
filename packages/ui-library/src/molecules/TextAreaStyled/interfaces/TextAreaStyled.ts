import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * TextAreaStyled component props interface
 */
export interface ITextAreaStyledProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;

  /** Input name */
  name?: string;

  /** Input value */
  value?: string;

  /** Change handler */
  onChange?: (value: string, event?: React.ChangeEvent<HTMLTextAreaElement>) => void;

  /** Placeholder text */
  placeholder?: string;

  /** Maximum length */
  maxLength?: number;

  /** Minimum length */
  minLength?: number;

  /** Whether disabled */
  disabled?: boolean;

  /** Error state */
  error?: string | boolean;

  /** Number of rows */
  rows?: number;

  /** Minimum height */
  minHeight?: number;

  /** Auto resize setting */
  autoResize?: boolean;

  /** Show character count */
  showCharacterCount?: boolean;

  /** Helper text */
  helperText?: string;

  /** Input variant */
  variant?: ComponentVariant | 'default';

  /** Input size */
  size?: ComponentSize;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;

  /** Focus event handler */
  onFocus?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;

  /** Blur event handler */
  onBlur?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
}

/**
 * TextAreaStyled component state interface
 */
export interface ITextAreaStyledState {
  /** Component focused state */
  isFocused: boolean;

  /** Character count */
  characterCount: number;
}
