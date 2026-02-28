import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICalendarDayProps } from '../../CalendarDay/interfaces/ICalendarDay';

/**
 * Interface for CalendarWeek component props
 */
export interface ICalendarWeekProps {
  /** Array of dates for the week */
  dates: Date[];
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for day selection */
  onDaySelect?: (date: Date) => void;
  /** Hover handler for day hover */
  onDayHover?: (date: Date) => void;
  /** Keyboard navigation handler */
  onDayKeyDown?: (event: React.KeyboardEvent, date: Date) => void;
  /** Array of selected dates */
  selectedDates?: Date[];
  /** Start date for range selection */
  rangeStart?: Date;
  /** End date for range selection */
  rangeEnd?: Date;
  /** Minimum date that can be selected */
  minDate?: Date;
  /** Maximum date that can be selected */
  maxDate?: Date;
  /** Array of disabled dates */
  disabledDates?: Date[];
  /** Array of highlighted dates */
  highlightedDates?: Date[];
  /** Whether to show week number */
  showWeekNumber?: boolean;
  /** Week number for this week */
  weekNumber?: number;
  /** Custom week number formatter */
  weekNumberFormatter?: (weekNumber: number) => string;
  /** Whether to show days from other months */
  showOtherMonthDays?: boolean;
  /** Current month for determining other month days */
  currentMonth?: Date;
  /** Custom accessibility labels */
  accessibilityLabels?: {
    weekNumber?: string;
    selected?: string;
    disabled?: string;
    today?: string;
  };
  /** Test ID for testing */
  testId?: string;
  /** Custom day component */
  customDayComponent?: React.ComponentType<ICalendarDayProps>;
}

/**
 * Interface for CalendarWeek component state
 */
export interface ICalendarWeekState {
  focusedDate: Date | null;
  hoveredDate: Date | null;
}

/**
 * Calendar week day state
 */
export type CalendarWeekDayState = 'default' | 'selected' | 'today' | 'disabled' | 'in-range' | 'range-start' | 'range-end' | 'other-month' | 'highlighted';

/**
 * Calendar week event types
 */
export type CalendarWeekEventType = 'day-select' | 'day-hover' | 'day-focus' | 'day-blur' | 'week-change';

/**
 * Calendar week event data
 */
export interface ICalendarWeekEvent {
  type: CalendarWeekEventType;
  date?: Date;
  weekNumber?: number;
  timestamp: number;
  source: 'mouse' | 'keyboard' | 'touch';
}

/**
 * Calendar week accessibility configuration
 */
export interface ICalendarWeekAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (date: Date, state: CalendarWeekDayState) => string;
  /** Whether to announce week changes */
  announceWeekChanges?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    weekNumber?: string;
    daySelected?: string;
    dayHovered?: string;
    weekChanged?: string;
  };
}

/**
 * Calendar week styling configuration
 */
export interface ICalendarWeekStylingConfig {
  /** Custom week layout */
  weekLayout?: {
    gap?: string;
    padding?: string;
    minHeight?: string;
  };
  /** Custom week number styling */
  weekNumberStyling?: {
    fontSize?: string;
    fontWeight?: string;
    color?: string;
    opacity?: number;
  };
  /** Custom colors for different states */
  colors?: {
    background?: string;
    text?: string;
    border?: string;
    selected?: string;
    today?: string;
    disabled?: string;
    inRange?: string;
    highlighted?: string;
  };
}

/**
 * Calendar week validation result
 */
export interface ICalendarWeekValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Calendar week factory configuration
 */
export interface ICalendarWeekFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default accessibility configuration */
  defaultAccessibility?: ICalendarWeekAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: ICalendarWeekStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
