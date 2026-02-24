/**
 * Interface for AuthContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for auth container props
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
 * User interface
 * 
 * Defines the structure of user data
 * with explicit typing for enterprise validation.
 */
export interface IUser {
  /** User unique identifier */
  id: string;

  /** User email */
  email: string;

  /** User display name */
  name: string;

  /** Whether the user account is active */
  isActive: boolean;

  /** Account creation date */
  createdAt: string;

  /** Optional user metadata */
  metadata?: Record<string, any>;
}

/**
 * Auth service interface
 * 
 * Defines the contract for authentication services
 * following dependency inversion principle.
 */
export interface IAuthService {
  /**
   * Logs in a user
   * 
   * @param {Object} credentials - Login credentials
   * @returns {Promise<IUser>} Promise that resolves with user data
   * @throws {Error} When login fails
   */
  login(credentials: { email: string; password: string }): Promise<IUser>;

  /**
   * Registers a new user
   * 
   * @param {Object} userData - User registration data
   * @returns {Promise<IUser>} Promise that resolves with user data
   * @throws {Error} When registration fails
   */
  signup(userData: { email: string; password: string; name: string }): Promise<IUser>;

  /**
   * Activates a user account
   * 
   * @param {string} activationCode - Activation code
   * @returns {Promise<IUser>} Promise that resolves with user data
   * @throws {Error} When activation fails
   */
  activate(activationCode: string): Promise<IUser>;

  /**
   * Logs out the current user
   * 
   * @returns {Promise<void>} Promise that resolves on successful logout
   * @throws {Error} When logout fails
   */
  logout(): Promise<void>;

  /**
   * Gets the current authenticated user
   * 
   * @returns {IUser | null} Current user or null if not authenticated
   */
  getCurrentUser(): IUser | null;

  /**
   * Checks if user is authenticated
   * 
   * @returns {boolean} Whether user is authenticated
   */
  isAuthenticated(): boolean;
}

/**
 * Props interface for AuthContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for authentication.
 */
export interface IAuthContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Auth service instance - optional for dependency injection */
  authService?: IAuthService;

  /** Initial view to display */
  initialView?: 'login' | 'signup' | 'activation' | 'authenticated';

  /** Show header section */
  showHeader?: boolean;

  /** Show security monitor */
  showSecurityMonitor?: boolean;

  /** Container title */
  title?: string;

  /** Error message to display */
  error?: string;

  /** Login success callback */
  onLogin?: (user: IUser) => void;

  /** Signup success callback */
  onSignup?: (user: IUser) => void;

  /** Activation success callback */
  onActivation?: (user: IUser) => void;

  /** Logout callback */
  onLogout?: () => void;

  /** Auth state change callback */
  onAuthStateChange?: (user: IUser | null) => void;

  /** View change callback */
  onViewChange?: (view: string) => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for AuthContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for authentication flow.
 */
export interface IAuthContainerState {
  /** Current authentication view */
  currentView: 'login' | 'signup' | 'activation' | 'authenticated';

  /** Authentication loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Current authenticated user */
  user: IUser | null;

  /** Security status */
  securityStatus: 'secure' | 'warning' | 'danger';
}
