import * as React from { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition } from '../../../utils';

/**
 * Interface for DateRangeDisplay component props
 */
export interface IDateRangeDisplayProps {
  /** The start date of the range */
  startDate?: Date | null;
  /** The end date of the range */
  endDate?: Date | null;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for the display */
  onClick?: () => void;
  /** Whether the display is clickable */
  clickable?: boolean;
  /** Custom start date formatter */
  startDateFormatter?: (date: Date) => string;
  /** Custom end date formatter */
  endDateFormatter?: (date: Date) => string;
  /** Custom range formatter for the entire range */
  rangeFormatter?: (startDate: Date, endDate: Date) => string;
  /** Display variant */
  variant?: 'default' | 'compact' | 'detailed' | 'badge';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Separator between dates */
  separator?: string;
  /** Whether to show icons */
  showIcons?: boolean;
  /** Custom start icon */
  startIcon?: ReactNode;
  /** Custom end icon */
  endIcon?: ReactNode;
  /** Custom range icon */
  rangeIcon?: ReactNode;
  /** Whether to show duration */
  showDuration?: boolean;
  /** Custom duration formatter */
  durationFormatter?: (days: number) => string;
  /** Whether to show relative time */
  showRelativeTime?: boolean;
  /** Custom relative time formatter */
  relativeTimeFormatter?: (startDate: Date, endDate: Date) => string;
  /** Whether to show clear button */
  showClearButton?: boolean;
  /** Click handler for clear button */
  onClear?: () => void;
  /** Clear button label */
  clearLabel?: string;
  /** Empty state text when no dates are selected */
  emptyStateText?: string;
  /** Whether to highlight active range */
  highlightActive?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DateRangeDisplay component state
 */
export interface IDateRangeDisplayState {
  isHovered: boolean;
  isFocused: boolean;
  showClearConfirm: boolean;
}

/**
 * DateRangeDisplay - Read-only date range display
 * 
 * This atom component provides a read-only display for date ranges with
 * comprehensive formatting, accessibility, and interaction support.
 */
class DateRangeDisplay extends PureComponent<IDateRangeDisplayProps, IDateRangeDisplayState> {
  constructor(props: IDateRangeDisplayProps) {
    super(props);
    this.state = {
      isHovered: false,
      isFocused: false,
      showClearConfirm: false
    };
  }

