/**
 * Tabs Organism Interfaces
 *
 * Type definitions for the Tabs organism component
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { BaseComponentProps } from '../../../utils/types';

/**
 * Tab color options
 */
export type TabColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Tab variant type
 */
export type TabVariant = 'default' | 'outlined' | 'filled' | 'pills';

/**
 * Tab justification type
 */
export type TabJustify = 'center' | 'start' | 'end';

/**
 * Tab orientation type
 */
export type TabOrientation = 'horizontal' | 'vertical';

/**
 * Individual tab item interface
 */
export interface ITabItem {
  /** Tab unique identifier */
  value: string;
  /** Tab label content */
  label?: ReactNode;
  /** Left section content (icon, etc.) */
  leftSection?: ReactNode;
  /** Right section content (badge, etc.) */
  rightSection?: ReactNode;
  /** Whether the tab is disabled */
  disabled?: boolean;
}

/**
 * Tab component props interface (for children)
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
  /** Whether this tab is active */
  active?: boolean;
  /** Click handler */
  onClick?: (value: string) => void;
}

/**
 * Tab panel component props interface (for children)
 */
export interface ITabPanelProps {
  /** Value that corresponds to an active tab */
  value: string;
  /** Panel content to display when tab is active */
  children: ReactNode;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Whether this panel is active */
  active?: boolean;
}

/**
 * Tabs component props interface
 */
export interface ITabsProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Current active tab value (controlled mode) */
  value?: string;

  /** Default active tab value (uncontrolled mode) */
  defaultValue?: string;

  /** Theme color for active tabs and indicators */
  color?: TabColor;

  /** Tab variant */
  variant?: TabVariant;

  /** Tab size */
  size?: ComponentSize;

  /** Horizontal alignment of tabs */
  justify?: TabJustify;

  /** Whether tabs should grow to fill available space */
  grow?: boolean;

  /** Whether tabs are vertical */
  vertical?: boolean;

  /** Whether to show tab indicators */
  showIndicator?: boolean;

  /** Whether tabs are animated */
  animated?: boolean;

  /** Tab items and panels */
  children: ReactNode;

  /** Whether component is disabled */
  disabled?: boolean;

  /** Whether component is loading */
  loading?: boolean;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Change handler */
  onValueChange?: (value: string) => void;

  /** Focus handlers */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Tabs component state interface
 */
export interface ITabsState {
  /** Internal active tab value */
  internalValue?: string;

  /** Whether component is mounted */
  mounted?: boolean;

  /** Whether component has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;
}
