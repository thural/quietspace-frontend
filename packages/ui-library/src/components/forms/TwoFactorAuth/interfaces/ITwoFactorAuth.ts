import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Two Factor Auth Props
 */
export interface ITwoFactorAuthProps extends IBaseComponentProps {
  onVerify: (code: string) => Promise<void>;
  isLoading?: boolean;
  maxLength?: number;
  placeholder?: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'compact' | 'inline';
  className?: string;
  theme: ThemeTokens;
}

/**
 * Two Factor Auth State
 */
export interface ITwoFactorAuthState extends IBaseComponentState {
  code: string;
  isSubmitting: boolean;
  errorMessage: string | null;
  attempts: number;
  lastAttemptTime: Date | null;
}
