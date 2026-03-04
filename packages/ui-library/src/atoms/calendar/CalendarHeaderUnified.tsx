/**
 * Unified CalendarHeader Component
 * 
 * Consolidates features from both CalendarHeader implementations
 * to provide enterprise-grade calendar navigation functionality.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, BaseComponentProps } from '../../utils/types';
import { ICalendarHeaderUnifiedProps } from './interfaces/CalendarHeaderUnified';
import { createCalendarHeaderStyles } from './styles/CalendarHeaderUnified.styles';

/**
 * Unified CalendarHeader Component
 * 
 * An enterprise calendar header with comprehensive navigation features.
 * Combines functionality from both CalendarHeader implementations.
 * 
 * Features:
 * - Month/year navigation with prev/next buttons
 * - Dropdown selectors for month/year
 * - Custom formatters and labels
 * - Accessibility support
 * - Theme integration
 * - Keyboard navigation
 * - Min/max date constraints
 * - Custom navigation icons
 */
export class CalendarHeaderUnified extends PureComponent<ICalendarHeaderUnifiedProps> {
  static displayName = 'CalendarHeaderUnified';

  static defaultProps: Partial<ICalendarHeaderUnifiedProps> = {
    monthNames: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    size: 'md',
    showDropdowns: true,
    showNavigation: true,
    showSelectors: true,
    navigationDisabled: false,
    previousLabel: 'Previous',
    nextLabel: 'Next'
  };

  /**
   * Handle previous month navigation
   */
  private handlePreviousMonth = (): void => {
    const { onPreviousMonth, onPrevMonth, currentMonth, navigationDisabled } = this.props;

    if (!navigationDisabled) {
      if (onPreviousMonth) {
        onPreviousMonth();
      } else if (onPrevMonth && currentMonth) {
        // Legacy support
        const prevMonth = new Date(currentMonth);
        prevMonth.setMonth(prevMonth.getMonth() - 1);
        onPrevMonth();
      }
    }
  };

  /**
   * Handle next month navigation
   */
  private handleNextMonth = (): void => {
    const { onNextMonth, onNext, currentMonth, navigationDisabled } = this.props;

    if (!navigationDisabled) {
      if (onNextMonth) {
        onNextMonth();
      } else if (onNext && currentMonth) {
        // Legacy support
        const nextMonth = new Date(currentMonth);
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        onNext();
      }
    }
  };

  /**
   * Handle month selection from dropdown
   */
  private handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const { onMonthSelect, onMonthYearSelect, currentMonth, year } = this.props;
    const newMonth = parseInt(event.target.value, 10);

    if (onMonthSelect) {
      onMonthSelect();
    } else if (onMonthYearSelect && year !== undefined) {
      onMonthYearSelect(newMonth, year);
    }
  };

  /**
   * Handle year selection from dropdown
   */
  private handleYearChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const { onYearSelect, onMonthYearSelect, currentMonth, month } = this.props;
    const newYear = parseInt(event.target.value, 10);

    if (onYearSelect) {
      onYearSelect();
    } else if (onMonthYearSelect && month !== undefined) {
      onMonthYearSelect(month, newYear);
    }
  };

  /**
   * Format month display
   */
  private formatMonth = (date: Date): string => {
    const { monthFormatter, monthNames } = this.props;

    if (monthFormatter) {
      return monthFormatter(date);
    }

    return monthNames ? monthNames[date.getMonth()] : date.toLocaleString('default', { month: 'long' });
  };

  /**
   * Format year display
   */
  private formatYear = (date: Date): string => {
    const { yearFormatter } = this.props;

    if (yearFormatter) {
      return yearFormatter(date);
    }

    return date.getFullYear().toString();
  };

  /**
   * Check if previous navigation should be disabled
   */
  private isPreviousDisabled = (): boolean => {
    const { prevDisabled, navigationDisabled, minDate, currentMonth } = this.props;

    if (prevDisabled || navigationDisabled) {
      return true;
    }

    if (minDate && currentMonth) {
      const prevMonth = new Date(currentMonth);
      prevMonth.setMonth(prevMonth.getMonth() - 1);
      return prevMonth < minDate;
    }

    return false;
  };

  /**
   * Check if next navigation should be disabled
   */
  private isNextDisabled = (): boolean => {
    const { nextDisabled, navigationDisabled, maxDate, currentMonth } = this.props;

    if (nextDisabled || navigationDisabled) {
      return true;
    }

    if (maxDate && currentMonth) {
      const nextMonth = new Date(currentMonth);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      return nextMonth > maxDate;
    }

    return false;
  };

  /**
   * Generate year options for dropdown
   */
  private generateYearOptions = (): number[] => {
    const { currentMonth, yearRange = 10 } = this.props;
    const currentYear = currentMonth ? currentMonth.getFullYear() : new Date().getFullYear();
    const startYear = currentYear - yearRange;
    const endYear = currentYear + yearRange;

    const years: number[] = [];
    for (let year = startYear; year <= endYear; year++) {
      years.push(year);
    }

    return years;
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      currentMonth,
      month,
      year,
      monthNames,
      size,
      showDropdowns,
      showNavigation,
      showSelectors,
      previousLabel,
      nextLabel,
      customIcons,
      theme,
      className,
      testId,
      ariaLabel,
      navigationDisabled,
      prevDisabled,
      nextDisabled
    } = this.props;

    // Use currentMonth if available, otherwise fall back to month/year
    const displayDate = currentMonth || (month && year ? new Date(year, month) : new Date());
    const displayMonth = displayDate.getMonth();
    const displayYear = displayDate.getFullYear();

    const headerStyles = createCalendarHeaderStyles(theme, size);

    return (
      <div
        className={cx(headerStyles.container, className)}
        data-testid={testId || 'calendar-header-unified'}
        role="toolbar"
        aria-label={ariaLabel || 'Calendar navigation'}
      >
        {/* Navigation Section */}
        {showNavigation && (
          <div className={headerStyles.navigation}>
            <button
              type="button"
              className={cx(
                headerStyles.navButton,
                (this.isPreviousDisabled() || prevDisabled) && headerStyles.navButtonDisabled
              )}
              onClick={this.handlePreviousMonth}
              disabled={this.isPreviousDisabled() || prevDisabled || navigationDisabled}
              aria-label={previousLabel}
            >
              {customIcons?.previous || '‹'}
            </button>

            <div className={headerStyles.title}>
              {showDropdowns && showSelectors ? (
                <div className={headerStyles.selectors}>
                  <select
                    className={headerStyles.select}
                    value={displayMonth}
                    onChange={this.handleMonthChange}
                    disabled={navigationDisabled}
                    aria-label="Select month"
                  >
                    {monthNames?.map((name: string, index: number) => (
                      <option key={index} value={index}>
                        {name}
                      </option>
                    ))}
                  </select>

                  <select
                    className={headerStyles.select}
                    value={displayYear}
                    onChange={this.handleYearChange}
                    disabled={navigationDisabled}
                    aria-label="Select year"
                  >
                    {this.generateYearOptions().map(year => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <span className={headerStyles.titleText}>
                  {this.formatMonth(displayDate)} {this.formatYear(displayDate)}
                </span>
              )}
            </div>

            <button
              type="button"
              className={cx(
                headerStyles.navButton,
                (this.isNextDisabled() || nextDisabled) && headerStyles.navButtonDisabled
              )}
              onClick={this.handleNextMonth}
              disabled={this.isNextDisabled() || nextDisabled || navigationDisabled}
              aria-label={nextLabel}
            >
              {customIcons?.next || '›'}
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default CalendarHeaderUnified;
