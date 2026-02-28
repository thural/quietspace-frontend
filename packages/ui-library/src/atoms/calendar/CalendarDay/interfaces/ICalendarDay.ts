import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Interface for CalendarDay component props
 */
export interface ICalendarDayProps {
  /** The date to display */
  date: Date;
  /** Whether the day is currently selected */
  isSelected?: boolean;
  /** Whether the day is today */
  isToday?: boolean;
  /** Whether the day is disabled */
  isDisabled?: boolean;
  /** Whether the day is in the selected range */
  isInRange?: boolean;
  /** Whether the day is the start of the range */
  isRangeStart?: boolean;
  /** Whether the day is the end of the range */
  isRangeEnd?: boolean;
  /** Whether the day is in a different month */
  isOtherMonth?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for day selection */
  onSelect?: (date: Date) => void;
  /** Hover handler */
  onHover?: (date: Date) => void;
  /** Keyboard navigation handler */
  onKeyDown?: (event: React.KeyboardEvent, date: Date) => void;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for CalendarDay component state
 */
export interface ICalendarDayState {
  isHovered: boolean;
  isFocused: boolean;
}

/**
 * Calendar day state types
 */
export type CalendarDayState = 'default' | 'selected' | 'today' | 'disabled' | 'in-range' | 'range-start' | 'range-end' | 'other-month';

/**
 * Calendar day event types
 */
export type CalendarDayEventType = 'select' | 'hover' | 'focus' | 'blur' | 'keydown';

/**
 * Calendar day event data
 */
export interface ICalendarDayEvent {
  type: CalendarDayEventType;
  date: Date;
  timestamp: number;
  source: 'mouse' | 'keyboard' | 'touch';
}

/**
 * Calendar day accessibility configuration
 */
export interface ICalendarDayAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (date: Date, state: Partial<ICalendarDayProps>) => string;
  /** Whether to announce date changes */
  announceDateChanges?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    dateSelected?: string;
    dateHovered?: string;
    rangeSelected?: string;
  };
}

/**
 * Calendar day styling configuration
 */
export interface ICalendarDayStylingConfig {
  /** Custom size for the day button */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Custom border radius */
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  /** Custom font weight */
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Custom colors for different states */
  colors?: {
    default?: string;
    selected?: string;
    today?: string;
    disabled?: string;
    inRange?: string;
    otherMonth?: string;
  };
}

/**
 * Calendar day validation result
 */
export interface ICalendarDayValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Calendar day factory configuration
 */
export interface ICalendarDayFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default accessibility configuration */
  defaultAccessibility?: ICalendarDayAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: ICalendarDayStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
