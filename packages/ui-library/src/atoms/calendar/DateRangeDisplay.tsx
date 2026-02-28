/**
 * DateRangeDisplay Atom - Read-only date range display
 *
 * Displays a selected date range in a read-only format with
 * optional formatting options and visual styling.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Date range display format types
 */
export type DateRangeFormat = 'short' | 'medium' | 'long' | 'full';

/**
 * Date range display variant types
 */
export type DateRangeVariant = 'default' | 'compact' | 'detailed';

/**
 * Date range display props interface
 */
export interface IDateRangeDisplayProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Start date */
  startDate?: Date;

  /** End date */
  endDate?: Date;

  /** Display format */
  format?: DateRangeFormat;

  /** Display variant */
  variant?: DateRangeVariant;

  /** Component size */
  size?: ComponentSize;

  /** Custom separator between dates */
  separator?: string;

  /** Placeholder text when no dates selected */
  placeholder?: string;

  /** Whether to show relative dates (e.g., "Today", "Yesterday") */
  showRelative?: boolean;

  /** Custom date formatter function */
  dateFormatter?: (date: Date, format: DateRangeFormat) => string;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Date Range Display Component - Pure atom for date range display
 */
class DateRangeDisplay extends PureComponent<IDateRangeDisplayProps> {
  /**
   * Default date formatter
   */
  private formatDate = (date: Date, format: DateRangeFormat): string => {
    if (this.props.dateFormatter) {
      return this.props.dateFormatter(date, format);
    }

    const options: Intl.DateTimeFormatOptions = {};

    switch (format) {
      case 'short':
        options.month = 'short';
        options.day = 'numeric';
        break;
      case 'medium':
        options.month = 'short';
        options.day = 'numeric';
        options.year = 'numeric';
        break;
      case 'long':
        options.month = 'long';
        options.day = 'numeric';
        options.year = 'numeric';
        break;
      case 'full':
        options.weekday = 'long';
        options.month = 'long';
        options.day = 'numeric';
        options.year = 'numeric';
        break;
    }

    return date.toLocaleDateString(undefined, options);
  };

  /**
   * Get relative date string
   */
  private getRelativeDate = (date: Date): string => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }

    return 'Custom Date';
  };

  /**
   * Format date range display text
   */
  private formatDateRange = (): string => {
    const {
      startDate,
      endDate,
      format = 'medium',
      separator = ' - ',
      placeholder = 'No dates selected',
      showRelative = false
    } = this.props;

    if (!startDate && !endDate) {
      return placeholder;
    }

    if (!startDate) {
      const endText = endDate && (showRelative ? this.getRelativeDate(endDate) : null);
      return endText || (endDate ? this.formatDate(endDate, format) : placeholder);
    }

    if (!endDate) {
      const startText = startDate && (showRelative ? this.getRelativeDate(startDate) : null);
      return startText || (startDate ? this.formatDate(startDate, format) : placeholder);
    }

    // Both dates present
    const startText = showRelative ? this.getRelativeDate(startDate) : null;
    const endText = showRelative ? this.getRelativeDate(endDate) : null;

    const formattedStart = startText || this.formatDate(startDate, format);
    const formattedEnd = endText || this.formatDate(endDate, format);

    // Check if dates are the same
    if (startDate.toDateString() === endDate.toDateString()) {
      return formattedStart;
    }

    return `${formattedStart}${separator}${formattedEnd}`;
  };

  /**
   * Create date range display styles
   */
  private createDateRangeDisplayStyles = (): string => {
    const { theme, size = 'md', variant = 'default' } = this.props;

    return css`
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      background-color: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.border};
      border-radius: ${theme.radius.md};
      color: ${theme.colors.text};
      font-family: ${theme.typography.fontFamily};
      white-space: nowrap;

      /* Variant styles */
      ${variant === 'compact' && css`
        padding: 0.25rem 0.5rem;
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${variant === 'detailed' && css`
        padding: 0.75rem 1rem;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25rem;
      `}

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.375rem 0.5rem;
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'md' && css`
        padding: 0.5rem 0.75rem;
        font-size: ${theme.typography.fontSize.base};
      `}

      ${size === 'lg' && css`
        padding: 0.625rem 1rem;
        font-size: ${theme.typography.fontSize.lg};
      `}

      ${size === 'xl' && css`
        padding: 0.75rem 1.25rem;
        font-size: ${theme.typography.fontSize.xl};
      `}

      /* Icon styles */
      .date-range-icon {
        flex-shrink: 0;
        color: ${theme.colors.text.secondary};

        svg {
          width: 1rem;
          height: 1rem;

          ${size === 'sm' && css`
            width: 0.75rem;
            height: 0.75rem;
          `}

          ${size === 'lg' && css`
            width: 1.25rem;
            height: 1.25rem;
          `}

          ${size === 'xl' && css`
            width: 1.5rem;
            height: 1.5rem;
          `}
        }
      }

      /* Text styles */
      .date-range-text {
        font-weight: 500;
        line-height: 1.2;

        ${variant === 'detailed' && css`
          font-weight: 400;
          opacity: 0.9;
        `}
      }
    `;
  };

  /**
   * Render calendar icon
   */
  private renderCalendarIcon(): ReactNode {
    return (
      <div className="date-range-icon">
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
      </div>
    );
  }

  public override render(): ReactNode {
    const {
      variant = 'default',
      className = '',
      testId
    } = this.props;

    const displayValue = this.formatDateRange() || '';

    return (
      <div
        className={cx('date-range-display', this.createDateRangeDisplayStyles(), className)}
        data-testid={testId}
        role="status"
        aria-label={`Selected date range: ${displayValue}`}
      >
        {this.renderCalendarIcon()}
        <span className="date-range-text">
          {displayValue}
        </span>
      </div>
    );
  }
}

export default DateRangeDisplay;
