import * as React from { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';

/**
 * Interface for DateInput component props
 */
export interface IDateInputProps {
  /** The current selected date */
  value?: Date | null;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler for date selection */
  onChange?: (date: Date | null) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Click handler for picker trigger */
  onPickerClick?: () => void;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Whether the input is required */
  required?: boolean;
  /** Whether the input is in error state */
  hasError?: boolean;
  /** Error message to display */
  errorMessage?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Custom date formatter for display */
  dateFormatter?: (date: Date) => string;
  /** Custom date parser for input */
  dateParser?: (input: string) => Date | null;
  /** Minimum date that can be selected */
  minDate?: Date;
  /** Maximum date that can be selected */
  maxDate?: Date;
  /** Whether to show the picker trigger button */
  showPickerTrigger?: boolean;
  /** Custom picker trigger icon */
  pickerIcon?: ReactNode;
  /** Input size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the input is read-only */
  readOnly?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom input ID */
  inputId?: string;
}

/**
 * Interface for DateInput component state
 */
export interface IDateInputState {
  isFocused: boolean;
  isHovered: boolean;
  inputValue: string;
  isValid: boolean;
  showPicker: boolean;
}

/**
 * DateInput - Date input field with picker trigger
 * 
 * This atom component provides a date input field with comprehensive
 * validation, formatting, and accessibility support.
 */
class DateInput extends PureComponent<IDateInputProps, IDateInputState> {
  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: IDateInputProps) {
    super(props);

    const initialValue = props.value ? this.formatDate(props.value) : '';

    this.state = {
      isFocused: false,
      isHovered: false,
      inputValue: initialValue,
      isValid: true,
      showPicker: false
    };
  }

  /**
   * Update input value when prop value changes
   */
  componentDidUpdate(prevProps: IDateInputProps): void {
    if (prevProps.value !== this.props.value) {
      const newValue = this.props.value ? this.formatDate(this.props.value) : '';
      this.setState({ inputValue: newValue });
    }
  }

  /**
   * Format date for display
   */
  private formatDate = (date: Date): string => {
    const { dateFormatter } = this.props;

    if (dateFormatter) {
      return dateFormatter(date);
    }

    // Default format: MM/DD/YYYY
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();

    return `${month}/${day}/${year}`;
  };

  /**
   * Parse input string to date
   */
  private parseDate = (input: string): Date | null => {
    const { dateParser } = this.props;

    if (dateParser) {
      return dateParser(input);
    }

    // Default parser for MM/DD/YYYY format
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = input.match(dateRegex);

    if (!match) return null;

    const [, month, day, year] = match;
    const monthNum = parseInt(month, 10);
    const dayNum = parseInt(day, 10);
    const yearNum = parseInt(year, 10);

    if (monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) {
      return null;
    }

    const date = new Date(yearNum, monthNum - 1, dayNum);

    // Validate date is valid (e.g., 02/30/2023 is invalid)
    if (date.getMonth() !== monthNum - 1 || date.getDate() !== dayNum) {
      return null;
    }

    return date;
  };

  /**
   * Validate date against constraints
   */
  private validateDate = (date: Date): boolean => {
    const { minDate, maxDate } = this.props;

    if (minDate && date < minDate) return false;
    if (maxDate && date > maxDate) return false;

    return true;
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const inputValue = event.target.value;

    this.setState({ inputValue });

    // Parse and validate the input
    const parsedDate = this.parseDate(inputValue);
    const isValid = parsedDate ? this.validateDate(parsedDate) : false;

    this.setState({ isValid });

    if (onChange && isValid && parsedDate) {
      onChange(parsedDate);
    } else if (onChange && inputValue === '') {
      onChange(null);
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onFocus } = this.props;

    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur, onChange } = this.props;

    this.setState({ isFocused: false });

    // Validate on blur
    const parsedDate = this.parseDate(this.state.inputValue);
    const isValid = parsedDate ? this.validateDate(parsedDate) : this.state.inputValue === '';

    this.setState({ isValid });

    // Update with valid date or clear if invalid
    if (onChange) {
      if (isValid && parsedDate) {
        onChange(parsedDate);
      } else if (!isValid && this.state.inputValue !== '') {
        // Clear invalid input
        this.setState({ inputValue: '' });
        onChange(null);
      }
    }

    if (onBlur) {
      onBlur(event);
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
    this.setState({ isHovered: false });
  };

  /**
   * Handle picker trigger click
   */
  private handlePickerClick = (): void => {
    const { onPickerClick, disabled } = this.props;

    if (!disabled && onPickerClick) {
      onPickerClick();
    }

    // Focus the input when picker is clicked
    if (this.inputRef.current) {
      this.inputRef.current.focus();
    }
  };

  /**
   * Handle key down for accessibility
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    // Handle Enter and Space on picker trigger
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.handlePickerClick();
    }
  };

  /**
   * Get the CSS classes for the input container
   */
  private getContainerClasses = (): string => {
    const { className, hasError, disabled } = this.props;
    const { isFocused, isHovered } = this.state;

    const classes = ['date-input-container'];

    if (isFocused) classes.push('date-input-container--focused');
    if (isHovered && !disabled) classes.push('date-input-container--hovered');
    if (hasError || !this.state.isValid) classes.push('date-input-container--error');
    if (disabled) classes.push('date-input-container--disabled');
    if (className) classes.push(className);

    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the input container
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;
    const { isFocused, isHovered } = this.state;

    const sizeStyles = {
      sm: { height: '2rem', fontSize: '0.875rem' },
      md: { height: '2.5rem', fontSize: '1rem' },
      lg: { height: '3rem', fontSize: '1.125rem' }
    };

    const styles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      width: '100%',
      ...sizeStyles[size],
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.300')}` : '1px solid #d0d0d0',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };

    if (isFocused) {
      styles.borderColor = theme ? getColor(theme, 'primary.500') : '#2196f3';
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    } else if (isHovered) {
      styles.borderColor = theme ? getColor(theme, 'neutral.400') : '#b0b0b0';
    }

    if (this.props.hasError || !this.state.isValid) {
      styles.borderColor = theme ? getColor(theme, 'error.500') : '#f44336';
      if (isFocused) {
        styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'error.200') : '#ffcdd2'}`;
      }
    }

    if (this.props.disabled) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
      styles.borderColor = theme ? getColor(theme, 'neutral.200') : '#e0e0e0';
      styles.cursor = 'not-allowed';
      styles.opacity = '0.6';
    }

    return styles;
  };

  /**
   * Get the CSS styles for the input field
   */
  private getInputStyles = (): React.CSSProperties => {
    const { theme, size = 'md', showPickerTrigger } = this.props;

    const paddingStyles = {
      sm: { padding: '0.25rem 0.5rem' },
      md: { padding: '0.5rem 0.75rem' },
      lg: { padding: '0.75rem 1rem' }
    };

    const paddingRight = showPickerTrigger ? '2.5rem' : (paddingStyles[size] as any).paddingRight;

    return {
      flex: 1,
      border: 'none',
      outline: 'none',
      backgroundColor: 'transparent',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      fontSize: theme ? getTypography(theme, 'fontSize.md') : '1rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.normal') : '400',
      ...paddingStyles[size],
      paddingRight,
      cursor: this.props.disabled ? 'not-allowed' : 'text',
      opacity: this.props.disabled ? '0.6' : '1'
    };
  };

  /**
   * Get the CSS styles for the picker trigger
   */
  private getPickerTriggerStyles = (): React.CSSProperties => {
    const { theme, disabled } = this.props;
    const { isHovered } = this.state;

    const styles: React.CSSProperties = {
      position: 'absolute',
      right: '0.5rem',
      top: '50%',
      transform: 'translateY(-50%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '1.5rem',
      height: '1.5rem',
      border: 'none',
      backgroundColor: 'transparent',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      cursor: disabled ? 'not-allowed' : 'pointer',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };

    if (isHovered && !disabled) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
      styles.color = theme ? getColor(theme, 'text.primary') : '#1a1a1a';
    }

    if (disabled) {
      styles.opacity = '0.5';
      styles.cursor = 'not-allowed';
    }

    return styles;
  };

  /**
   * Get the CSS styles for error message
   */
  private getErrorMessageStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      marginTop: theme ? getSpacing(theme, 'xs') : '0.25rem',
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.normal') : '400',
      color: theme ? getColor(theme, 'error.600') : '#d32f2f',
      lineHeight: '1.4'
    };
  };

  /**
   * Get the accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, placeholder, required } = this.props;

    if (ariaLabel) return ariaLabel;

    let label = placeholder || 'Date';
    if (required) label += ' (required)';

    return label;
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const {
      value,
      placeholder,
      disabled,
      required,
      hasError,
      errorMessage,
      showPickerTrigger = true,
      pickerIcon,
      readOnly,
      testId,
      inputId
    } = this.props;
    const { inputValue, isValid } = this.state;

    const defaultPickerIcon = (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    );

    return (
      <div className={this.getContainerClasses()} style={this.getContainerStyles()}>
        <input
          ref={this.inputRef}
          id={inputId}
          type="text"
          value={inputValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          readOnly={readOnly}
          onChange={this.handleInputChange}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          aria-label={this.getAriaLabel()}
          aria-invalid={!isValid || hasError}
          aria-describedby={errorMessage ? `${inputId}-error` : undefined}
          style={this.getInputStyles()}
          data-testid={testId || 'date-input'}
        />

        {showPickerTrigger && !readOnly && (
          <button
            type="button"
            style={this.getPickerTriggerStyles()}
            onClick={this.handlePickerClick}
            onKeyDown={this.handleKeyDown}
            disabled={disabled}
            aria-label="Open date picker"
            title="Open date picker"
          >
            {pickerIcon || defaultPickerIcon}
          </button>
        )}

        {(hasError || !isValid) && errorMessage && (
          <div
            id={`${inputId}-error`}
            style={this.getErrorMessageStyles()}
            role="alert"
            aria-live="polite"
          >
            {errorMessage}
          </div>
        )}
      </div>
    );
  }
}

export default DateInput;
