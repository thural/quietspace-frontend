import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICheckBoxProps, ICheckBoxState } from './interfaces/ICheckBox';

/**
 * Unified CheckBox Component - Complete Functionality
 * 
 * Revolutionary atomic component with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

/**
 * Unified CheckBox Component - Complete Functionality
 * 
 * Combines all atomic interface capabilities with conflict resolution
 * providing the complete CheckBox functionality in a single component.
 */
export class CheckBox extends PureComponent<ICheckBoxProps, ICheckBoxState> {

  private analyticsData: {
    timestamp: Date;
    checked: boolean;
    value?: string;
    fieldName?: string;
    action?: string;
  } | null = null;

  static defaultProps: Partial<ICheckBoxProps> = {
    checked: false,
    checkBoxSize: 'md',
    disabled: false,
    error: false,
    mounted: true,
    isFocused: false,
    enableFocusManagement: true,
    clickAnimation: 'none',
    preventDefault: false,
    stopPropagation: false,
  };

  constructor(props: ICheckBoxProps) {
    super(props);

    // Initialize analytics data
    this.analyticsData = {
      timestamp: new Date(),
      checked: props.checked || false,
      value: props.value,
      fieldName: props.name,
    };

    this.state = {
      checked: props.checked || false,
      isFocused: false,
      mounted: false,
      hasError: false,
      errorMessage: undefined,
      isValid: true,
      validationTriggered: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    const { onAnalytics, name } = this.props;

    this.setState({ mounted: true });

    if (onAnalytics) {
      onAnalytics('checkbox_mount', {
        ...this.analyticsData!,
        fieldName: name,
        action: 'mounted'
      });
    }

    this.validateCheckbox(this.props.checked || false);
  }

  /**
   * Component did update lifecycle
   */
  override componentDidUpdate(prevProps: ICheckBoxProps): void {
    const { checked, onValidation, onAnalytics, name } = this.props;
    const { checked: prevChecked } = prevProps;

    // Validate when checked value changes
    if (checked !== prevChecked && onValidation) {
      this.validateCheckbox(checked || false);
    }

    // Track analytics when value changes
    if (checked !== prevChecked && onAnalytics) {
      const analyticsData = {
        timestamp: new Date(),
        checked: checked || false,
        value: this.props.value,
        fieldName: name,
        action: 'value_change'
      };

      onAnalytics('checkbox_change', analyticsData);
      this.analyticsData = analyticsData;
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
        validationTriggered: true
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, checked);
      }
    }
  };

  /**
   * Handle change with enterprise features
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onAnalytics, onFormChange, name, clickAnimation, preventDefault, stopPropagation } = this.props;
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
      const analyticsData = {
        timestamp: new Date(),
        checked,
        value: event.target.value,
        fieldName: name,
        action: 'user_change'
      };

      onAnalytics('checkbox_user_change', analyticsData);
      this.analyticsData = analyticsData;
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, checked);
    }
  };

  /**
   * Handle focus with enterprise features
   */
  private handleFocus = (): void => {
    const { enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    this.setState({ isFocused: true });

    if (enableFocusManagement) {
      // Focus management logic
      this.showFocusIndicator();

      if (onAnalytics) {
        onAnalytics('checkbox_focus', {
          timestamp: new Date(),
          checked: this.props.checked || false,
          value: this.props.value,
          fieldName: name,
          action: 'focused'
        });
      }
    }

    // Call base handler if exists
    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur with enterprise features
   */
  private handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    this.setState({ isFocused: false });

    if (enableFocusManagement) {
      // Focus management logic
      this.hideFocusIndicator();

      if (onAnalytics) {
        onAnalytics('checkbox_blur', {
          timestamp: new Date(),
          checked: this.props.checked || false,
          value: this.props.value,
          fieldName: name,
          action: 'blurred'
        });
      }
    }

    // Call base handler if exists
    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Handle double click
   */
  private handleDoubleClick = (): void => {
    const { onDoubleClick, onAnalytics, name } = this.props;

    if (onDoubleClick) {
      onDoubleClick();
    }

    if (onAnalytics) {
      onAnalytics('checkbox_double_click', {
        timestamp: new Date(),
        checked: this.props.checked || false,
        value: this.props.value,
        fieldName: name,
        action: 'double_clicked'
      });
    }
  };

  /**
   * Handle right click
   */
  private handleRightClick = (event: MouseEvent): void => {
    const { onRightClick, onAnalytics, name } = this.props;

    if (onRightClick) {
      onRightClick(event);
    }

    if (onAnalytics) {
      onAnalytics('checkbox_right_click', {
        timestamp: new Date(),
        checked: this.props.checked || false,
        value: this.props.value,
        fieldName: name,
        action: 'right_clicked'
      });
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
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
        action: `key_${event.key}`
      });
    }
  };

  /**
   * Handle long press
   */
  private handleLongPress = (): void => {
    const { onLongPress, onAnalytics, name } = this.props;

    if (onLongPress) {
      onLongPress();
    }

    if (onAnalytics) {
      onAnalytics('checkbox_long_press', {
        timestamp: new Date(),
        checked: this.props.checked || false,
        value: this.props.value,
        fieldName: name,
        action: 'long_pressed'
      });
    }
  };

  /**
   * Animate click
   */
  private animateClick = (animation: string): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"] input`);

    if (element) {
      element.classList.add(`checkbox--${animation}`);
      setTimeout(() => {
        element.classList.remove(`checkbox--${animation}`);
      }, 300);
    }
  };

  /**
   * Show focus indicator
   */
  private showFocusIndicator = (): void => {
    const wrapper = document.querySelector(`[data-testid="${this.props.testId}"] .checkbox-wrapper`);

    if (wrapper) {
      wrapper.classList.add('checkbox-wrapper--focused');
    }
  };

  /**
   * Hide focus indicator
   */
  private hideFocusIndicator = (): void => {
    const wrapper = document.querySelector(`[data-testid="${this.props.testId}"] .checkbox-wrapper`);

    if (wrapper) {
      wrapper.classList.remove('checkbox-wrapper--focused');
    }
  };

  /**
   * Get current focus state
   */
  public getFocusState = (): boolean => {
    return this.state.isFocused;
  };

  /**
   * Get current validation state
   */
  public getValidationState = (): { isValid: boolean; hasError: boolean; errorMessage?: string } => {
    return {
      isValid: this.state.isValid,
      hasError: this.state.hasError,
      errorMessage: this.state.errorMessage
    };
  };

  /**
   * Focus checkbox
   */
  public focus = (): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"] input`) as HTMLElement;

    if (element) {
      element.focus();
    }
  };

  /**
   * Blur checkbox
   */
  public blur = (): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"] input`) as HTMLElement;

    if (element) {
      element.blur();
    }
  };

  /**
   * Get checkbox value
   */
  public getValue = (): boolean => {
    return this.state.checked;
  };

  /**
   * Set checkbox value
   */
  public setValue = (checked: boolean): void => {
    if (this.props.onChange) {
      const syntheticEvent = {
        target: { checked, value: this.props.value || '' }
      } as ChangeEvent<HTMLInputElement>;
      this.handleChange(syntheticEvent);
    }
  };

  /**
   * Reset checkbox
   */
  public reset = (): void => {
    this.setValue(false);
    this.setState({
      hasError: false,
      errorMessage: undefined,
      isValid: true,
      validationTriggered: false
    });
  };

  /**
   * Get accessibility label
   */
  public getAccessibilityLabel = (): string => {
    const { label, value } = this.props;
    const validationState = this.getValidationState();

    let accessibilityLabel = label || 'Checkbox';

    if (value) {
      accessibilityLabel += `, value: ${value}`;
    }

    if (validationState.hasError && validationState.errorMessage) {
      accessibilityLabel += `, error: ${validationState.errorMessage}`;
    }

    return accessibilityLabel;
  };

  /**
   * Render checkbox input
   */
  private renderInput = (): ReactNode => {
    const { theme, disabled, error, checkBoxSize = 'md', value, testId } = this.props;

    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }

    return (
      <input
        type="checkbox"
        className={this.getInputStyles()}
        checked={this.state.checked}
        disabled={disabled}
        value={value}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        data-testid={testId}
        aria-checked={this.state.checked}
        aria-disabled={disabled}
        aria-invalid={error || this.state.hasError}
      />
    );
  };

  /**
   * Render checkbox label
   */
  private renderLabel = (): ReactNode => {
    const { theme, label, checkBoxSize = 'md', disabled } = this.props;

    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }

    if (!label) {
      return null;
    }

    return (
      <label className={this.getLabelStyles()}>
        {label}
      </label>
    );
  };

  /**
   * Get input styles
   */
  private getInputStyles = (): string => {
    const { theme, disabled, error, checkBoxSize = 'md', styleConfig } = this.props;
    const { hasError } = this.state;

    const size = checkBoxSize || styleConfig?.size || 'md';
    const isDisabled = disabled || styleConfig?.disabled;
    const hasStyleError = error || styleConfig?.error;
    const isChecked = this.state.checked || styleConfig?.checked;

    return cx(
      'checkbox-input',
      `checkbox-input--${size}`,
      {
        'checkbox-input--disabled': isDisabled,
        'checkbox-input--error': hasStyleError || hasError,
        'checkbox-input--checked': isChecked,
      }
    );
  };

  /**
   * Get label styles
   */
  private getLabelStyles = (): string => {
    const { theme, checkBoxSize = 'md', disabled, styleConfig } = this.props;

    const size = checkBoxSize || styleConfig?.size || 'md';
    const isDisabled = disabled || styleConfig?.disabled;

    return cx(
      'checkbox-label',
      `checkbox-label--${size}`,
      {
        'checkbox-label--disabled': isDisabled,
      }
    );
  };

  /**
   * Get wrapper styles
   */
  private getWrapperStyles = (): string => {
    const { theme, checkBoxSize = 'md', disabled, error, styleConfig, className } = this.props;
    const { isFocused, hasError } = this.state;

    const size = checkBoxSize || styleConfig?.size || 'md';
    const isDisabled = disabled || styleConfig?.disabled;
    const hasStyleError = error || styleConfig?.error;
    const isChecked = this.state.checked || styleConfig?.checked;

    return cx(
      'checkbox-wrapper',
      `checkbox-wrapper--${size}`,
      {
        'checkbox-wrapper--disabled': isDisabled,
        'checkbox-wrapper--error': hasStyleError || hasError,
        'checkbox-wrapper--checked': isChecked,
        'checkbox-wrapper--focused': isFocused,
      },
      className
    );
  };

  /**
   * Render component with enterprise features
   */
  override render(): ReactNode {
    const {
      checked = false,
      onChange,
      label,
      checkBoxSize = 'md',
      disabled = false,
      error = false,
      value,
      className,
      testId,
      theme,
      enableFocusManagement,
      onValidation,
      styleConfig,
      ...restProps
    } = this.props;

    const { mounted, hasError, errorMessage } = this.state;

    if (!mounted) {
      return (
        <div className={cx('checkbox-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }

    return (
      <div className="checkbox-unified-container">
        <div className={this.getWrapperStyles()}>
          <div className="checkbox-content">
            {this.renderInput()}
            {this.renderLabel()}
          </div>
        </div>

        {/* Validation Error Display */}
        {hasError && errorMessage && (
          <div className="checkbox-error">
            <div className="error-message">
              {errorMessage}
            </div>
          </div>
        )}

        {/* Focus Indicator */}
        {enableFocusManagement && this.getFocusState() && (
          <div className="focus-indicator">
            <span className="focus-badge">🎯 Focused</span>
          </div>
        )}

        {/* Accessibility Announcements */}
        <div className="sr-only" role="status" aria-live="polite">
          {hasError && errorMessage && `Error: ${errorMessage}`}
        </div>

        {/* Additional Props */}
        {...restProps}
      </div>
    );
  }
}

export default CheckBox;
