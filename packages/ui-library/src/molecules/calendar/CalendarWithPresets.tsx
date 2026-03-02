/**
 * CalendarWithPresets Molecule - Calendar with quick date range buttons
 *
 * Composes Calendar atoms with preset selection buttons for
 * common date ranges (Today, Yesterday, This Week, etc.).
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
import CalendarHeader from '../../atoms/calendar/CalendarHeader';
import CalendarGrid from '../../atoms/calendar/CalendarGrid';
import CalendarWeek from '../../atoms/calendar/CalendarWeek';
import CalendarDay from '../../atoms/calendar/CalendarDay';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Date range preset interface
 */
export interface IDateRangePreset {
  /** Preset identifier */
  id: string;

  /** Display label */
  label: string;

  /** Date range calculation function */
  getRange: () => { start: Date; end: Date };

  /** Whether preset is disabled */
  disabled?: boolean;
}

/**
 * Calendar with presets props interface
 */
export interface ICalendarWithPresetsProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Current month */
  month: number;

  /** Current year */
  year: number;

  /** Selected start date */
  startDate?: Date;

  /** Selected end date */
  endDate?: Date;

  /** Available presets */
  presets?: IDateRangePreset[];

  /** Component size */
  size?: ComponentSize;

  /** Whether to show week numbers */
  showWeekNumbers?: boolean;

  /** Month names for display */
  monthNames?: string[];

  /** Week day headers */
  weekHeaders?: string[];

  /** Previous month handler */
  onPrevMonth?: () => void;

  /** Next month handler */
  onNextMonth?: () => void;

  /** Month/year selection handler */
  onMonthYearSelect?: (month: number, year: number) => void;

  /** Date selection handler */
  onDateSelect?: (start: Date, end: Date) => void;

  /** Preset selection handler */
  onPresetSelect?: (preset: IDateRangePreset) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Calendar with presets state interface
 */
export interface ICalendarWithPresetsState {
  /** Currently hovered date for range preview */
  hoveredDate: Date | null;

  /** Whether start date is being selected */
  selectingStart: boolean;
}

/**
 * Calendar With Presets Component - Molecule for calendar with preset buttons
 */
class CalendarWithPresets extends PureComponent<ICalendarWithPresetsProps, ICalendarWithPresetsState> {
  constructor(props: ICalendarWithPresetsProps) {
    super(props);

    this.state = {
      hoveredDate: null,
      selectingStart: !props.startDate // If no start date, start selecting start
    };
  }

  /**
   * Handle date click
   */
  private handleDateClick = (date: Date) => {
    const { startDate, endDate, onDateSelect } = this.props;
    const { selectingStart } = this.state;

    if (selectingStart || !startDate) {
      // Selecting start date
      this.setState({
        selectingStart: false
      });

      if (onDateSelect) {
        onDateSelect(date, endDate || date);
      }
    } else {
      // Selecting end date
      let newStart = startDate;
      let newEnd = date;

      // Ensure start is before end
      if (date < startDate) {
        newStart = date;
        newEnd = startDate;
      }

      this.setState({
        selectingStart: true
      });

      if (onDateSelect) {
        onDateSelect(newStart, newEnd);
      }
    }
  };

  /**
   * Handle date hover for range preview
   */
  private handleDateHover = (date: Date) => {
    this.setState({ hoveredDate: date });
  };

  /**
   * Handle preset selection
   */
  private handlePresetSelect = (preset: IDateRangePreset) => {
    const { onPresetSelect, onDateSelect } = this.props;

    if (preset.disabled) return;

    const range = preset.getRange();

    if (onPresetSelect) {
      onPresetSelect(preset);
    }

    if (onDateSelect) {
      onDateSelect(range.start, range.end);
    }

    this.setState({
      selectingStart: true,
      hoveredDate: null
    });
  };

  /**
   * Check if date is in selected range
   */
  private isDateInRange = (date: Date): boolean => {
    const { startDate, endDate } = this.props;
    const { hoveredDate, selectingStart } = this.state;

    if (!startDate) return false;

    if (endDate) {
      // Complete range selected
      return date >= startDate && date <= endDate;
    }

    if (selectingStart) {
      // Still selecting start
      return false;
    }

    // Previewing end date
    if (hoveredDate) {
      const previewStart = startDate;
      const previewEnd = hoveredDate > startDate ? hoveredDate : startDate;
      const previewStartDate = hoveredDate < startDate ? hoveredDate : startDate;

      return date >= previewStartDate && date <= previewEnd;
    }

    return false;
  };

