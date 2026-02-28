import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Interface for CalendarHeader component props
 */
export interface ICalendarHeaderProps {
  /** The current month being displayed */
  currentMonth: Date;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for previous month */
  onPreviousMonth?: () => void;
  /** Click handler for next month */
  onNextMonth?: () => void;
  /** Click handler for month selection */
  onMonthSelect?: () => void;
  /** Click handler for year selection */
  onYearSelect?: () => void;
  /** Whether to show navigation buttons */
  showNavigation?: boolean;
  /** Whether to show month/year selector */
  showSelectors?: boolean;
  /** Custom month formatter */
  monthFormatter?: (date: Date) => string;
  /** Custom year formatter */
  yearFormatter?: (date: Date) => string;
  /** Previous button label */
  previousLabel?: string;
  /** Next button label */
  nextLabel?: string;
  /** Whether navigation is disabled */
  navigationDisabled?: boolean;
  /** Minimum date that can be navigated to */
  minDate?: Date;
  /** Maximum date that can be navigated to */
  maxDate?: Date;
  /** Accessibility label for the header */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom navigation icons */
  customIcons?: {
    previous?: ReactNode;
    next?: ReactNode;
  };
}

/**
 * Interface for CalendarHeader component state
 */
export interface ICalendarHeaderState {
  isHovered: {
    previous: boolean;
    next: boolean;
    month: boolean;
    year: boolean;
  };
  isFocused: {
    previous: boolean;
    next: boolean;
    month: boolean;
    year: boolean;
  };
}

/**
 * Calendar header navigation direction
 */
export type CalendarHeaderDirection = 'previous' | 'next';

/**
 * Calendar header element types
 */
export type CalendarHeaderElement = 'previous' | 'next' | 'month' | 'year';

/**
 * Calendar header event types
 */
export type CalendarHeaderEventType = 'navigate' | 'select-month' | 'select-year' | 'hover' | 'focus' | 'blur';

/**
 * Calendar header event data
 */
export interface ICalendarHeaderEvent {
  type: CalendarHeaderEventType;
  element?: CalendarHeaderElement;
  direction?: CalendarHeaderDirection;
  date?: Date;
  timestamp: number;
  source: 'mouse' | 'keyboard' | 'touch';
}

/**
 * Calendar header accessibility configuration
 */
export interface ICalendarHeaderAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (date: Date) => string;
  /** Whether to announce navigation changes */
  announceNavigationChanges?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    monthChanged?: string;
    yearChanged?: string;
    navigationDisabled?: string;
  };
}

/**
 * Calendar header styling configuration
 */
export interface ICalendarHeaderStylingConfig {
  /** Custom size for navigation buttons */
  buttonSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Custom border radius */
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  /** Custom font weight for title */
  titleFontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Custom colors for different elements */
  colors?: {
    background?: string;
    text?: string;
    border?: string;
    navigation?: string;
    hover?: string;
    focus?: string;
    disabled?: string;
  };
}

/**
 * Calendar header navigation configuration
 */
export interface ICalendarHeaderNavigationConfig {
  /** Whether to enable keyboard navigation */
  enableKeyboardNavigation?: boolean;
  /** Custom keyboard shortcuts */
  keyboardShortcuts?: {
    previousMonth?: string[];
    nextMonth?: string[];
    selectMonth?: string[];
    selectYear?: string[];
  };
  /** Navigation step size */
  navigationStep?: 1 | 2 | 3 | 6 | 12;
}

/**
 * Calendar header validation result
 */
export interface ICalendarHeaderValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Calendar header factory configuration
 */
export interface ICalendarHeaderFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default accessibility configuration */
  defaultAccessibility?: ICalendarHeaderAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: ICalendarHeaderStylingConfig;
  /** Default navigation configuration */
  defaultNavigation?: ICalendarHeaderNavigationConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
