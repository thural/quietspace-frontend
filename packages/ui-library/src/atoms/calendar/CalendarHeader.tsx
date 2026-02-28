/**
 * CalendarHeader Atom - Month/year navigation with prev/next buttons
 *
 * Provides navigation controls for calendar month/year selection
 * with proper accessibility and keyboard navigation support.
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
 * Calendar header props interface
 */
export interface ICalendarHeaderProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Current month */
  month: number;

  /** Current year */
  year: number;

  /** Month names for display */
  monthNames?: string[];

  /** Previous month handler */
  onPrevMonth?: () => void;

  /** Next month handler */
  onNextMonth?: () => void;

  /** Month/year selection handler */
  onMonthYearSelect?: (month: number, year: number) => void;

  /** Whether previous button is disabled */
  prevDisabled?: boolean;

  /** Whether next button is disabled */
  nextDisabled?: boolean;

  /** Component size */
  size?: ComponentSize;

  /** Show month/year dropdowns */
  showDropdowns?: boolean;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Calendar Header Component - Pure atom for calendar navigation
 */
class CalendarHeader extends PureComponent<ICalendarHeaderProps> {
  /**
   * Default month names
   */
  private readonly defaultMonthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  /**
   * Handle previous month click
   */
  private handlePrevClick = () => {
    const { onPrevMonth, prevDisabled } = this.props;
    if (onPrevMonth && !prevDisabled) {
      onPrevMonth();
    }
  };

  /**
   * Handle next month click
   */
  private handleNextClick = () => {
    const { onNextMonth, nextDisabled } = this.props;
    if (onNextMonth && !nextDisabled) {
      onNextMonth();
    }
  };

  /**
   * Handle month change
   */
  private handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { onMonthYearSelect, year } = this.props;
    if (onMonthYearSelect) {
      onMonthYearSelect(parseInt(event.target.value), year);
    }
  };

  /**
   * Handle year change
   */
  private handleYearChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { onMonthYearSelect, month } = this.props;
    if (onMonthYearSelect) {
      onMonthYearSelect(month, parseInt(event.target.value));
    }
  };

  /**
   * Create calendar header styles
   */
  private createCalendarHeaderStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid ${theme.colors.border};
      background-color: ${theme.colors.background.secondary};

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.5rem 0.75rem;
      `}

      ${size === 'lg' && css`
        padding: 1rem 1.25rem;
      `}

      ${size === 'xl' && css`
        padding: 1.25rem 1.5rem;
      `}
    `;
  };

  /**
   * Create navigation button styles
   */
  private createNavButtonStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      border: none;
      background: transparent;
      border-radius: ${theme.radius.sm};
      color: ${theme.colors.text};
      cursor: pointer;
      transition: all 0.2s ease-in-out;

      /* Size variations */
      ${size === 'sm' && css`
        width: 1.5rem;
        height: 1.5rem;
      `}

      ${size === 'lg' && css`
        width: 2.5rem;
        height: 2.5rem;
      `}

      ${size === 'xl' && css`
        width: 3rem;
        height: 3rem;
      `}

      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
        color: ${theme.colors.brand[500]};
      }

      &:active:not(:disabled) {
        transform: scale(0.95);
      }

      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Create month/year display styles
   */
  private createMonthYearStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 600;
      color: ${theme.colors.text};

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.sm};
        gap: 0.375rem;
      `}

      ${size === 'md' && css`
        font-size: ${theme.typography.fontSize.base};
        gap: 0.5rem;
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.lg};
        gap: 0.625rem;
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.xl};
        gap: 0.75rem;
      `}
    `;
  };

  /**
   * Create dropdown styles
   */
  private createDropdownStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      padding: 0.25rem 0.5rem;
      border: 1px solid ${theme.colors.border};
      border-radius: ${theme.radius.sm};
      background-color: #ffffff;
      color: ${theme.colors.text};
      font-size: ${theme.typography.fontSize.sm};
      cursor: pointer;

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.125rem 0.375rem;
        font-size: ${theme.typography.fontSize.xs};
      `}

      ${size === 'lg' && css`
        padding: 0.375rem 0.625rem;
        font-size: ${theme.typography.fontSize.base};
      `}

      ${size === 'xl' && css`
        padding: 0.5rem 0.75rem;
        font-size: ${theme.typography.fontSize.lg};
      `}

      &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Render navigation buttons
   */
  private renderNavButtons(): ReactNode {
    return (
      <>
        <button
          className="calendar-nav-prev"
          style={this.createNavButtonStyles() as React.CSSProperties}
          onClick={this.handlePrevClick}
          disabled={this.props.prevDisabled}
          aria-label="Previous month"
          type="button"
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        <button
          className="calendar-nav-next"
          style={this.createNavButtonStyles() as React.CSSProperties}
          onClick={this.handleNextClick}
          disabled={this.props.nextDisabled}
          aria-label="Next month"
          type="button"
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </>
    );
  }

  /**
   * Render month/year display
   */
  private renderMonthYear(): ReactNode {
    const { month, year, monthNames = this.defaultMonthNames, showDropdowns } = this.props;

    if (showDropdowns) {
      const currentYear = new Date().getFullYear();
      const years = Array.from({ length: 20 }, (_, i) => currentYear - 10 + i);

      return (
        <div className="calendar-month-year-selectors" style={{ display: 'flex', gap: '0.5rem' } as React.CSSProperties}>
          <select
            value={month}
            onChange={this.handleMonthChange}
            style={this.createDropdownStyles() as React.CSSProperties}
            aria-label="Select month"
          >
            {monthNames.map((monthName, index) => (
              <option key={index} value={index}>
                {monthName}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={this.handleYearChange}
            style={this.createDropdownStyles() as React.CSSProperties}
            aria-label="Select year"
          >
            {years.map((yearOption) => (
              <option key={yearOption} value={yearOption}>
                {yearOption}
              </option>
            ))}
          </select>
        </div>
      );
    }

    return (
      <div className="calendar-month-year-display" style={this.createMonthYearStyles() as React.CSSProperties}>
        {monthNames[month]} {year}
      </div>
    );
  }

  public override render(): ReactNode {
    const {
      className = '',
      testId
    } = this.props;

    return (
      <header
        className={cx('calendar-header', this.createCalendarHeaderStyles(), className)}
        data-testid={testId}
      >
        <div className="calendar-nav-group">
          {this.renderNavButtons()}
        </div>

        <div className="calendar-month-year">
          {this.renderMonthYear()}
        </div>

        {/* Spacer for centering */}
        <div className="calendar-nav-spacer" style={{ width: '2rem' }} />
      </header>
    );
  }
}

export default CalendarHeader;
