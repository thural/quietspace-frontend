/**
 * Unified CalendarHeader Component Interfaces
 * 
 * Consolidated type definitions combining features from both
 * CalendarHeader implementations.
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { BaseComponentProps } from '../../../utils/types';

/**
 * Unified Calendar Header Props
 * 
 * Combines all features from both CalendarHeader implementations
 */
export interface ICalendarHeaderUnifiedProps extends Omit<BaseComponentProps, 'ref' | 'onClick' | 'theme'> {
  // Current date display (preferred)
  currentMonth?: Date;

  // Legacy month/year support
  month?: number;
  year?: number;

  // Display options
  monthNames?: string[];
  size?: ComponentSize;
  showDropdowns?: boolean;
  showNavigation?: boolean;
  showSelectors?: boolean;

  // Navigation handlers (new API)
  onPreviousMonth?: () => void;
  onNextMonth?: () => void;
  onMonthSelect?: () => void;
  onYearSelect?: () => void;

  // Legacy handlers (for backward compatibility)
  onPrevMonth?: () => void;
  onNext?: () => void;
  onMonthYearSelect?: (month: number, year: number) => void;

  // Navigation state
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  navigationDisabled?: boolean;

  // Date constraints
  minDate?: Date;
  maxDate?: Date;
  yearRange?: number;

  // Customization
  monthFormatter?: (date: Date) => string;
  yearFormatter?: (date: Date) => string;
  previousLabel?: string;
  nextLabel?: string;
  customIcons?: {
    previous?: ReactNode;
    next?: ReactNode;
  };

  // Accessibility
  ariaLabel?: string;
  testId?: string;

  // Theme
  theme?: ThemeTokens;
}

/**
 * Calendar header style configuration
 */
export interface CalendarHeaderStyles {
  container: string;
  navigation: string;
  navButton: string;
  navButtonDisabled: string;
  title: string;
  titleText: string;
  selectors: string;
  select: string;
}

/**
 * Calendar header size configuration
 */
export interface CalendarHeaderSizeConfig {
  padding: string;
  fontSize: string;
  buttonSize: string;
  iconSize: string;
}
