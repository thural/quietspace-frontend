/**
 * EnterpriseInput Container Component
 * 
 * Enterprise container component that manages input state and business logic.
 * Handles input validation, focus management, and user interactions while
 * keeping the EnterpriseInput component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps } from '../../types';
import EnterpriseInput, { IEnterpriseInputProps, InputState } from './EnterpriseInput';

/**
 * EnterpriseInput Container Props Interface
 */
export interface IEnterpriseInputContainerProps extends Omit<IEnterpriseInputProps, 'internalValue' | 'validationError' | 'isValid' | 'isFocused' | 'isHovered' | 'onContainerChange' | 'onContainerFocus' | 'onContainerBlur' | 'onContainerMouseEnter' | 'onContainerMouseLeave'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Initial value */
  value?: string | number;
}

/**
 * EnterpriseInput Container State Interface
 */
export interface IEnterpriseInputContainerState {
  internalValue: string | number;
  validationError: string | null;
  isValid: boolean;
  isFocused: boolean;
  isHovered: boolean;
}

/**
 * EnterpriseInput Container Component
 * 
 * Enterprise container component that manages all input business logic
 * including state management, validation, and user interactions.
 */
export class EnterpriseInputContainer extends PureComponent<IEnterpriseInputContainerProps, IEnterpriseInputContainerState> {
  
  private inputRef: RefObject<HTMLInputElement | null>;

  static defaultProps: Partial<IEnterpriseInputContainerProps> = {
    type: 'text',
    disabled: false,
    required: false,
    readOnly: false,
    autoFocus: false,
    hideLabel: false,
    showError: true,
    useTheme: true,
    size: 'md',
    variant: 'default',
    state: 'default',
    className: '',
    testId: 'enterprise-input',
  };

  constructor(props: IEnterpriseInputContainerProps) {
    super(props);
    
    this.inputRef = createRef<HTMLInputElement>();
    
    this.state = {
      internalValue: props.value || '',
      validationError: null,
      isValid: true,
      isFocused: false,
      isHovered: false,
    };
  }

  /**
   * Component did update lifecycle
   * @param {IEnterpriseInputContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IEnterpriseInputContainerProps): void {
    const { value } = this.props;
    const { value: prevValue } = prevProps;

    if (value !== prevValue && value !== this.state.internalValue) {
      this.setState({ internalValue: value || '' });
    }
  }

  /**
   * Validate value
   */
  private validateValue = (value: string | number): string | null => {
    const { required, minLength, maxLength, pattern, validator } = this.props;

    // Required validation
    if (required && (!value || value.toString().trim() === '')) {
      return 'This field is required';
    }

    // Min length validation
    if (minLength && value.toString().length < minLength) {
      return `Minimum length is ${minLength} characters`;
    }

    // Max length validation
    if (maxLength && value.toString().length > maxLength) {
      return `Maximum length is ${maxLength} characters`;
    }

    // Pattern validation
    if (pattern && !new RegExp(pattern).test(value.toString())) {
      return 'Invalid format';
    }

    // Custom validator
    if (validator) {
      return validator(value);
    }

    return null;
  };

  /**
   * Handle input change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onValueChange, type } = this.props;

    // For file inputs, pass the event directly to access files
    if (type === 'file') {
      // Update internal state for consistency
      this.setState({ internalValue: event.target.value });

      // Call external onChange handlers with the event for file inputs
      if (onChange) {
        if (typeof onChange === 'function' && onChange.length === 1) {
          // For file inputs, still pass the event to access files
          (onChange as React.ChangeEventHandler<HTMLInputElement>)(event);
        } else {
          (onChange as React.ChangeEventHandler<HTMLInputElement>)(event);
        }
      }

      // Call onValueChange if provided (pass filename as string)
      if (onValueChange && event.target.files && event.target.files.length > 0 && event.target.files[0]) {
        onValueChange(event.target.files[0].name);
      }
      return;
    }

    let value: string | number = event.target.value;

    // Convert to number if type is number
    if (type === 'number' && value !== '') {
      const numValue = parseFloat(value);
      value = isNaN(numValue) ? value : numValue;
    }

    // Update internal state
    this.setState({ internalValue: value });

    // Validate if validator is provided
    if (this.props.validator) {
      const error = this.validateValue(value);
      this.setState({
        validationError: error,
        isValid: !error
      });
    }

    // Call external onChange handlers
    if (onChange) {
      // Check if onChange is a React event handler or simple value function
      if (typeof onChange === 'function' && onChange.length === 1) {
        // Simple value function: (value: string | number) => void
        (onChange as (value: string | number) => void)(value);
      } else {
        // React event handler: React.ChangeEventHandler<HTMLInputElement>
        (onChange as React.ChangeEventHandler<HTMLInputElement>)(event);
      }
    }

    // Always call onValueChange if provided (simple value function)
    if (onValueChange) {
      onValueChange(value);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onFocus } = this.props;
    
    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur } = this.props;
    
    this.setState({ isFocused: false });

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
   * Public method to get current value
   */
  public getValue(): string | number {
    return this.state.internalValue;
  }

  /**
   * Public method to set value
   */
  public setValue(value: string | number): void {
    this.setState({ internalValue: value });
  }

  /**
   * Public method to validate
   */
  public validate(): boolean {
    const error = this.validateValue(this.state.internalValue);
    this.setState({ validationError: error, isValid: !error });
    return !error;
  }

  /**
   * Render EnterpriseInput container
   */
  override render(): ReactNode {
    const { theme, testId, value, onChange, onValueChange, onFocus, onBlur, ...inputProps } = this.props;
    const { internalValue, validationError, isValid, isFocused, isHovered } = this.state;

    if (!theme) {
      throw new Error('EnterpriseInputContainer component requires a theme prop');
    }

    return (
      <EnterpriseInput
        {...inputProps}
        theme={theme}
        testId={testId}
        internalValue={internalValue}
        validationError={validationError}
        isValid={isValid}
        isFocused={isFocused}
        isHovered={isHovered}
        onContainerChange={this.handleChange}
        onContainerFocus={this.handleFocus}
        onContainerBlur={this.handleBlur}
        onContainerMouseEnter={this.handleMouseEnter}
        onContainerMouseLeave={this.handleMouseLeave}
      />
    );
  }
}

export default EnterpriseInputContainer;
