import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Interface for DateRangeDisplay component props
 */
export interface IDateRangeDisplayProps {
  /** The start date of the range */
  startDate?: Date | null;
  /** The end date of the range */
  endDate?: Date | null;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for the display */
  onClick?: () => void;
  /** Whether the display is clickable */
  clickable?: boolean;
  /** Custom start date formatter */
  startDateFormatter?: (date: Date) => string;
  /** Custom end date formatter */
  endDateFormatter?: (date: Date) => string;
  /** Custom range formatter for the entire range */
  rangeFormatter?: (startDate: Date, endDate: Date) => string;
  /** Display variant */
  variant?: 'default' | 'compact' | 'detailed' | 'badge';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Separator between dates */
  separator?: string;
  /** Whether to show icons */
  showIcons?: boolean;
  /** Custom start icon */
  startIcon?: ReactNode;
  /** Custom end icon */
  endIcon?: ReactNode;
  /** Custom range icon */
  rangeIcon?: ReactNode;
  /** Whether to show duration */
  showDuration?: boolean;
  /** Custom duration formatter */
  durationFormatter?: (days: number) => string;
  /** Whether to show relative time */
  showRelativeTime?: boolean;
  /** Custom relative time formatter */
  relativeTimeFormatter?: (startDate: Date, endDate: Date) => string;
  /** Whether to show clear button */
  showClearButton?: boolean;
  /** Click handler for clear button */
  onClear?: () => void;
  /** Clear button label */
  clearLabel?: string;
  /** Empty state text when no dates are selected */
  emptyStateText?: string;
  /** Whether to highlight active range */
  highlightActive?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DateRangeDisplay component state
 */
export interface IDateRangeDisplayState {
  isHovered: boolean;
  isFocused: boolean;
  showClearConfirm: boolean;
}

/**
 * Date range display variant
 */
export type DateRangeDisplayVariant = 'default' | 'compact' | 'detailed' | 'badge';

/**
 * Date range display size
 */
export type DateRangeDisplaySize = 'sm' | 'md' | 'lg';

/**
 * Date range display event types
 */
export type DateRangeDisplayEventType = 'click' | 'clear' | 'hover' | 'focus' | 'blur';

/**
 * Date range display event data
 */
export interface IDateRangeDisplayEvent {
  type: DateRangeDisplayEventType;
  startDate?: Date | null;
  endDate?: Date | null;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Date range display formatting configuration
 */
export interface IDateRangeDisplayFormatConfig {
  /** Date format pattern */
  dateFormat?: 'short' | 'medium' | 'long' | 'custom';
  /** Custom format function */
  customFormatter?: (date: Date) => string;
  /** Separator between dates */
  separator?: string;
  /** Whether to use relative dates */
  useRelativeDates?: boolean;
}

/**
 * Date range display accessibility configuration
 */
export interface IDateRangeDisplayAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (props: IDateRangeDisplayProps) => string;
  /** Whether to announce duration changes */
  announceDurationChanges?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    rangeSelected?: string;
    rangeCleared?: string;
    durationChanged?: string;
    emptyState?: string;
  };
}

/**
 * Date range display styling configuration
 */
export interface IDateRangeDisplayStylingConfig {
  /** Custom display size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Custom border radius */
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  /** Custom border width */
  borderWidth?: 'none' | 'thin' | 'medium' | 'thick';
  /** Custom colors for different states */
  colors?: {
    background?: string;
    text?: string;
    border?: string;
    hover?: string;
    focus?: string;
    active?: string;
    disabled?: string;
    icon?: string;
  };
}

/**
 * Date range display icon configuration
 */
export interface IDateRangeDisplayIconConfig {
  /** Whether to show icons */
  showIcons?: boolean;
  /** Custom start icon */
  startIcon?: ReactNode;
  /** Custom end icon */
  endIcon?: ReactNode;
  /** Custom range icon */
  rangeIcon?: ReactNode;
  /** Icon size */
  iconSize?: 'sm' | 'md' | 'lg';
  /** Icon color */
  iconColor?: string;
}

/**
 * Date range display duration configuration
 */
export interface IDateRangeDisplayDurationConfig {
  /** Whether to show duration */
  showDuration?: boolean;
  /** Custom duration formatter */
  formatter?: (days: number) => string;
  /** Duration display format */
  format?: 'days' | 'weeks' | 'months' | 'years' | 'smart';
}

/**
 * Date range display relative time configuration
 */
export interface IDateRangeDisplayRelativeTimeConfig {
  /** Whether to show relative time */
  showRelativeTime?: boolean;
  /** Custom relative time formatter */
  formatter?: (startDate: Date, endDate: Date) => string;
  /** Relative time update interval in milliseconds */
  updateInterval?: number;
}

/**
 * Date range display validation result
 */
export interface IDateRangeDisplayValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Date range display factory configuration
 */
export interface IDateRangeDisplayFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default format configuration */
  defaultFormat?: IDateRangeDisplayFormatConfig;
  /** Default accessibility configuration */
  defaultAccessibility?: IDateRangeDisplayAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: IDateRangeDisplayStylingConfig;
  /** Default icon configuration */
  defaultIcons?: IDateRangeDisplayIconConfig;
  /** Default duration configuration */
  defaultDuration?: IDateRangeDisplayDurationConfig;
  /** Default relative time configuration */
  defaultRelativeTime?: IDateRangeDisplayRelativeTimeConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
