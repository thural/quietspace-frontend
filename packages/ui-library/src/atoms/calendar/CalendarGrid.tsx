/**
 * CalendarGrid Atom - Month grid layout container
 *
 * Provides the grid layout structure for calendar month display,
 * organizing calendar days into a proper 7-column grid with weeks.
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
 * Calendar grid props interface
 */
export interface ICalendarGridProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Grid content (calendar days/weeks) */
  children: ReactNode;

  /** Number of weeks to display */
  weeks?: number;

  /** Component size */
  size?: ComponentSize;

  /** Whether to show week numbers */
  showWeekNumbers?: boolean;

  /** Custom week day headers */
  weekHeaders?: string[];

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Calendar Grid Component - Pure atom for calendar grid layout
 */
class CalendarGrid extends PureComponent<ICalendarGridProps> {
  /**
   * Default week headers
   */
  private readonly defaultWeekHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /**
   * Create calendar grid styles
   */
  private createCalendarGridStyles = (): string => {
    const { theme, size = 'md', showWeekNumbers } = this.props;

    return css`
      display: grid;
      grid-template-columns: ${showWeekNumbers ? 'auto repeat(7, 1fr)' : 'repeat(7, 1fr)'};
      gap: 0.125rem;
      padding: 0.5rem;
      background-color: ${theme.colors.background.secondary};

      /* Size variations */
      ${size === 'sm' && css`
        gap: 0.0625rem;
        padding: 0.375rem;
      `}

      ${size === 'lg' && css`
        gap: 0.1875rem;
        padding: 0.625rem;
      `}

      ${size === 'xl' && css`
        gap: 0.25rem;
        padding: 0.75rem;
      `}
    `;
  };

  /**
   * Create week header styles
   */
  private createWeekHeaderStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      font-size: ${theme.typography.fontSize.sm};
      font-weight: 600;
      color: ${theme.colors.text.secondary};
      background-color: ${theme.colors.background.secondary};
      border-bottom: 1px solid ${theme.colors.border};

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.375rem;
        font-size: ${theme.typography.fontSize.xs};
      `}

      ${size === 'lg' && css`
        padding: 0.625rem;
        font-size: ${theme.typography.fontSize.base};
      `}

      ${size === 'xl' && css`
        padding: 0.75rem;
        font-size: ${theme.typography.fontSize.lg};
      `}
    `;
  };

  /**
   * Create week number styles
   */
  private createWeekNumberStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.25rem;
      font-size: ${theme.typography.fontSize.xs};
      font-weight: 500;
      color: ${theme.colors.text.secondary};
      background-color: ${theme.colors.background.tertiary};
      border-right: 1px solid ${theme.colors.border};

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.1875rem;
        font-size: ${theme.typography.fontSize.xs};
      `}

      ${size === 'lg' && css`
        padding: 0.3125rem;
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'xl' && css`
        padding: 0.375rem;
        font-size: ${theme.typography.fontSize.base};
      `}
    `;
  };

  /**
   * Render week headers
   */
  private renderWeekHeaders(): ReactNode {
    const { showWeekNumbers, weekHeaders = this.defaultWeekHeaders } = this.props;

    return (
      <div className="calendar-week-headers" style={this.createCalendarGridStyles() as React.CSSProperties}>
        {showWeekNumbers && (
          <div className="calendar-week-header-weeknum" style={this.createWeekNumberStyles() as React.CSSProperties}>
            #
          </div>
        )}
        {weekHeaders.map((header, index) => (
          <div
            key={`header-${index}`}
            className="calendar-week-header-day"
            style={this.createWeekHeaderStyles() as React.CSSProperties}
          >
            {header}
          </div>
        ))}
      </div>
    );
  }

  public override render(): ReactNode {
    const {
      children,
      showWeekNumbers,
      className = '',
      testId
    } = this.props;

    return (
      <div
        className={cx('calendar-grid', className)}
        data-testid={testId}
      >
        {this.renderWeekHeaders()}
        <div
          className="calendar-grid-content"
          style={this.createCalendarGridStyles() as React.CSSProperties}
        >
          {children}
        </div>
      </div>
    );
  }
}

export default CalendarGrid;
