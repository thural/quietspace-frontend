/**
 * Interactive CheckBox Component - Display + Interaction
 * 
 * Revolutionary atomic component with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IInteractiveCheckBoxProps, ICheckBoxAnalyticsData, ICheckBoxValidationResult } from './interfaces/ICheckBox.interactive';
import BaseCheckBox from './CheckBox.base';

/**
 * Interactive CheckBox Component - Single Responsibility: Interactive CheckBox Display
 * 
 * Extends BaseCheckBox with all interaction capabilities,
 * validation, analytics, and enterprise features.
 */
export class InteractiveCheckBox extends PureComponent<IInteractiveCheckBoxProps> {

  private analyticsData: ICheckBoxAnalyticsData | null = null;
  private validationState: ICheckBoxValidationResult | null = null;

  static defaultProps: Partial<IInteractiveCheckBoxProps> = {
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

  constructor(props: IInteractiveCheckBoxProps) {
    super(props);

    // Initialize analytics data
    this.analyticsData = {
      timestamp: new Date(),
      checked: props.checked || false,
      value: props.value,
      fieldName: props.name,
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    const { onAnalytics, name } = this.props;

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
  override componentDidUpdate(prevProps: IInteractiveCheckBoxProps): void {
    const { checked, onValidation, onAnalytics, name } = this.props;
    const { checked: prevChecked } = prevProps;

    // Validate when checked value changes
    if (checked !== prevChecked && onValidation) {
      this.validateCheckbox(checked || false);
    }

    // Track analytics when value changes
    if (checked !== prevChecked && onAnalytics) {
      const analyticsData: ICheckBoxAnalyticsData = {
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
      this.validationState = validation;

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, checked);
      }
    }
  };

  /**
   * Handle change with enterprise features
   */
  protected handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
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
      const analyticsData: ICheckBoxAnalyticsData = {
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
  protected handleFocus = (): void => {
    const { enableFocusManagement, onAnalytics, name, onFocus } = this.props;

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
  protected handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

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
  protected handleDoubleClick = (): void => {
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
  protected handleRightClick = (event: MouseEvent): void => {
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
  protected handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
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
  protected handleLongPress = (): void => {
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
    return this.props.isFocused || false;
  };

  /**
   * Get current validation state
   */
  public getValidationState = (): { isValid: boolean; hasError: boolean; errorMessage?: string } => {
    return this.validationState || {
      isValid: true,
      hasError: false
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
    return this.props.checked || false;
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
    this.validationState = {
      isValid: true,
      hasError: false,
      error: undefined
    };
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
   * Render component with enterprise features
   */
  override render(): ReactNode {
    const { enableFocusManagement, onValidation, ...baseProps } = this.props;
    const validationState = this.getValidationState();

    return (
      <div className="checkbox-interactive-container">
        <BaseCheckBox
          {...baseProps}
          onChange={this.handleChange}
          onFocus={baseProps.onFocus}
          onBlur={baseProps.onBlur}
          onDoubleClick={this.handleDoubleClick}
          onRightClick={this.handleRightClick}
          onKeyDown={this.handleKeyDown}
          onLongPress={this.handleLongPress}
        />

        {/* Validation Error Display */}
        {validationState.hasError && validationState.error && (
          <div className="checkbox-error">
            <div className="error-message">
              {validationState.error}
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
          {validationState.hasError && validationState.error && `Error: ${validationState.error}`}
        </div>
      </div>
    );
  }
}

export default InteractiveCheckBox;
