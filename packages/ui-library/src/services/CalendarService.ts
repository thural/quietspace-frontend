/**
 * Calendar Service - Business logic for date calculations and calendar operations
 *
 * Provides centralized date calculation logic, calendar navigation,
 * date formatting, and calendar-specific business rules.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Service Layer
 */

/**
 * Week day configuration
 */
export interface IWeekConfig {
  /** First day of the week (0 = Sunday, 1 = Monday, etc.) */
  firstDay: number;

  /** Weekend days */
  weekendDays: number[];

  /** Week day names */
  dayNames: string[];

  /** Short week day names */
  dayNamesShort: string[];
}

/**
 * Month configuration
 */
export interface IMonthConfig {
  /** Month names */
  names: string[];

  /** Short month names */
  namesShort: string[];
}

/**
 * Date range interface
 */
export interface IDateRange {
  start: Date;
  end: Date;
}

/**
 * Calendar navigation result
 */
export interface ICalendarNavigation {
  /** Current month */
  month: number;

  /** Current year */
  year: number;

  /** Days in the month */
  daysInMonth: number;

  /** First day of the month (0-6, 0 = Sunday) */
  firstDayOfMonth: number;

  /** Calendar weeks */
  weeks: Date[][];
}

/**
 * Calendar Service
 *
 * Centralized service for calendar-related date calculations and logic
 */
class CalendarService {
  private weekConfig: IWeekConfig;
  private monthConfig: IMonthConfig;

  constructor() {
    // Default configurations
    this.weekConfig = {
      firstDay: 0, // Sunday
      weekendDays: [0, 6], // Sunday and Saturday
      dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    };

    this.monthConfig = {
      names: [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ],
      namesShort: [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ]
    };
  }

  /**
   * Configure week settings
   */
  setWeekConfig(config: Partial<IWeekConfig>): void {
    this.weekConfig = { ...this.weekConfig, ...config };
  }

  /**
   * Configure month settings
   */
  setMonthConfig(config: Partial<IMonthConfig>): void {
    this.monthConfig = { ...this.monthConfig, ...config };
  }

  /**
   * Get week configuration
   */
  getWeekConfig(): IWeekConfig {
    return { ...this.weekConfig };
  }

  /**
   * Get month configuration
   */
  getMonthConfig(): IMonthConfig {
    return { ...this.monthConfig };
  }

  /**
   * Get month name
   */
  getMonthName(month: number, short = false): string {
    const names = short ? this.monthConfig.namesShort : this.monthConfig.names;
    return names[month] || '';
  }

  /**
   * Get day name
   */
  getDayName(day: number, short = false): string {
    const names = short ? this.weekConfig.dayNamesShort : this.weekConfig.dayNames;
    return names[day] || '';
  }

  /**
   * Check if a date is today
   */
  isToday(date: Date): boolean {
    const today = new Date();
    return this.isSameDate(date, today);
  }

  /**
   * Check if a date is in the past
   */
  isPast(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate < today;
  }

  /**
   * Check if a date is in the future
   */
  isFuture(date: Date): boolean {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate > today;
  }

  /**
   * Check if two dates are the same day
   */
  isSameDate(date1: Date, date2: Date): boolean {
    return date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate();
  }

  /**
   * Check if a date is within a range
   */
  isDateInRange(date: Date, range: IDateRange): boolean {
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);

    const startDate = new Date(range.start);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(range.end);
    endDate.setHours(23, 59, 59, 999);