  /**
   * Format start date for display
   */
  private formatStartDate = (date: Date): string => {
    const { startDateFormatter } = this.props;
    
    if (startDateFormatter) {
      return startDateFormatter(date);
    }
    
    // Default format: MMM DD, YYYY
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  /**
   * Format end date for display
   */
  private formatEndDate = (date: Date): string => {
    const { endDateFormatter } = this.props;
    
    if (endDateFormatter) {
      return endDateFormatter(date);
    }
    
    // Default format: MMM DD, YYYY
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  /**
   * Format the entire range for display
   */
  private formatRange = (startDate: Date, endDate: Date): string => {
    const { rangeFormatter, separator = ' - ' } = this.props;
    
    if (rangeFormatter) {
      return rangeFormatter(startDate, endDate);
    }
    
    // Check if dates are in the same year and month
    const sameYear = startDate.getFullYear() === endDate.getFullYear();
    const sameMonth = sameYear && startDate.getMonth() === endDate.getMonth();
    
    if (sameMonth) {
      // Same month: "Jan 5 - 10, 2024"
      const startFormatted = startDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
      const endFormatted = endDate.toLocaleDateString('en-US', {
        day: 'numeric',
        year: 'numeric'
      });
      return `${startFormatted}${separator}${endFormatted}`;
    } else if (sameYear) {
      // Same year: "Jan 5 - Feb 10, 2024"
      const startFormatted = startDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
      const endFormatted = endDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      return `${startFormatted}${separator}${endFormatted}`;
    } else {
      // Different years: "Dec 30, 2023 - Jan 5, 2024"
      return `${this.formatStartDate(startDate)}${separator}${this.formatEndDate(endDate)}`;
    }
  };

  /**
   * Calculate duration in days
   */
  private calculateDuration = (startDate: Date, endDate: Date): number => {
    const timeDiff = endDate.getTime() - startDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  };

  /**
   * Format duration for display
   */
  private formatDuration = (days: number): string => {
    const { durationFormatter } = this.props;
    
    if (durationFormatter) {
      return durationFormatter(days);
    }
    
    if (days === 1) return '1 day';
    if (days < 7) return `${days} days`;
    if (days === 7) return '1 week';
    if (days < 30) return `${Math.floor(days / 7)} weeks`;
    if (days < 365) return `${Math.floor(days / 30)} months`;
    return `${Math.floor(days / 365)} years`;
  };

  /**
   * Format relative time for display
   */
  private formatRelativeTime = (startDate: Date, endDate: Date): string => {
    const { relativeTimeFormatter } = this.props;
    
    if (relativeTimeFormatter) {
      return relativeTimeFormatter(startDate, endDate);
    }
    
    const now = new Date();
    const startDiff = now.getTime() - startDate.getTime();
    const endDiff = endDate.getTime() - now.getTime();
    
    const startDays = Math.floor(Math.abs(startDiff) / (1000 * 3600 * 24));
    const endDays = Math.floor(Math.abs(endDiff) / (1000 * 3600 * 24));
    
    if (startDiff < 0 && endDiff > 0) {
      // Range is in the future
      return `Starts in ${startDays} days`;
    } else if (startDiff > 0 && endDiff < 0) {
      // Range is in the past
      return `Ended ${endDays} days ago`;
    } else if (startDiff < 0 && endDiff < 0) {
      // Range started in past, ends in future
      return `Started ${startDays} days ago, ends in ${endDays} days`;
    } else {
      // Range is currently active
      return `Active for ${this.calculateDuration(startDate, endDate)} days`;
    }
  };

  /**
   * Handle click on the display
   */
  private handleClick = (): void => {
    const { onClick, clickable } = this.props;
    
    if (clickable && onClick) {
      onClick();
    }
  };

  /**
   * Handle clear button click
   */
  private handleClearClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { onClear, showClearButton } = this.props;
    
    if (showClearButton && onClear) {
      if (this.state.showClearConfirm) {
        onClear();
        this.setState({ showClearConfirm: false });
      } else {
        this.setState({ showClearConfirm: true });
      }
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ 
      isHovered: false,
      showClearConfirm: false 
    });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ 
      isFocused: false,
      showClearConfirm: false 
    });
  };

  /**
   * Get the CSS classes for the display
   */
  private getDisplayClasses = (): string => {
    const { className, clickable, variant = 'default', highlightActive } = this.props;
    const { isHovered, isFocused } = this.state;
    
    const classes = ['date-range-display'];
    
    classes.push(`date-range-display--${variant}`);
    
    if (clickable) classes.push('date-range-display--clickable');
    if (isHovered && clickable) classes.push('date-range-display--hovered');
    if (isFocused && clickable) classes.push('date-range-display--focused');
    if (highlightActive && this.props.startDate && this.props.endDate) {
      classes.push('date-range-display--active');
    }
    if (className) classes.push(className);
    
    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the display
   */
  private getDisplayStyles = (): React.CSSProperties => {
    const { theme, variant = 'default', size = 'md', clickable } = this.props;
    const { isHovered, isFocused } = this.state;
    
    const sizeStyles = {
      sm: { padding: '0.25rem 0.5rem', fontSize: '0.875rem' },
      md: { padding: '0.5rem 0.75rem', fontSize: '1rem' },
      lg: { padding: '0.75rem 1rem', fontSize: '1.125rem' }
    };
    
    const styles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      ...sizeStyles[size],
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      border: variant === 'badge' ? 'none' : theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.300')}` : '1px solid #d0d0d0',
      borderRadius: variant === 'badge' ? (theme ? getRadius(theme, 'full') : '9999px') : (theme ? getRadius(theme, 'md') : '0.375rem'),
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      fontSize: theme ? getTypography(theme, 'fontSize.md') : '1rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.normal') : '400',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none',
      cursor: clickable ? 'pointer' : 'default'
    };
    
    if (variant === 'badge') {
      styles.backgroundColor = theme ? getColor(theme, 'primary.50') : '#f3f8ff';
      styles.color = theme ? getColor(theme, 'primary.700') : '#1976d2';
      styles.border = 'none';
    }
    
    if (clickable && isHovered) {
      if (variant === 'badge') {
        styles.backgroundColor = theme ? getColor(theme, 'primary.100') : '#e3f2fd';
      } else {
        styles.backgroundColor = theme ? getColor(theme, 'neutral.50') : '#fafafa';
        styles.borderColor = theme ? getColor(theme, 'neutral.400') : '#b0b0b0';
      }
    }
    
    if (clickable && isFocused) {
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    }
    
    if (this.props.highlightActive && this.props.startDate && this.props.endDate) {
      styles.backgroundColor = theme ? getColor(theme, 'success.50') : '#e8f5e8';
      styles.color = theme ? getColor(theme, 'success.700') : '#2e7d32';
      if (variant !== 'badge') {
        styles.borderColor = theme ? getColor(theme, 'success.300') : '#81c784';
      }
    }
    
    return styles;
  };

  /**
   * Get the CSS styles for the text content
   */
  private getTextStyles = (): React.CSSProperties => {
    const { theme, variant = 'default' } = this.props;
    
    return {
      color: 'inherit',
      fontSize: 'inherit',
      fontWeight: variant === 'compact' ? (theme ? getTypography(theme, 'fontWeight.medium') : '500') : 'inherit',
      whiteSpace: variant === 'compact' ? 'nowrap' : 'normal'
    };
  };

  /**
   * Get the CSS styles for icons
   */
  private getIconStyles = (): React.CSSProperties => {
    const { theme, variant = 'default' } = this.props;
    
    return {
      width: variant === 'compact' ? '1rem' : '1.25rem',
      height: variant === 'compact' ? '1rem' : '1.25rem',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      flexShrink: 0
    };
  };

  /**
   * Get the CSS styles for the clear button
   */
  private getClearButtonStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const { showClearConfirm } = this.state;
    
    const styles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '1.25rem',
      height: '1.25rem',
      border: 'none',
      borderRadius: '50%',
      backgroundColor: 'transparent',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      cursor: 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none',
      flexShrink: 0
    };
    
    if (showClearConfirm) {
      styles.backgroundColor = theme ? getColor(theme, 'error.500') : '#f44336';
      styles.color = theme ? getColor(theme, 'neutral.white') : '#ffffff';
    } else if (this.state.isHovered) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
    }
    
    return styles;
  };

  /**
   * Get the accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, startDate, endDate, emptyStateText } = this.props;
    
    if (ariaLabel) return ariaLabel;
    
    if (!startDate && !endDate) {
      return emptyStateText || 'No date range selected';
    }
    
    if (startDate && endDate) {
      const duration = this.calculateDuration(startDate, endDate);
      return `Date range from ${this.formatStartDate(startDate)} to ${this.formatEndDate(endDate)}, ${this.formatDuration(duration)}`;
    }
    
    if (startDate) {
      return `Start date: ${this.formatStartDate(startDate)}`;
    }
    
    return 'End date: ' + this.formatEndDate(endDate!);
  };

  /**
   * Render default variant
   */
  private renderDefault = (): ReactNode => {
    const { startDate, endDate, showIcons, startIcon, endIcon, rangeIcon } = this.props;
    
    if (!startDate && !endDate) {
      return <span style={this.getTextStyles()}>{this.props.emptyStateText || 'Select date range'}</span>;
    }
    
    if (startDate && endDate) {
      return (
        <>
          {showIcons && (startIcon || rangeIcon) && (
            <span style={this.getIconStyles()}>
              {startIcon || rangeIcon || (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              )}
            </span>
          )}
          <span style={this.getTextStyles()}>{this.formatRange(startDate, endDate)}</span>
        </>
      );
    }
    
    return (
      <>
        {showIcons && startIcon && (
          <span style={this.getIconStyles()}>{startIcon}</span>
        )}
        <span style={this.getTextStyles()}>
          {startDate ? this.formatStartDate(startDate) : this.formatEndDate(endDate!)}
        </span>
      </>
    );
  };

  /**
   * Render compact variant
   */
  private renderCompact = (): ReactNode => {
    const { startDate, endDate, showIcons, rangeIcon } = this.props;
    
    if (!startDate && !endDate) {
      return <span style={this.getTextStyles()}>Select range</span>;
    }
    
    if (startDate && endDate) {
      return (
        <>
          {showIcons && rangeIcon && (
            <span style={this.getIconStyles()}>{rangeIcon}</span>
          )}
          <span style={this.getTextStyles()}>
            {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
          </span>
        </>
      );
    }
    
    return (
      <span style={this.getTextStyles()}>
        {startDate ? startDate.toLocaleDateString() : endDate!.toLocaleDateString()}
      </span>
    );
  };

  /**
   * Render detailed variant
   */
  private renderDetailed = (): ReactNode => {
    const { startDate, endDate, showDuration, showRelativeTime, showIcons } = this.props;
    
    if (!startDate && !endDate) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <span style={this.getTextStyles()}>{this.props.emptyStateText || 'No date range selected'}</span>
        </div>
      );
    }
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {showIcons && (
            <span style={this.getIconStyles()}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </span>
          )}
          <span style={this.getTextStyles()}>
            {startDate && endDate ? this.formatRange(startDate, endDate) : 
             startDate ? `From: ${this.formatStartDate(startDate)}` : 
             `To: ${this.formatEndDate(endDate!)}`}
          </span>
        </div>
        
        {(showDuration || showRelativeTime) && startDate && endDate && (
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', opacity: 0.8 }}>
            {showDuration && (
              <span>{this.formatDuration(this.calculateDuration(startDate, endDate))}</span>
            )}
            {showRelativeTime && (
              <span>{this.formatRelativeTime(startDate, endDate)}</span>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render badge variant
   */
  private renderBadge = (): ReactNode => {
    const { startDate, endDate, showIcons, rangeIcon } = this.props;
    
    if (!startDate && !endDate) {
      return <span style={this.getTextStyles()}>No range</span>;
    }
    
    if (startDate && endDate) {
      const days = this.calculateDuration(startDate, endDate);
      return (
        <>
          {showIcons && rangeIcon && (
            <span style={this.getIconStyles()}>{rangeIcon}</span>
          )}
          <span style={this.getTextStyles()}>{days} days</span>
        </>
      );
    }
    
    return (
      <span style={this.getTextStyles()}>
        {startDate ? 'Start set' : 'End set'}
      </span>
    );
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const { 
      variant = 'default', 
      clickable, 
      showClearButton, 
      clearLabel = 'Clear',
      testId 
    } = this.props;
    const { showClearConfirm } = this.state;
    
    const hasDates = this.props.startDate || this.props.endDate;
    
    return (
      <div
        className={this.getDisplayClasses()}
        style={this.getDisplayStyles()}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        tabIndex={clickable ? 0 : -1}
        role={clickable ? 'button' : 'presentation'}
        aria-label={this.getAriaLabel()}
        data-testid={testId || 'date-range-display'}
      >
        {variant === 'default' && this.renderDefault()}
        {variant === 'compact' && this.renderCompact()}
        {variant === 'detailed' && this.renderDetailed()}
        {variant === 'badge' && this.renderBadge()}
        
        {showClearButton && hasDates && (
          <button
            type="button"
            style={this.getClearButtonStyles()}
            onClick={this.handleClearClick}
            aria-label={showClearConfirm ? 'Confirm clear' : clearLabel}
            title={showClearConfirm ? 'Click again to confirm' : clearLabel}
          >
            {showClearConfirm ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            )}
          </button>
        )}
      </div>
    );
  }
}

export default DateRangeDisplay;
