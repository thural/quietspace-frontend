/**
 * CheckBox RSD Component
 *
 * React Strict DOM implementation of CheckBox component with comprehensive functionality.
 * Provides accessible checkbox with validation, analytics, and enterprise features.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React, { ChangeEvent, KeyboardEvent } from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ICheckBoxProps } from './interfaces/ICheckBox';
import { checkBoxStyles } from './CheckBox.rsd.styles';

/**
 * CheckBox RSD Component State
 */
interface ICheckBoxRsdState extends IBaseComponentState {
  checked: boolean;
  isFocused: boolean;
  mounted: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
}

/**
 * CheckBox RSD Component Props
 */
interface ICheckBoxRsdProps extends ICheckBoxProps {
  // Inherits all props from ICheckBoxProps
}

/**
 * CheckBox RSD Component
 * 
 * Multiplatform checkbox using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class CheckBox extends BaseClassComponent<ICheckBoxRsdProps, ICheckBoxRsdState> {
  static displayName = 'CheckBox';

  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: ICheckBoxRsdProps) {
    super(props);
  }

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ICheckBoxRsdState> {
    return {
      checked: false,
      isFocused: false,
      mounted: false,
      hasError: false,
      isValid: true,
      validationTriggered: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { onAnalytics, name } = this.props;

    this.setState({ mounted: true });

    if (onAnalytics) {
      onAnalytics('checkbox_mount', {
        timestamp: new Date(),
        checked: this.props.checked || false,
        value: this.props.value,
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateCheckbox(this.props.checked || false);
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ICheckBoxRsdProps): void {
    const { checked, onValidation, onAnalytics, name } = this.props;
    const { checked: prevChecked } = prevProps;

    // Validate when checked value changes
    if (checked !== prevChecked && onValidation) {
      this.validateCheckbox(checked || false);
    }

    // Track analytics when value changes
    if (checked !== prevChecked && onAnalytics) {
      onAnalytics('checkbox_change', {
        timestamp: new Date(),
        checked: checked || false,
        value: this.props.value,
        fieldName: name,
        action: 'value_change',
      });
    }
  }

  /**
   * Validate checkbox
   */
  private validateCheckbox = (checked: boolean): void => {
    const { onValidation, onFormChange, name } = this.props;

    if (onValidation) {
      const validation = onValidation(checked);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, checked);
      }
    }
  };

  /**
   * Handle change event
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const {
      onChange,
      onAnalytics,
      onFormChange,
      name,
      clickAnimation,
      preventDefault,
      stopPropagation
    } = this.props;
    const checked = event.target.checked;

    // Handle interaction config
    if (preventDefault) {
      event.preventDefault();
    }
    if (stopPropagation) {
      event.stopPropagation();
    }

    // Validate the new value
    this.validateCheckbox(checked);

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
      onAnalytics('checkbox_user_change', {
        timestamp: new Date(),
        checked,
        value: event.target.value,
        fieldName: name,
        action: 'user_change',
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, checked);
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (): void => {
    const { enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    this.setState({ isFocused: true });

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('checkbox_focus', {
          timestamp: new Date(),
          checked: this.props.checked || false,
          value: this.props.value,
          fieldName: name,
          action: 'focused',
        });
      }
    }

    // Call base handler if exists
    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    this.setState({ isFocused: false });

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('checkbox_blur', {
          timestamp: new Date(),
          checked: this.props.checked || false,
          value: this.props.value,
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    // Call base handler if exists
    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Handle key down event
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    const { onKeyDown, onAnalytics, name } = this.props;

    if (onKeyDown) {
      onKeyDown(event);
    }

    if (onAnalytics) {
      onAnalytics('checkbox_key_down', {
        timestamp: new Date(),
        checked: this.props.checked || false,
        value: this.props.value,
        fieldName: name,
        action: `key_${event.key}`,
      });
    }
  };

  /**
   * Animate click
   */
  private animateClick = (animation: string): void => {
    const element = this.inputRef.current;

    if (element) {
      element.classList.add(`checkbox--${animation}`);
      setTimeout(() => {
        element.classList.remove(`checkbox--${animation}`);
      }, 300);
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { size = 'md', disabled, error } = this.props;
    const { isFocused, hasError } = this.state;

    const baseStyles = checkBoxStyles.checkBoxContainer;
    const stateStyles = {
      ...(disabled && checkBoxStyles.checkBoxWrapperDisabled),
      ...((error || hasError) && checkBoxStyles.checkBoxVisualError),
      ...(isFocused && checkBoxStyles.checkBoxVisualFocused),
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
    const { size = 'md', disabled, error } = this.props;
    const { isFocused, hasError } = this.state;

    const baseStyles = checkBoxStyles.checkBoxWrapper;
    const stateStyles = {
      ...(disabled && checkBoxStyles.checkBoxWrapperDisabled),
      ...((error || hasError) && checkBoxStyles.checkBoxVisualError),
      ...(isFocused && checkBoxStyles.checkBoxVisualFocused),
    };

    return {
      ...baseStyles,
      ...stateStyles,
    };
  };

  /**
   * Get visual checkbox styles
   */
  private getVisualStyles = () => {
    const { size = 'md', disabled, error } = this.props;
    const { checked, hasError } = this.state;

    const baseStyles = checkBoxStyles.checkBoxVisual;
    const sizeStyles = size === 'xs' ? checkBoxStyles.checkBoxVisualXs :
      size === 'sm' ? checkBoxStyles.checkBoxVisualSm :
        size === 'lg' ? checkBoxStyles.checkBoxVisualLg :
          size === 'xl' ? checkBoxStyles.checkBoxVisualXl : {};
    const stateStyles = {
      ...(checked && checkBoxStyles.checkBoxVisualChecked),
      ...(disabled && checkBoxStyles.checkBoxVisualDisabled),
      ...((error || hasError) && checkBoxStyles.checkBoxVisualError),
    };

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get checkmark styles
   */
  private getCheckmarkStyles = () => {
    const { size = 'md' } = this.props;
    const { checked } = this.state;

    const baseStyles = checkBoxStyles.checkBoxCheckmark;
    const sizeStyles = size === 'xs' ? checkBoxStyles.checkBoxCheckmarkXs :
      size === 'sm' ? checkBoxStyles.checkBoxCheckmarkSm :
        size === 'lg' ? checkBoxStyles.checkBoxCheckmarkLg :
          size === 'xl' ? checkBoxStyles.checkBoxCheckmarkXl : {};
    const stateStyles = checked ? checkBoxStyles.checkBoxCheckmarkVisible : {};

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get label styles
   */
  private getLabelStyles = () => {
    const { size = 'md', disabled } = this.props;

    const baseStyles = checkBoxStyles.checkBoxLabel;
    const stateStyles = disabled ? { opacity: 0.6, cursor: 'not-allowed' } : {};
    const sizeStyles = size === 'xs' ? checkBoxStyles.checkBoxLabelXs :
      size === 'sm' ? checkBoxStyles.checkBoxLabelSm :
        size === 'lg' ? checkBoxStyles.checkBoxLabelLg :
          size === 'xl' ? checkBoxStyles.checkBoxLabelXl : {};

    return {
      ...baseStyles,
      ...stateStyles,
      ...sizeStyles,
    };
  };

  /**
   * Render checkbox input
   */
  private renderInput = (): React.ReactNode => {
    const { checked, disabled, value, testId } = this.props;

    return (
      <input
        ref={this.inputRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        value={value}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onKeyDown={this.handleKeyDown}
        style={checkBoxStyles.checkBoxInput}
        data-testid={testId}
        aria-checked={checked}
        aria-disabled={disabled}
        aria-invalid={this.props.error || this.state.hasError ? 'true' : 'false'}
      />
    );
  };

  /**
   * Render checkbox visual
   */
  private renderVisual = (): React.ReactNode => {
    const visualStyles = this.getVisualStyles();
    const checkmarkStyles = this.getCheckmarkStyles();

    return (
      <div style={visualStyles}>
        <div style={checkmarkStyles} />
      </div>
    );
  };

  /**
   * Render checkbox label
   */
  private renderLabel = (): React.ReactNode => {
    const { label } = this.props;

    if (!label) return null;

    const labelStyles = this.getLabelStyles();

    return (
      <span style={labelStyles}>
        {label}
      </span>
    );
  };

  /**
   * Render error message
   */
  private renderError = (): React.ReactNode => {
    const { errorMessage } = this.state;

    if (!errorMessage) return null;

    return (
      <div style={checkBoxStyles.checkBoxError}>
        {errorMessage}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div style={checkBoxStyles.checkBoxLoading} data-testid={testId}>
        <div style={checkBoxStyles.checkBoxLoadingPlaceholder} />
      </div>
    );
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ICheckBoxRsdState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    console.error('CheckBox component error:', error, errorInfo);
    this.setState({
      hasError: true,
    });
  }

  /**
   * Render error fallback
   */
  protected renderErrorFallback = (): React.ReactNode => {
    const { label, testId } = this.props;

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
        CheckBox Error: {label || 'Unknown'}
      </div>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError } = this.state;
    const {
      label,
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
          {this.renderVisual()}
          {this.renderLabel()}
        </div>
        {this.renderError()}

        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <div style={checkBoxStyles.checkBoxFocusIndicator} />
        )}

        {/* Accessibility Announcements */}
        <div
          style={checkBoxStyles.checkBoxSrOnly}
          role="status"
          aria-live="polite"
        >
          {this.state.hasError && this.state.errorMessage && `Error: ${this.state.errorMessage}`}
        </div>
      </div>
    );
  }
}

export default CheckBox;