    return compareDate >= startDate && compareDate <= endDate;
  }

  /**
   * Check if a date is a weekend
   */
  isWeekend(date: Date): boolean {
    return this.weekConfig.weekendDays.includes(date.getDay());
  }

  /**
   * Get days in a month
   */
  getDaysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
  }

  /**
   * Get first day of month (0-6, 0 = Sunday)
   */
  getFirstDayOfMonth(year: number, month: number): number {
    return new Date(year, month, 1).getDay();
  }

  /**
   * Navigate to previous month
   */
  getPreviousMonth(year: number, month: number): { year: number; month: number } {
    const date = new Date(year, month - 1, 1);
    return {
      year: date.getFullYear(),
      month: date.getMonth()
    };
  }

  /**
   * Navigate to next month
   */
  getNextMonth(year: number, month: number): { year: number; month: number } {
    const date = new Date(year, month + 1, 1);
    return {
      year: date.getFullYear(),
      month: date.getMonth()
    };
  }

  /**
   * Generate calendar weeks for a month
   */
  generateCalendarWeeks(year: number, month: number): Date[][] {
    const weeks: Date[][] = [];
    const daysInMonth = this.getDaysInMonth(year, month);
    const firstDayOfMonth = this.getFirstDayOfMonth(year, month);

    let currentWeek: Date[] = [];
    let dayCounter = 1;

    // Add days from previous month to fill first week
    const prevMonth = this.getPreviousMonth(year, month);
    const daysInPrevMonth = this.getDaysInMonth(prevMonth.year, prevMonth.month);

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      currentWeek.push(new Date(prevMonth.year, prevMonth.month, daysInPrevMonth - i));
    }

    // Add days from current month
    for (let day = 1; day <= daysInMonth; day++) {
      currentWeek.push(new Date(year, month, day));

      if (currentWeek.length === 7) {
        weeks.push([...currentWeek]);
        currentWeek = [];
      }
    }

    // Add days from next month to fill last week
    if (currentWeek.length > 0) {
      const nextMonth = this.getNextMonth(year, month);
      let nextMonthDay = 1;

      while (currentWeek.length < 7) {
        currentWeek.push(new Date(nextMonth.year, nextMonth.month, nextMonthDay));
        nextMonthDay++;
      }

      weeks.push(currentWeek);
    }

    return weeks;
  }

  /**
   * Get calendar navigation data
   */
  getCalendarNavigation(year: number, month: number): ICalendarNavigation {
    return {
      month,
      year,
      daysInMonth: this.getDaysInMonth(year, month),
      firstDayOfMonth: this.getFirstDayOfMonth(year, month),
      weeks: this.generateCalendarWeeks(year, month)
    };
  }

  /**
   * Create date range from preset
   */
  createDateRangeFromPreset(preset: string): IDateRange | null {
    const today = new Date();
    const start = new Date(today);
    const end = new Date(today);

    switch (preset) {
      case 'today':
        return { start: today, end: today };

      case 'yesterday':
        start.setDate(today.getDate() - 1);
        return { start, end: new Date(start) };

      case 'this-week':
        start.setDate(today.getDate() - today.getDay());
        return { start, end: today };

      case 'last-week':
        end.setDate(today.getDate() - today.getDay() - 1);
        start.setDate(end.getDate() - 6);
        return { start, end };

      case 'this-month':
        start.setDate(1);
        return { start, end: today };

      case 'last-month':
        start.setMonth(today.getMonth() - 1, 1);
        end.setMonth(today.getMonth(), 0);
        return { start, end };

      case 'last-7-days':
        start.setDate(today.getDate() - 6);
        return { start, end: today };

      case 'last-30-days':
        start.setDate(today.getDate() - 29);
        return { start, end: today };

      default:
        return null;
    }
  }

  /**
   * Format date for display
   */
  formatDate(date: Date, format: 'short' | 'medium' | 'long' | 'full' = 'medium'): string {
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
  }

  /**
   * Parse date from string
   */
  parseDate(dateString: string): Date | null {
    if (!dateString) return null;

    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date;
  }

  /**
   * Add days to a date
   */
  addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  /**
   * Add months to a date
   */
  addMonths(date: Date, months: number): Date {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
  }

  /**
   * Add years to a date
   */
  addYears(date: Date, years: number): Date {
    const result = new Date(date);
    result.setFullYear(result.getFullYear() + years);
    return result;
  }

  /**
   * Get relative time string (e.g., "2 days ago", "in 3 hours")
   */
  getRelativeTime(date: Date): string {
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (Math.abs(diffDays) > 0) {
      if (diffDays === -1) return 'Yesterday';
      if (diffDays === 1) return 'Tomorrow';
      if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
      return `In ${diffDays} days`;
    }

    if (Math.abs(diffHours) > 0) {
      if (diffHours < 0) return `${Math.abs(diffHours)} hours ago`;
      return `In ${diffHours} hours`;
    }

    if (Math.abs(diffMinutes) > 0) {
      if (diffMinutes < 0) return `${Math.abs(diffMinutes)} minutes ago`;
      return `In ${diffMinutes} minutes`;
    }

    return 'Now';
  }
}

// Export singleton instance
const calendarService = new CalendarService();

export default calendarService;
export { CalendarService };
