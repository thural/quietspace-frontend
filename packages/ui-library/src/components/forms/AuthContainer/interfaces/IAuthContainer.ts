/**
 * Interface for AuthContainer component
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * Authentication form types
 */
export type AuthFormType = 'login' | 'signup' | 'activation';

/**
 * Props interface for AuthContainer component
 */
export interface IAuthContainerProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
  
  /** Current form type to display */
  currentForm?: AuthFormType;
  
  /** Form change handler */
  onFormChange?: (formType: AuthFormType) => void;
  
  /** Brand title */
  brandTitle?: string;
  
  /** Brand subtitle */
  brandSubtitle?: string;
  
  /** Brand description */
  brandDescription?: string;
  
  /** Show security monitor (development only) */
  showSecurityMonitor?: boolean;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Test ID for testing infrastructure */
  testId?: string;
  
  /** Children elements */
  children?: ReactNode;
}

/**
 * State interface for AuthContainer component
 */
export interface IAuthContainerState {
  /** Current form type */
  currentForm: AuthFormType;
  
  /** Component mounted state */
  isMounted: boolean;
  
  /** Current path from router */
  currentPath: string;
}
