/**
 * Select RSD Component
 *
 * React Strict DOM implementation of Select component with comprehensive functionality.
 * Provides accessible select dropdown with validation, analytics, and enterprise features.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React, { ChangeEvent, FocusEvent } from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ISelectProps, ISelectOption } from './interfaces/ISelect';
import { selectStyles } from './Select.rsd.styles';

/**
 * Select RSD Component State
 */
interface ISelectRsdState extends IBaseComponentState {
  value: string;
  isFocused: boolean;
  isOpen: boolean;
  mounted: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  touched: boolean;
}

/**
 * Select RSD Component Props
 */
interface ISelectRsdProps extends ISelectProps {
  // Inherits all props from ISelectProps
}

/**
 * Select RSD Component
 * 
 * Multiplatform select using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Select extends BaseClassComponent<ISelectRsdProps, ISelectRsdState> {
  static displayName = 'Select';

  private selectRef = React.createRef<HTMLSelectElement>();
  private dropdownRef = React.createRef<HTMLDivElement>();

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISelectRsdState> {
    return {
      value: '',
      isFocused: false,
      isOpen: false,
      mounted: false,
      hasError: false,
      isValid: true,
      validationTriggered: false,
      touched: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { onAnalytics, name } = this.props;

    this.setState({ mounted: true });

    if (onAnalytics) {
      onAnalytics('select_mount', {
        timestamp: new Date(),
        value: this.props.value || this.props.defaultValue || '',
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateSelect(this.props.value || this.props.defaultValue || '');
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ISelectRsdProps): void {
    const { value, onValidation, onAnalytics, name } = this.props;
    const { value: prevValue } = prevProps;

    // Validate when value changes
    if (value !== prevValue && onValidation) {
      this.validateSelect(value || '');
    }

    // Track analytics when value changes
    if (value !== prevValue && onAnalytics) {
      onAnalytics('select_change', {
        timestamp: new Date(),
        value: value || '',
        fieldName: name,
        action: 'value_change',
      });
    }
  }

  /**
   * Validate select
   */
  private validateSelect = (value: string): void => {
    const { onValidation, onFormChange, name, required } = this.props;

    if (onValidation) {
      const validation = onValidation(value);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, value);
      }
    } else if (required && !value) {
      // Basic required validation
      this.setState({
        isValid: false,
        hasError: true,
        errorMessage: 'This field is required',
        validationTriggered: true,
      });
    }
  };

  /**
   * Handle change event
   */
  private handleChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    const { onChange, onAnalytics, onFormChange, name, clickAnimation, preventDefault, stopPropagation } = this.props;
    const value = event.target.value;

    // Handle interaction config
    if (preventDefault) {
      event.preventDefault();
    }
    if (stopPropagation) {
      event.stopPropagation();
    }

    // Validate the new value
    this.validateSelect(value);
    this.setState({ value, touched: true });

    // Handle click animation
    if (clickAnimation && clickAnimation !== 'none') {
      this.animateClick(clickAnimation);
    }

    // Call base handler
    if (onChange) {
      onChange(event);
    }

    // Analytics tracking
    if (onAnalytics) {
      onAnalytics('select_user_change', {
        timestamp: new Date(),
        value,
        fieldName: name,
        action: 'user_change',
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, value);
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: FocusEvent<HTMLSelectElement>): void => {
    const { enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    this.setState({ isFocused: true });

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('select_focus', {
          timestamp: new Date(),
          value: this.props.value || this.props.defaultValue || '',
          fieldName: name,
          action: 'focused',
        });
      }
    }

    // Call base handler if exists
    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: FocusEvent<HTMLSelectElement>): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    this.setState({ isFocused: false });

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('select_blur', {
          timestamp: new Date(),
          value: this.props.value || this.props.defaultValue || '',
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    // Call base handler if exists
    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Handle dropdown toggle
   */
  private handleDropdownToggle = (): void => {
    this.setState(prevState => ({ isOpen: !prevState.isOpen }));
  };

  /**
   * Handle option click
   */
  private handleOptionClick = (option: ISelectOption): void => {
    if (option.disabled) return;

    this.setState({ value: option.value, isOpen: false, touched: true });
    this.validateSelect(option.value);

    // Create synthetic change event
    const syntheticEvent = {
      target: { value: option.value }
    } as ChangeEvent<HTMLSelectElement>;

    if (this.props.onChange) {
      this.props.onChange(syntheticEvent);
    }
  };

  /**
   * Animate click
   */
  private animateClick = (animation: string): void => {
    const element = this.selectRef.current;

    if (element) {
      element.classList.add(`select--${animation}`);
      setTimeout(() => {
        element.classList.remove(`select--${animation}`);
      }, 300);
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled, error } = this.props;
    const { hasError } = this.state;

    const baseStyles = selectStyles.selectContainer;
    const stateStyles = {
      ...(disabled && { opacity: 0.6, pointerEvents: 'none' }),
      ...((error || hasError) && {}),
    };

    return {
      ...baseStyles,
      ...stateStyles,
    };
  };

  /**
   * Get wrapper styles
   */
  private getWrapperStyles = () => {
    const { disabled, error } = this.props;
    const { hasError } = this.state;

    const baseStyles = selectStyles.selectWrapper;
    const stateStyles = {
      ...(disabled && { opacity: 0.6, pointerEvents: 'none' }),
      ...((error || hasError) && {}),
    };

    return {
      ...baseStyles,
      ...stateStyles,
    };
  };

  /**
   * Get input styles
   */
  private getInputStyles = () => {
    const { size = 'md', disabled, error } = this.props;
    const { isFocused, hasError } = this.state;

    const baseStyles = selectStyles.selectInput;
    const sizeStyles = size === 'xs' ? selectStyles.selectInputXs :
                     size === 'sm' ? selectStyles.selectInputSm :
                     size === 'lg' ? selectStyles.selectInputLg :
                     size === 'xl' ? selectStyles.selectInputXl : {};
    const stateStyles = {
      ...(isFocused && selectStyles.selectInputFocused),
      ...(disabled && selectStyles.selectInputDisabled),
      ...((error || hasError) && selectStyles.selectInputError),
    };

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get arrow styles
   */
  private getArrowStyles = () => {
    const { size = 'md', disabled } = this.props;
    const { isOpen } = this.state;

    const baseStyles = selectStyles.selectArrow;
    const sizeStyles = size === 'xs' ? selectStyles.selectArrowXs :
                     size === 'sm' ? selectStyles.selectArrowSm :
                     size === 'lg' ? selectStyles.selectArrowLg :
                     size === 'xl' ? selectStyles.selectArrowXl : {};
    const stateStyles = {
      ...(disabled && selectStyles.selectArrowDisabled),
      ...(isOpen && selectStyles.selectArrowOpen),
    };

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get dropdown styles
   */
  private getDropdownStyles = () => {
    const { isOpen } = this.state;

    const baseStyles = selectStyles.selectDropdown;
    const stateStyles = isOpen ? selectStyles.selectDropdownOpen : {};

    return {
      ...baseStyles,
      ...stateStyles,
    };
  };

  /**
   * Get option styles
   */
  private getOptionStyles = (option: ISelectOption): any => {
    const { value } = this.state;

    const baseStyles = selectStyles.selectOption;
    const stateStyles = {
      ...(option.disabled && selectStyles.selectOptionDisabled),
      ...(value === option.value && selectStyles.selectOptionSelected),
    };

    return {
      ...baseStyles,
      ...stateStyles,
    };
  };

  /**
   * Get helper text styles
   */
  private getHelperTextStyles = () => {
    const { error, helperText } = this.props;
    const { hasError, errorMessage } = this.state;

    const baseStyles = selectStyles.selectHelperText;
    const stateStyles = {
      ...((error || hasError) && selectStyles.selectHelperTextError),
    };

    return {
      ...baseStyles,
      ...stateStyles,
    };
  };

  /**
   * Render select input
   */
  private renderInput = (): React.ReactNode => {
    const { value, disabled, options, placeholder, testId, required } = this.props;

    return (
      <select
        ref={this.selectRef}
        value={this.state.value || value || ''}
        disabled={disabled}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        style={this.getInputStyles()}
        data-testid={testId}
        aria-required={required}
        aria-invalid={this.props.error || this.state.hasError ? 'true' : 'false'}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    );
  };

  /**
   * Render select arrow
   */
  private renderArrow = (): React.ReactNode => {
    const arrowStyles = this.getArrowStyles();

    return (
      <div style={arrowStyles} />
    );
  };

  /**
   * Render dropdown options
   */
  private renderDropdown = (): React.ReactNode => {
    const { options } = this.props;
    const { isOpen } = this.state;

    if (!isOpen) return null;

    const dropdownStyles = this.getDropdownStyles();

    return (
      <div ref={this.dropdownRef} style={dropdownStyles}>
        {options.map((option) => (
          <div
            key={option.value}
            style={this.getOptionStyles(option)}
            onClick={() => this.handleOptionClick(option)}
            onMouseEnter={(e) => {
              if (!option.disabled) {
                e.currentTarget.style.backgroundColor = '#f8f9fa';
              }
            }}
            onMouseLeave={(e) => {
              if (!option.disabled && this.state.value !== option.value) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            {option.label}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render helper text
   */
  private renderHelperText = (): React.ReactNode => {
    const { helperText } = this.props;
    const { errorMessage } = this.state;

    const text = errorMessage || helperText;
    if (!text) return null;

    const helperTextStyles = this.getHelperTextStyles();

    return (
      <div style={helperTextStyles}>
        {text}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div style={selectStyles.selectLoading} data-testid={testId}>
        <div style={selectStyles.selectLoadingPlaceholder} />
      </div>
    );
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISelectRsdState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    console.error('Select component error:', error, errorInfo);
    this.setState({
      hasError: true,
    });
  }

  /**
   * Render error fallback
   */
  protected renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div
        style={{
          padding: '8px',
          border: '1px solid #dc3545',
          borderRadius: '4px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          fontSize: '12px',
        }}
        data-testid={testId}
      >
        Select Error
      </div>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError } = this.state;
    const { 
      className, 
      testId, 
      style,
      enableFocusManagement 
    } = this.props;

    if (hasError) {
      return this.renderErrorFallback();
    }

    const { mounted } = this.state;

    if (!mounted) {
      return this.renderLoading();
    }

    const containerStyles = this.getContainerStyles();
    const wrapperStyles = this.getWrapperStyles();

    return (
      <div 
        style={{ ...containerStyles, ...style }}
        className={className}
        data-testid={testId}
      >
        <div style={wrapperStyles}>
          {this.renderInput()}
          {this.renderArrow()}
        </div>
        {this.renderDropdown()}
        {this.renderHelperText()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <div style={selectStyles.selectFocusIndicator} />
        )}
        
        {/* Accessibility Announcements */}
        <div 
          style={selectStyles.selectSrOnly} 
          role="status" 
          aria-live="polite"
        >
          {this.state.hasError && this.state.errorMessage && `Error: ${this.state.errorMessage}`}
        </div>
      </div>
    );
  }
}

export default Select;
