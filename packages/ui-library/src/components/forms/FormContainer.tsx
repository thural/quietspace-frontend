/**
 * Form Container Component
 * 
 * Enterprise container component that manages form state and business logic.
 * Handles validation, submission, and all form operations while keeping
 * the Form component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { Form, IFormField, IFormValidationRule } from './Form';

/**
 * Form Container Props Interface
 */
export interface IFormContainerProps {
  /** Form fields configuration */
  fields: IFormField[];
  /** Initial values */
  initialValues?: Record<string, any>;
  /** Form layout */
  layout?: 'vertical' | 'horizontal' | 'inline';
  /** Form size */
  size?: 'small' | 'medium' | 'large';
  /** Submit button text */
  submitText?: string;
  /** Reset button text */
  resetText?: string;
  /** Show reset button */
  showReset?: boolean;
  /** Show submit button */
  showSubmit?: boolean;
  /** Form validation mode */
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit';
  /** Form CSS class */
  className?: string;
  /** Submit handler */
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;
  /** Reset handler */
  onReset?: (values: Record<string, any>) => void;
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Form Container State Interface
 */
export interface IFormContainerState {
  values: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  dirty: Record<string, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
}

/**
 * Form Container Component
 * 
 * Enterprise container component that manages all form business logic
 * including validation, state management, and user interactions.
 */
export class FormContainer extends PureComponent<IFormContainerProps, IFormContainerState> {
  static defaultProps: Partial<IFormContainerProps> = {
    layout: 'vertical',
    size: 'medium',
    submitText: 'Submit',
    resetText: 'Reset',
    showReset: false,
    showSubmit: true,
    validationMode: 'onChange',
  };

  constructor(props: IFormContainerProps) {
    super(props);

    // Initialize form state
    const initialValues = props.initialValues || {};
    const values: Record<string, any> = {};
    const errors: Record<string, string> = {};
    const touched: Record<string, boolean> = {};
    const dirty: Record<string, boolean> = {};

    props.fields.forEach(field => {
      values[field.name] = initialValues[field.name] || field.defaultValue || '';
      errors[field.name] = '';
      touched[field.name] = false;
      dirty[field.name] = false;
    });

    this.state = {
      values,
      errors,
      touched,
      dirty,
      isSubmitting: false,
      isValid: this.validateForm(values),
    };
  }

  /**
   * Validate single field
   */
  private validateField = (field: IFormField, value: any): string => {
    if (!field.rules || field.rules.length === 0) {
      return '';
    }

    for (const rule of field.rules) {
      if (rule.required && (!value || value === '')) {
        return rule.message;
      }

      if (value !== '' && value !== null && value !== undefined) {
        const result = rule.validate(value);
        if (result !== true) {
          return typeof result === 'string' ? result : rule.message;
        }
      }
    }

    return '';
  };

  /**
   * Validate entire form
   */
  private validateForm = (values: Record<string, any>): boolean => {
    const errors: Record<string, string> = {};
    let isValid = true;

    this.props.fields.forEach(field => {
      const error = this.validateField(field, values[field.name]);
      errors[field.name] = error;
      if (error) {
        isValid = false;
      }
    });

    return isValid;
  };

  /**
   * Handle field value change
   */
  private handleFieldChange = (fieldName: string, value: any) => {
    const { fields, validationMode } = this.props;
    const field = fields.find(f => f.name === fieldName);

    if (!field) return;

    const newValues = { ...this.state.values, [fieldName]: value };
    const newDirty = { ...this.state.dirty, [fieldName]: true };
    const newErrors = { ...this.state.errors };

    // Validate field if validation mode is onChange
    if (validationMode === 'onChange') {
      newErrors[fieldName] = this.validateField(field, value);
    }

    this.setState({
      values: newValues,
      dirty: newDirty,
      errors: newErrors,
      isValid: this.validateForm(newValues),
    });
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (fieldName: string) => {
    const { fields, validationMode } = this.props;
    const field = fields.find(f => f.name === fieldName);

    if (!field) return;

    const newTouched = { ...this.state.touched, [fieldName]: true };
    const newErrors = { ...this.state.errors };

    // Validate field if validation mode is onBlur or onSubmit
    if (validationMode === 'onBlur' || validationMode === 'onSubmit') {
      newErrors[fieldName] = this.validateField(field, this.state.values[fieldName]);
    }

    this.setState({
      touched: newTouched,
      errors: newErrors,
      isValid: this.validateForm(this.state.values),
    });
  };

  /**
   * Handle form submission
   */
  private handleSubmit = async (values: Record<string, any>) => {
    const { validationMode, onSubmit } = this.props;

    // Validate all fields if validation mode is onSubmit
    if (validationMode === 'onSubmit') {
      const isValid = this.validateForm(values);
      if (!isValid) {
        return;
      }
    }

    this.setState({ isSubmitting: true });

    try {
      if (onSubmit) {
        await onSubmit(values);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      this.setState({ isSubmitting: false });
    }
  };

  /**
   * Handle form reset
   */
  private handleReset = (values: Record<string, any>) => {
    const { onReset } = this.props;

    const resetValues: Record<string, any> = {};
    const resetErrors: Record<string, string> = {};
    const resetTouched: Record<string, boolean> = {};
    const resetDirty: Record<string, boolean> = {};

    this.props.fields.forEach(field => {
      resetValues[field.name] = values[field.name] || field.defaultValue || '';
      resetErrors[field.name] = '';
      resetTouched[field.name] = false;
      resetDirty[field.name] = false;
    });

    this.setState({
      values: resetValues,
      errors: resetErrors,
      touched: resetTouched,
      dirty: resetDirty,
      isValid: this.validateForm(resetValues),
    });

    if (onReset) {
      onReset(resetValues);
    }
  };

  /**
   * Render form container
   */
  override render(): ReactNode {
    const { theme, testId, initialValues, ...formProps } = this.props;

    if (!theme) {
      throw new Error('FormContainer component requires a theme prop');
    }

    return (
      <div data-testid={testId}>
        <Form
          {...formProps}
          theme={theme}
          values={this.state.values}
          errors={this.state.errors}
          touched={this.state.touched}
          dirty={this.state.dirty}
          isSubmitting={this.state.isSubmitting}
          isValid={this.state.isValid}
          onFieldChange={this.handleFieldChange}
          onFieldBlur={this.handleFieldBlur}
          onSubmit={this.handleSubmit}
          onReset={this.handleReset}
          initialValues={initialValues}
        />
      </div>
    );
  }
}

export default FormContainer;
