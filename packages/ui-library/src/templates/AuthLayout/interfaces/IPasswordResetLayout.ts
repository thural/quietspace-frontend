import { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Reset Step Type
 */
export type ResetStep = 'email' | 'verification' | 'reset' | 'success';

/**
 * Password Reset Layout Props Interface
 */
export interface IPasswordResetLayoutProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Company logo */
  logo?: ReactNode;
  
  /** Current step */
  currentStep?: ResetStep;
  
  /** Email step title */
  emailTitle?: string;
  
  /** Email step subtitle */
  emailSubtitle?: string;
  
  /** Verification step title */
  verificationTitle?: string;
  
  /** Verification step subtitle */
  verificationSubtitle?: string;
  
  /** Reset step title */
  resetTitle?: string;
  
  /** Reset step subtitle */
  resetSubtitle?: string;
  
  /** Success step title */
  successTitle?: string;
  
  /** Success step subtitle */
  successSubtitle?: string;
  
  /** Email value */
  emailValue?: string;
  
  /** Verification code */
  verificationCode?: string;
  
  /** New password */
  newPassword?: string;
  
  /** Confirm password */
  confirmPassword?: string;
  
  /** Email placeholder */
  emailPlaceholder?: string;
  
  /** Verification placeholder */
  verificationPlaceholder?: string;
  
  /** New password placeholder */
  newPasswordPlaceholder?: string;
  
  /** Confirm password placeholder */
  confirmPasswordPlaceholder?: string;
  
  /** Show back to login */
  showBackToLogin?: boolean;
  
  /** Back to login link */
  backToLoginLink?: string;
  
  /** Back to login text */
  backToLoginText?: string;
  
  /** Layout variant */
  variant?: 'centered' | 'split' | 'card' | 'minimal';
  
  /** Background pattern */
  background?: ReactNode;
  
  /** Loading state */
  loading?: boolean;
  
  /** Form errors */
  formErrors?: Record<string, string>;
  
  /** Success message */
  successMessage?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On email submit */
  onEmailSubmit?: (email: string) => void;
  
  /** On verification submit */
  onVerificationSubmit?: (code: string) => void;
  
  /** On password reset submit */
  onPasswordResetSubmit?: (newPassword: string) => void;
  
  /** On field change */
  onFieldChange?: (field: string, value: string) => void;
  
  /** On resend code */
  onResendCode?: () => void;
  
  /** On back to login */
  onBackToLogin?: () => void;
}

/**
 * Password Reset Layout State Interface
 */
export interface IPasswordResetLayoutState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
