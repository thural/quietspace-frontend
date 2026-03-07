import { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Auth Layout Props Interface
 */
export interface IAuthLayoutProps extends BaseComponentProps {
  /** Logo or branding element */
  logo?: ReactNode;
  /** Main authentication content */
  children: ReactNode;
  /** Footer content (links, etc.) */
  footer?: ReactNode;
  /** Background pattern or image */
  background?: ReactNode;
  /** Layout variant */
  variant?: 'centered' | 'split' | 'card';
  /** Authentication title */
  title?: string;
  /** Authentication subtitle */
  subtitle?: string;
  /** Whether to show branding */
  showBranding?: boolean;
  /** Whether to show footer */
  showFooter?: boolean;
  /** Maximum width of auth container */
  maxWidth?: string;
}

/**
 * Auth Layout State Interface
 */
export interface IAuthLayoutState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
