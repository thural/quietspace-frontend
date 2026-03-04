/**
 * User Query Item Component Interfaces
 * 
 * Enterprise-grade interfaces for UserQueryItem component
 * with comprehensive type definitions and documentation.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * User data interface for UserQueryItem
 */
export interface UserResponse {
  id: string;
  username?: string;
  name?: string;
  email?: string;
  avatar?: string;
}

/**
 * User profile response interface
 */
export interface UserProfileResponse {
  id: string;
  name: string;
  email: string;
  username: string;
  avatar?: string;
  role?: string;
  status?: 'active' | 'inactive';
  lastActive?: string;
}

/**
 * Mouse event function type
 */
export type MouseEventFn = (event: React.MouseEvent) => void;

/**
 * User Query Item Component State
 */
export interface IUserQueryItemState extends IBaseComponentState {
  /** Currently signed-in user */
  signedUser?: UserProfileResponse;
}

/**
 * User Query Item Component Props
 * 
 * Defines the properties accepted by the UserQueryItem component.
 * Extends base component with user-specific properties.
 */
export interface IUserQueryItemProps extends IBaseComponentProps {
  /** User data to be displayed in item */
  data: UserResponse;

  /** Whether to display the follow toggle button */
  hasFollowToggle?: boolean;

  /** Optional function to handle item click events */
  handleItemClick?: MouseEventFn;

  /** Optional children to render alongside the user info */
  children?: ReactNode;

  /** Theme tokens object */
  theme?: ThemeTokens;
}