  /**
   * Generate default presets
   */
  private getDefaultPresets = (): IDateRangePreset[] => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    return [
      {
        id: 'today',
        label: 'Today',
        getRange: () => ({ start: today, end: today })
      },
      {
        id: 'yesterday',
        label: 'Yesterday',
        getRange: () => ({ start: yesterday, end: yesterday })
      },
      {
        id: 'this-week',
        label: 'This Week',
        getRange: () => {
          const start = new Date(today);
          start.setDate(today.getDate() - today.getDay());
          return { start, end: today };
        }
      },
      {
        id: 'last-week',
        label: 'Last Week',
        getRange: () => {
          const end = new Date(today);
          end.setDate(today.getDate() - today.getDay() - 1);
          const start = new Date(end);
          start.setDate(end.getDate() - 6);
          return { start, end };
        }
      },
      {
        id: 'this-month',
        label: 'This Month',
        getRange: () => {
          const start = new Date(today.getFullYear(), today.getMonth(), 1);
          return { start, end: today };
        }
      },
      {
        id: 'last-month',
        label: 'Last Month',
        getRange: () => {
          const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
          const end = new Date(today.getFullYear(), today.getMonth(), 0);
          return { start, end };
        }
      }
    ];
  };

  /**
   * Create calendar with presets styles
   */
  private createCalendarWithPresetsStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      border: 1px solid ${theme.colors.border};
      border-radius: ${theme.radius.md};
      background-color: ${theme.colors.background.secondary};
      overflow: hidden;

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.lg};
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.xl};
      `}
    `;
  };

  /**
   * Create presets panel styles
   */
  private createPresetsPanelStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      width: 140px;
      border-right: 1px solid ${theme.colors.border};
      background-color: ${theme.colors.background.tertiary};

      /* Size variations */
      ${size === 'sm' && css`
        width: 120px;
      `}

      ${size === 'lg' && css`
        width: 160px;
      `}

      ${size === 'xl' && css`
        width: 180px;
      `}

      .presets-header {
        padding: 0.75rem;
        font-weight: 600;
        color: ${theme.colors.text};
        border-bottom: 1px solid ${theme.colors.border};
        font-size: 0.875em;
      }

      .presets-list {
        flex: 1;
        padding: 0.25rem 0;
      }
    `;
  };

  /**
   * Create preset button styles
   */
  private createPresetButtonStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      display: block;
      width: 100%;
      padding: 0.5rem 0.75rem;
      border: none;
      background: transparent;
      text-align: left;
      font-size: inherit;
      color: ${theme.colors.text};
      cursor: pointer;
      transition: all 0.2s ease-in-out;

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.375rem 0.5rem;
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'lg' && css`
        padding: 0.625rem 1rem;
        font-size: ${theme.typography.fontSize.base};
      `}

      ${size === 'xl' && css`
        padding: 0.75rem 1.25rem;
        font-size: ${theme.typography.fontSize.lg};
      `}

      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: -2px;
      }
    `;
  };

  /**
   * Render presets panel
   */
  private renderPresetsPanel(): ReactNode {
    const presets = this.props.presets || this.getDefaultPresets();

    return (
      <Container variant="default" className="calendar-presets-panel" style={this.createPresetsPanelStyles() as React.CSSProperties}>
        <Container variant="default" className="presets-header">
          <Text variant="body2" style={{ fontWeight: 600 }}>Quick Select</Text>
        </Container>
        <Container variant="default" className="presets-list">
          {presets.map((preset) => (
            <Button
              key={preset.id}
              variant="ghost"
              size="sm"
              theme={this.props.theme}
              className="preset-button"
              style={this.createPresetButtonStyles() as React.CSSProperties}
              onClick={() => this.handlePresetSelect(preset)}
              disabled={preset.disabled}
            >
              <Text variant="body2">{preset.label}</Text>
            </Button>
          ))}
        </Container>
      </Container>
    );
  };

  /**
   * Render calendar content
   */
  private renderCalendar(): ReactNode {
    const {
      month,
      year,
      startDate,
      endDate,
      size = 'md',
      showWeekNumbers,
      monthNames,
      weekHeaders,
      onPrevMonth,
      onNextMonth,
      onMonthYearSelect
    } = this.props;

    // Generate calendar days (simplified - would need full calendar logic)
    const days = [];
    for (let i = 1; i <= 31; i++) {
      const date = new Date(year, month, i);
      if (date.getMonth() === month) {
        days.push(date);
      }
    }

    return (
      <Container variant="default" className="calendar-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <CalendarHeader
          month={month}
          year={year}
          monthNames={monthNames}
          onPrevMonth={onPrevMonth}
          onNextMonth={onNextMonth}
          onMonthYearSelect={onMonthYearSelect}
          theme={this.props.theme}
        />

        <CalendarGrid
          showWeekNumbers={showWeekNumbers}
          weekHeaders={weekHeaders}
          theme={this.props.theme}
        >
          {/* Simplified calendar rendering - would need full calendar logic */}
          <CalendarWeek theme={this.props.theme}>
            {days.slice(0, 7).map((date, index) => (
              <CalendarDay
                key={date.toISOString()}
                day={date.getDate()}
                date={date}
                selected={startDate?.toDateString() === date.toDateString() ||
                  endDate?.toDateString() === date.toDateString()}
                isToday={date.toDateString() === new Date().toDateString()}
                inRange={this.isDateInRange(date)}
                onClick={this.handleDateClick}
                theme={this.props.theme}
              />
            ))}
          </CalendarWeek>
        </CalendarGrid>
      </Container>
    );
  }

  public override render(): ReactNode {
    const {
      className = '',
      testId
    } = this.props;

    return (
      <Container variant="default"
        className={cx('calendar-with-presets', this.createCalendarWithPresetsStyles(), className)}
        data-testid={testId}
      >
        {this.renderPresetsPanel()}
        {this.renderCalendar()}
      </Container>
    );
  }
}

export default CalendarWithPresets;
