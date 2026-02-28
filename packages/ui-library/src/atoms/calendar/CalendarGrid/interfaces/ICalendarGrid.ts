import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICalendarDayProps } from '../../CalendarDay/interfaces/ICalendarDay';

/**
 * Interface for CalendarGrid component props
 */
export interface ICalendarGridProps {
  /** The current month being displayed */
  currentMonth: Date;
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
  /** Whether to show week numbers */
  showWeekNumbers?: boolean;
  /** Whether to show days from other months */
  showOtherMonthDays?: boolean;
  /** First day of the week (0 = Sunday, 1 = Monday, etc.) */
  firstDayOfWeek?: number;
  /** Custom day formatter */
  dayFormatter?: (date: Date) => string;
  /** Custom week number formatter */
  weekNumberFormatter?: (weekNumber: number) => string;
  /** Custom accessibility labels */
  accessibilityLabels?: {
    previousMonth?: string;
    nextMonth?: string;
    today?: string;
    selected?: string;
    disabled?: string;
    weekNumber?: string;
  };
  /** Test ID for testing */
  testId?: string;
  /** Custom day component */
  customDayComponent?: React.ComponentType<ICalendarDayProps>;
}

/**
 * Interface for CalendarGrid component state
 */
export interface ICalendarGridState {
  focusedDate: Date | null;
  hoveredDate: Date | null;
}

/**
 * Calendar grid week data structure
 */
export interface ICalendarWeek {
  weekNumber: number;
  days: Date[];
}

/**
 * Calendar grid day state
 */
export type CalendarDayState = 'default' | 'selected' | 'today' | 'disabled' | 'in-range' | 'range-start' | 'range-end' | 'other-month' | 'highlighted';

/**
 * Calendar grid event types
 */
export type CalendarGridEventType = 'day-select' | 'day-hover' | 'day-focus' | 'day-blur' | 'week-change' | 'month-change';

/**
 * Calendar grid event data
 */
export interface ICalendarGridEvent {
  type: CalendarGridEventType;
  date?: Date;
  weekNumber?: number;
  timestamp: number;
  source: 'mouse' | 'keyboard' | 'touch';
}

/**
 * Calendar grid navigation configuration
 */
export interface ICalendarGridNavigationConfig {
  /** Whether to enable keyboard navigation */
  enableKeyboardNavigation?: boolean;
  /** Custom keyboard shortcuts */
  keyboardShortcuts?: {
    previousDay?: string[];
    nextDay?: string[];
    previousWeek?: string[];
    nextWeek?: string[];
    previousMonth?: string[];
    nextMonth?: string[];
    today?: string[];
  };
  /** Navigation wrap behavior */
  wrapNavigation?: boolean;
}

/**
 * Calendar grid accessibility configuration
 */
export interface ICalendarGridAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (date: Date, state: CalendarDayState) => string;
  /** Whether to announce date changes */
  announceDateChanges?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    dateSelected?: string;
    dateHovered?: string;
    rangeSelected?: string;
    monthChanged?: string;
    weekChanged?: string;
  };
}

/**
 * Calendar grid styling configuration
 */
export interface ICalendarGridStylingConfig {
  /** Custom grid layout */
  gridLayout?: {
    columns?: number;
    gap?: string;
    padding?: string;
  };
  /** Custom day cell styling */
  dayCellStyling?: {
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
    borderWidth?: 'none' | 'thin' | 'medium' | 'thick';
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
 * Calendar grid validation result
 */
export interface ICalendarGridValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Calendar grid factory configuration
 */
export interface ICalendarGridFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default accessibility configuration */
  defaultAccessibility?: ICalendarGridAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: ICalendarGridStylingConfig;
  /** Default navigation configuration */
  defaultNavigation?: ICalendarGridNavigationConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
