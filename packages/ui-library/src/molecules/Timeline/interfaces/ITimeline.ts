/**
 * Timeline Component Interface
 * 
 * Enterprise-grade interface for timeline component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Timeline variant types
 */
export type TimelineVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Timeline orientation types
 */
export type TimelineOrientation = 'horizontal' | 'vertical';

/**
 * Timeline alignment types
 */
export type TimelineAlignment = 'left' | 'center' | 'right';

/**
 * Timeline item status types
 */
export type TimelineItemStatus = 'pending' | 'active' | 'completed' | 'error';

/**
 * Timeline item interface
 */
export interface ITimelineItem {
  /** Item key */
  key: string;
  /** Item title */
  title: ReactNode;
  /** Item description */
  description?: ReactNode;
  /** Item timestamp */
  timestamp?: ReactNode;
  /** Item icon */
  icon?: ReactNode;
  /** Item status */
  status?: TimelineItemStatus;
  /** Item is highlighted */
  highlighted?: boolean;
  /** Item content */
  content?: ReactNode;
  /** Item onClick handler */
  onClick?: () => void;
  /** Item custom className */
  className?: string;
}

/**
 * Timeline component props interface
 */
export interface ITimelineProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Timeline items */
  items: ITimelineItem[];
  /** Timeline variant for visual styling */
  variant?: TimelineVariant;
  /** Timeline size for responsive design */
  size?: ComponentSize;
  /** Timeline orientation */
  orientation?: TimelineOrientation;
  /** Timeline alignment (vertical only) */
  alignment?: TimelineAlignment;
  /** Show timestamps */
  showTimestamps?: boolean;
  /** Show icons */
  showIcons?: boolean;
  /** Show descriptions */
  showDescriptions?: boolean;
  /** Show connecting line */
  showLine?: boolean;
  /** Alternate item positions (horizontal only) */
  alternate?: boolean;
  /** Timeline is disabled */
  disabled?: boolean;
  /** Timeline is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Empty message */
  emptyMessage?: ReactNode;
  /** Item click handler */
  onItemClick?: (item: ITimelineItem, index: number) => void;
  /** Item render */
  itemRender?: (item: ITimelineItem, index: number) => ReactNode;
  /** Timestamp render */
  timestampRender?: (timestamp: ReactNode, item: ITimelineItem, index: number) => ReactNode;
  /** Icon render */
  iconRender?: (icon: ReactNode, item: ITimelineItem, index: number) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom timeline ID */
  id?: string;
  /** Timeline aria label for accessibility */
  ariaLabel?: string;
  /** Timeline aria described by */
  ariaDescribedBy?: string;
  /** Timeline aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Timeline style configuration interface
 */
export interface ITimelineStyleConfig {
  /** Timeline variant */
  variant?: TimelineVariant;
  /** Timeline size */
  size?: ComponentSize;
  /** Timeline orientation */
  orientation?: TimelineOrientation;
  /** Timeline alignment */
  alignment?: TimelineAlignment;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show timestamps modifier */
  showTimestamps?: boolean;
  /** Show icons modifier */
  showIcons?: boolean;
  /** Show descriptions modifier */
  showDescriptions?: boolean;
  /** Show line modifier */
  showLine?: boolean;
  /** Alternate modifier */
  alternate?: boolean;
}

/**
 * Timeline component state interface
 */
export interface ITimelineState {
  /** Whether timeline is mounted */
  isMounted: boolean;
  /** Currently active item index */
  activeIndex: number;
}

export default ITimelineProps;
