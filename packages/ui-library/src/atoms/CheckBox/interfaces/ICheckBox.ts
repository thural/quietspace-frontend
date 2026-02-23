import { ChangeEvent } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * CheckBox component props interface
 * 
 * IMPORTANT: ThemeTokens is required for enterprise consistency - no optional theme.
 */
export interface ICheckBoxProps {
  /** The value to be returned when checked */
  value?: string;
  /** Change event handler */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Size variant of the checkbox */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Whether the checkbox is disabled */
  disabled?: boolean;
  /** Whether the checkbox is in error state */
  error?: boolean;
  /** Whether the checkbox is checked */
  checked?: boolean;
  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * CheckBox component state interface
 */
export interface ICheckBoxState {
  /** Internal checked state */
  checked: boolean;
  /** Whether the component is focused */
  isFocused: boolean;
}
