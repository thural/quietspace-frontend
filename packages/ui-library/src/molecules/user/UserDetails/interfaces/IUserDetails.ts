/**
 * UserDetails Props Interface
 *
 * Comprehensive interface defining the contract for UserDetails
 * with enterprise-grade type safety and Java-style documentation.
 *
 * IMPORTANT: ThemeTokens is required for enterprise consistency - no optional theme.
 */
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import type { ReactNode } from 'react';
import { IBaseComponentProps } from '../../../base/BaseClassComponent';

/**
 * User data interface for comprehensive user information
 */
export interface IUserData {
  /** User's full name */
  name: string;
  /** User's email address (optional) */
  email?: string;
  /** User's role or position (optional) */
  role?: string;
  /** User's department (optional) */
  department?: string;
  /** User's location (optional) */
  location?: string;
  /** User's join date (optional) */
  joinDate?: string;
  /** User's current status */
  status?: 'online' | 'offline' | 'away' | 'busy';
}

/**
 * UserDetails component props interface
 */
export interface IUserDetailsProps extends IBaseComponentProps {
  /** User information object containing comprehensive user data */
  user: IUserData;

  /** Display mode for the component */
  mode?: 'full' | 'compact' | 'minimal';

  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
}

/**
 * UserDetails component state interface
 */
export interface IUserDetailsState {
  /** Component internal state */
  mounted: boolean;
}
