/**
 * Calendar Component Interface
 * 
 * Enterprise-grade interface for calendar component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Calendar variant types
 */
export type CalendarVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Calendar mode types
 */
export type CalendarMode = 'month' | 'year' | 'decade';

/**
 * Calendar selection types
 */
export type CalendarSelection = 'single' | 'multiple' | 'range';

/**
 * Calendar date interface
 */
export interface ICalendarDate {
  /** Date value */
  date: Date;
  /** Is today */
  isToday?: boolean;
  /** Is selected */
  isSelected?: boolean;
  /** Is disabled */
  isDisabled?: boolean;
  /** Is in range */
  isInRange?: boolean;
  /** Is range start */
  isRangeStart?: boolean;
  /** Is range end */
  isRangeEnd?: boolean;
  /** Is weekend */
  isWeekend?: boolean;
  /** Is other month */
  isOtherMonth?: boolean;
  /** Custom content */
  content?: ReactNode;
  /** Custom className */
  className?: string;
}

/**
 * Calendar event interface
 */
export interface ICalendarEvent {
  /** Event id */
  id: string;
  /** Event title */
  title: ReactNode;
  /** Event date */
  date: Date;
  /** Event start time */
  startTime?: string;
  /** Event end time */
  endTime?: string;
  /** Event color */
  color?: string;
  /** Event is disabled */
  disabled?: boolean;
  /** Event onClick handler */
  onClick?: (event: ICalendarEvent) => void;
  /** Event className */
  className?: string;
  /** Event data */
  data?: Record<string, unknown>;
}

/**
 * Calendar component props interface
 */
export interface ICalendarProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Calendar variant for visual styling */
  variant?: CalendarVariant;
  /** Calendar size for responsive design */
  size?: ComponentSize;
  /** Calendar mode */
  mode?: CalendarMode;
  /** Calendar selection type */
  selection?: CalendarSelection;
  /** Calendar is bordered */
  bordered?: boolean;
  /** Calendar is disabled */
  disabled?: boolean;
  /** Calendar is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show week numbers */
  showWeekNumbers?: boolean;
  /** Show today button */
  showToday?: boolean;
  /** Show month/year navigation */
  showNavigation?: boolean;
  /** Show header */
  showHeader?: boolean;
  /** Show footer */
  showFooter?: boolean;
  /** Current date */
  currentDate?: Date;
  /** Selected date(s) */
  selectedDate?: Date | Date[] | [Date, Date];
  /** Default date */
  defaultDate?: Date;
  /** Default selected date(s) */
  defaultSelectedDate?: Date | Date[] | [Date, Date];
  /** Disabled dates */
  disabledDates?: Date[];
  /** Events */
  events?: ICalendarEvent[];
  /** Min date */
  minDate?: Date;
  /** Max date */
  maxDate?: Date;
  /** Calendar onDateChange handler */
  onDateChange?: (date: Date | Date[] | [Date, Date]) => void;
  /** Calendar onSelect handler */
  onSelect?: (date: Date) => void;
  /** Calendar onDeselect handler */
  onDeselect?: (date: Date) => void;
  /** Calendar onPanelChange handler */
  onPanelChange?: (date: Date, mode: CalendarMode) => void;
  /** Calendar onEventClick handler */
  onEventClick?: (event: ICalendarEvent) => void;
  /** Date render */
  dateRender?: (date: ICalendarDate) => ReactNode;
  /** Header render */
  headerRender?: (date: Date, mode: CalendarMode) => ReactNode;
  /** Footer render */
  footerRender?: (date: Date) => ReactNode;
  /** Event render */
  eventRender?: (event: ICalendarEvent) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom calendar ID */
  id?: string;
  /** Calendar aria label for accessibility */
  ariaLabel?: string;
  /** Calendar aria described by */
  ariaDescribedBy?: string;
  /** Calendar aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Calendar style configuration interface
 */
export interface ICalendarStyleConfig {
  /** Calendar variant */
  variant?: CalendarVariant;
  /** Calendar size */
  size?: ComponentSize;
  /** Calendar mode */
  mode?: CalendarMode;
  /** Calendar selection */
  selection?: CalendarSelection;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show week numbers modifier */
  showWeekNumbers?: boolean;
  /** Show today modifier */
  showToday?: boolean;
  /** Show navigation modifier */
  showNavigation?: boolean;
  /** Show header modifier */
  showHeader?: boolean;
  /** Show footer modifier */
  showFooter?: boolean;
}

/**
 * Calendar component state interface
 */
export interface ICalendarState {
  /** Whether calendar is mounted */
  isMounted: boolean;
  /** Current viewing date */
  currentDate: Date;
  /** Selected date(s) */
  selectedDate: Date | Date[] | [Date, Date] | null;
  /** Current mode */
  mode: CalendarMode;
  /** Is loading */
  loading: boolean;
}

export default ICalendarProps;
