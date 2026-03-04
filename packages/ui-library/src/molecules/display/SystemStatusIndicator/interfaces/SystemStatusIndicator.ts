/**
 * System Status Indicator Component Interfaces
 * 
 * Type definitions for the System Status Indicator component with various status types.
 */

import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * System Status type
 */
export type SystemStatusType = 'healthy' | 'degraded' | 'down' | 'unknown';

/**
 * System Status Item interface
 */
export interface ISystemStatusItem {
  id: string;
  label: string;
  status: SystemStatusType;
  lastChecked?: Date;
  details?: string;
}

/**
 * System Status Indicator Props
 */
export interface ISystemStatusIndicatorProps extends IBaseComponentProps {
  items: ISystemStatusItem[];
  variant?: 'dots' | 'cards' | 'list';
  /** Theme object (required) */
  theme: ThemeTokens;
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  showDetails?: boolean;
  showLastChecked?: boolean;
  compact?: boolean;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  testId?: string;
  onItemClick?: (item: ISystemStatusItem) => void;
  refreshInterval?: number;
  onRefresh?: () => void;
}

/**
 * System Status Indicator State
 */
export interface ISystemStatusIndicatorState extends IBaseComponentState {
  mounted: boolean;
  lastRefresh: Date | null;
  isRefreshing: boolean;
}
