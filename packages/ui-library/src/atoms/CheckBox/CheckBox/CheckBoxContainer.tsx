/**
 * CheckBox Container Component
 * 
 * Enterprise container component that manages checkbox state and business logic.
 * Handles focus management, validation, and user interactions while keeping the
 * CheckBox component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import CheckBox, { ICheckBoxProps, CheckBoxSize } from './CheckBox';

/**
 * CheckBox Container Props Interface
 */
export interface ICheckBoxContainerProps extends Omit<ICheckBoxProps, 'mounted' | 'isFocused' | 'onFocus' | 'onBlur'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable focus management */
  enableFocusManagement?: boolean;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Validation handler */
  onValidation?: (checked: boolean) => { isValid: boolean; error?: string };
  /** Form integration handler */
  onFormChange?: (name: string, value: boolean) => void;
  /** Field name for form integration */
  name?: string;
}

/**
 * CheckBox Container State Interface
 */
export interface ICheckBoxContainerState {
  mounted: boolean;
  isFocused: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
}

/**
 * CheckBox Container Component
 * 
 * Enterprise container component that manages all checkbox business logic
 * including focus management, validation, and user interactions.
 */
export class CheckBoxContainer extends PureComponent<ICheckBoxContainerProps, ICheckBoxContainerState> {

  static defaultProps: Partial<ICheckBoxContainerProps> = {
    checked: false,
    size: 'md',
    disabled: false,
    error: false,
    enableFocusManagement: true,
    testId: 'checkbox-container',
    className: '',
  };

  constructor(props: ICheckBoxContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      isFocused: false,
      hasError: false,
      isValid: true,
      validationTriggered: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.validateCheckbox(this.props.checked || false);
  }

  /**
   * Component did update lifecycle
   * @param {ICheckBoxContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: ICheckBoxContainerProps): void {
    const { checked, onValidation } = this.props;
    const { checked: prevChecked } = prevProps;

    // Validate when checked value changes
    if (checked !== prevChecked && onValidation) {
      this.validateCheckbox(checked || false);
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
        hasError: !validation.isValid,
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
   * Handle change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onAnalytics, onFormChange, name } = this.props;
    const checked = event.target.checked;
    
    // Validate the new value
    this.validateCheckbox(checked);
    
    if (onChange) {
      onChange(event);
    }
    
    if (onAnalytics) {
      onAnalytics('checkbox_change', {
        timestamp: new Date(),
        checked,
        value: event.target.value,
        fieldName: name
      });
    }
    
    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, checked);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { enableFocusManagement, onAnalytics } = this.props;
    
    if (enableFocusManagement) {
      this.setState({ isFocused: true });
      
      if (onAnalytics) {
        onAnalytics('checkbox_focus', {
          timestamp: new Date(),
          fieldName: this.props.name
        });
      }
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics } = this.props;
    
    if (enableFocusManagement) {
      this.setState({ isFocused: false });
      
      if (onAnalytics) {
        onAnalytics('checkbox_blur', {
          timestamp: new Date(),
          fieldName: this.props.name
        });
      }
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
   * Focus the checkbox
   */
  public focus = (): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"] input`) as HTMLElement;
    
    if (element) {
      element.focus();
    }
  };

  /**
   * Blur the checkbox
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
    // This would typically be handled by parent component state
    // but we provide the method for external control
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
    const { hasError, errorMessage } = this.state;
    
    let accessibilityLabel = label || 'Checkbox';
    
    if (value) {
      accessibilityLabel += `, value: ${value}`;
    }
    
    if (hasError && errorMessage) {
      accessibilityLabel += `, error: ${errorMessage}`;
    }
    
    return accessibilityLabel;
  };

  /**
   * Render CheckBox container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableFocusManagement, onAnalytics, onValidation, onFormChange, name, ...checkboxProps } = this.props;
    const { mounted, isFocused, hasError, errorMessage } = this.state;

    if (!theme) {
      throw new Error('CheckBoxContainer component requires a theme prop');
    }

    return (
      <div className="checkbox-container-wrapper">
        <CheckBox
          {...checkboxProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          isFocused={isFocused}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onChange={this.handleChange}
          error={hasError || checkboxProps.error}
        />

        {/* Validation Error Display */}
        {hasError && errorMessage && (
          <div className="checkbox-error">
            <div className="error-message">
              {errorMessage}
            </div>
          </div>
        )}

        {/* Accessibility Announcements */}
        <div className="sr-only" role="status" aria-live="polite">
          {hasError && errorMessage && `Error: ${errorMessage}`}
        </div>

        {/* Focus Indicator */}
        {enableFocusManagement && isFocused && (
          <div className="focus-indicator">
            <span className="focus-badge">🎯 Focused</span>
          </div>
        )}
      </div>
    );
  }
}

export default CheckBoxContainer;
