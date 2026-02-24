/**
 * Interface for ActivationForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for activation form props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - Business logic integration patterns
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Activation data interface
 * 
 * Defines the structure of activation data
 * with explicit typing for enterprise validation.
 */
export interface IActivationData {
  /** User email address */
  email: string;

  /** Activation code */
  activationCode: string;

  /** Code expiration timestamp */
  expiresAt: string;

  /** Whether the account is activated */
  isActivated: boolean;
}

/**
 * Activation service interface
 * 
 * Defines the contract for activation services
 * following dependency inversion principle.
 */
export interface IActivationService {
  /**
   * Gets activation data for a user
   * 
   * @param {string} email - User email address
   * @returns {Promise<IActivationData>} Promise that resolves with activation data
   * @throws {Error} When activation data retrieval fails
   */
  getActivationData(email: string): Promise<IActivationData>;

  /**
   * Activates a user account
   * 
   * @param {string} email - User email address
   * @param {string} activationCode - Activation code
   * @returns {Promise<void>} Promise that resolves on successful activation
   * @throws {Error} When activation fails
   */
  activate(email: string, activationCode: string): Promise<void>;

  /**
   * Resends activation code
   * 
   * @param {string} email - User email address
   * @returns {Promise<void>} Promise that resolves on successful resend
   * @throws {Error} When resend fails
   */
  resendActivationCode(email: string): Promise<void>;

  /**
   * Validates activation code
   * 
   * @param {string} email - User email address
   * @param {string} activationCode - Activation code to validate
   * @returns {Promise<boolean>} Promise that resolves with validation result
   * @throws {Error} When validation fails
   */
  validateActivationCode(email: string, activationCode: string): Promise<boolean>;
}

/**
 * Props interface for ActivationForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for activation.
 */
export interface IActivationFormProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** User email address for activation */
  email: string;

  /** Activation service instance - optional for dependency injection */
  activationService?: IActivationService;

  /** Show header section */
  showHeader?: boolean;

  /** Show countdown timer */
  showTimer?: boolean;

  /** Show resend code button */
  showResend?: boolean;

  /** Container title */
  title?: string;

  /** Activation success callback */
  onActivationSuccess?: () => void;

  /** Resend success callback */
  onResendSuccess?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for ActivationForm component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for activation flow.
 */
export interface IActivationFormState {
  /** Current activation data */
  activationData: IActivationData | null;

  /** Activation loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Current activation code input */
  activationCode: string;

  /** Resend code loading state */
  isResending: boolean;

  /** Time remaining for code expiration */
  timeRemaining: number;

  /** Whether countdown is active */
  countdownActive: boolean;
}
