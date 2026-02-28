/**
 * CalendarWeek Atom - Week row container
 *
 * Provides a container for a single week of calendar days,
 * handling layout and week number display if enabled.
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
 * Calendar week props interface
 */
export interface ICalendarWeekProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Week content (calendar days) */
  children: ReactNode;

  /** Week number (optional) */
  weekNumber?: number;

  /** Whether to show week number */
  showWeekNumber?: boolean;

  /** Component size */
  size?: ComponentSize;

  /** Whether this is the current week */
  isCurrentWeek?: boolean;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Calendar Week Component - Pure atom for calendar week rows
 */
class CalendarWeek extends PureComponent<ICalendarWeekProps> {
  /**
   * Create calendar week styles
   */
  private createCalendarWeekStyles = (): string => {
    const { theme, size = 'md', isCurrentWeek } = this.props;

    return css`
      display: contents;

      /* Highlight current week */
      ${isCurrentWeek && css`
        .calendar-week-row > * {
          background-color: ${theme.colors.brand[300]};
        }
      `}
    `;
  };

  /**
   * Create week row styles
   */
  private createWeekRowStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 0.125rem;
      align-items: center;

      /* Size variations */
      ${size === 'sm' && css`
        gap: 0.0625rem;
      `}

      ${size === 'lg' && css`
        gap: 0.1875rem;
      `}

      ${size === 'xl' && css`
        gap: 0.25rem;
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
      background-color: ${theme.colors.background.secondary};
      border-right: 1px solid ${theme.colors.border};
      grid-column: 1;
      min-height: 2rem;

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.1875rem;
        font-size: ${theme.typography.fontSize.xs};
        min-height: 1.5rem;
      `}

      ${size === 'lg' && css`
        padding: 0.3125rem;
        font-size: ${theme.typography.fontSize.sm};
        min-height: 2.5rem;
      `}

      ${size === 'xl' && css`
        padding: 0.375rem;
        font-size: ${theme.typography.fontSize.base};
        min-height: 3rem;
      `}
    `;
  };

  /**
   * Render week number if enabled
   */
  private renderWeekNumber(): ReactNode {
    const { weekNumber, showWeekNumber } = this.props;

    if (!showWeekNumber || weekNumber === undefined) {
      return null;
    }

    return (
      <div
        className="calendar-week-number"
        style={this.createWeekNumberStyles() as React.CSSProperties}
      >
        {weekNumber}
      </div>
    );
  }

  public override render(): ReactNode {
    const {
      children,
      showWeekNumber,
      className = '',
      testId
    } = this.props;

    return (
      <div
        className={cx('calendar-week', this.createCalendarWeekStyles(), className)}
        data-testid={testId}
      >
        {this.renderWeekNumber()}
        <div
          className="calendar-week-row"
          style={this.createWeekRowStyles() as React.CSSProperties}
        >
          {children}
        </div>
      </div>
    );
  }
}

export default CalendarWeek;
