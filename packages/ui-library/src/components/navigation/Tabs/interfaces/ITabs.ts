/**
 * Tabs Component Interface
 * 
 * Defines contract for Tabs component with enterprise-grade
 * navigation functionality including variants, animations, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Individual tab item props interface
 */
export interface ITabProps {
  /** Unique identifier for the tab */
  value: string;
  /** Tab label content */
  label?: ReactNode;
  /** Left section content (icon, etc.) */
  leftSection?: ReactNode;
  /** Right section content (badge, etc.) */
  rightSection?: ReactNode;
  /** Whether the tab is disabled */
  disabled?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * Tabs list container props interface
 */
export interface ITabsListProps {
  /** Tab items to render */
  children: ReactNode;
  /** Horizontal alignment of tabs */
  justify?: 'center' | 'start' | 'end';
  /** Whether tabs should grow to fill available space */
  grow?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * Tab panel content props interface
 */
export interface ITabPanelProps {
  /** Value that corresponds to an active tab */
  value: string;
  /** Panel content to display when tab is active */
  children: ReactNode;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * Main tabs component props interface
 */
export interface ITabsProps extends IBaseComponentProps {
  /** Default active tab value (uncontrolled mode) */
  defaultValue?: string;
  /** Current active tab value (controlled mode) */
  value?: string;
  /** Callback when tab value changes */
  onValueChange?: (value: string) => void;
  /** Theme color for active tabs and indicators */
  color?: string;
  /** Horizontal alignment of tabs */
  justify?: 'center' | 'start' | 'end';
  /** Whether tabs should grow to fill available space */
  grow?: boolean;
  /** Tab items and panels */
  children: ReactNode;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * Tabs component internal state interface
 */
export interface ITabsState extends IBaseComponentState {
  /** Internal active tab value for uncontrolled mode */
  internalValue: string;
}
