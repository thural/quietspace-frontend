import { IBaseComponentProps } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Two Factor Auth Props
 * 
 * Enterprise two-factor authentication component props with
 * comprehensive configuration options.
 */
export interface ITwoFactorAuthProps extends IBaseComponentProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  /** Verification handler function */
  onVerify: (code: string) => Promise<void>;
  /** Initial verification code value */
  verificationCode?: string;
  /** Loading state override */
  isLoading?: boolean;
  /** Error state override */
  hasError?: boolean;
  /** Error message override */
  error?: string;
  /** Maximum length for verification code */
  maxLength?: number;
  /** Placeholder text for input */
  placeholder?: string;
  /** Title for the component */
  title?: string;
  /** Description or instructions */
  description?: string;
  /** Component variant */
  variant?: 'default' | 'compact' | 'inline';
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Two Factor Auth State
 * 
 * Enterprise two-factor authentication component state with
 * comprehensive tracking for verification flow.
 */
export interface ITwoFactorAuthState {
  /** Current verification code value */
  verificationCode: string;
  /** Loading state during verification */
  isLoading: boolean;
  /** Error state for failed verification */
  hasError: boolean;
  /** Error message when verification fails */
  error: Error | null;
}
