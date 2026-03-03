/**
 * Sidebar Organism Interface
 * 
 * Defines the contract for the Sidebar organism with enterprise-grade
 * navigation functionality including molecular composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Sidebar menu item interface
 */
export interface ISidebarMenuItem {
  /** Item unique identifier */
  id: string;
  
  /** Item label */
  label: string;
  
  /** Item icon */
  icon?: React.ReactNode;
  
  /** Item badge */
  badge?: number | string;
  
  /** Whether item is active */
  active?: boolean;
  
  /** Whether item is disabled */
  disabled?: boolean;
  
  /** Item click handler */
  onClick?: () => void;
  
  /** Submenu items */
  submenu?: ISidebarMenuItem[];
}

/**
 * Sidebar user profile interface
 */
export interface ISidebarUserProfile {
  /** User avatar */
  avatar?: string;
  
  /** User name */
  name: string;
  
  /** User email */
  email?: string;
  
  /** User status */
  status?: 'online' | 'offline' | 'away' | 'busy';
  
  /** Profile click handler */
  onClick?: () => void;
}

/**
 * Sidebar position type
 */
export type SidebarPosition = 'left' | 'right';

/**
 * User status type
 */
export type UserStatus = 'online' | 'offline' | 'away' | 'busy';

/**
 * Sidebar organism props interface
 */
export interface ISidebarProps extends BaseComponentProps {
  /** Sidebar menu items */
  menuItems: ISidebarMenuItem[];
  
  /** User profile information */
  userProfile?: ISidebarUserProfile;
  
  /** Sidebar position */
  position?: SidebarPosition;
  
  /** Sidebar width */
  width?: string;
  
  /** Collapsible sidebar */
  collapsible?: boolean;
  
  /** Initially collapsed */
  initialCollapsed?: boolean;
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show user profile */
  showUserProfile?: boolean;
  
  /** Action buttons */
  actionButtons?: React.ReactNode;
  
  /** Collapse change handler */
  onCollapseChange?: (collapsed: boolean) => void;
}

/**
 * Sidebar state interface
 */
export interface ISidebarState {
  /** Collapsed state */
  isCollapsed: boolean;
  
  /** Active menu item */
  activeMenuItem: string;
  
  /** Hovered menu item */
  hoveredMenuItem: string;
}
