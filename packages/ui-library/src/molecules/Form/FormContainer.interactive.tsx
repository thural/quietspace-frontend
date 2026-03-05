/**
 * Interactive FormContainer Component
 * 
 * Revolutionary atomic component with single responsibility for interactive form layout.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveFormContainerProps, FormData, FormFieldValidation } from './interfaces/IFormContainer.interactive';

/**
 * Interactive FormContainer Component State
 */
interface IInteractiveFormContainerState extends IBaseComponentState {
  /** Current form values */
  values?: FormData;

  /** Form validation errors */
  errors?: Record<string, string[]>;

  /** Form validation status */
  isValid?: boolean;

  /** Form submitting state */
  submitting?: boolean;

  /** Form touched fields */
  touchedFields?: Set<string>;

  /** Form dirty fields */
  dirtyFields?: Set<string>;
}

/**
 * Interactive FormContainer Component - Single Responsibility: Interactive Form Layout
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (values, errors, isValid, submitting, touchedFields, dirtyFields)
 * - Has side effects (event handling, validation, submission, reset)
 * - Follows proper base class component decision logic
 */
export class InteractiveFormContainer extends BaseClassComponent<IInteractiveFormContainerProps, IInteractiveFormContainerState> {
  static displayName = 'InteractiveFormContainer';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveFormContainerState> {
    return {
      values: this.props.initialValues || {},
      errors: {},
      isValid: true,
      submitting: false,
      touchedFields: new Set(),
      dirtyFields: new Set(),
    };
  }

  /**
   * Validate a single field
   */
  private validateField = (name: string, value: any): string[] => {
    const { validations = [] } = this.props;
    const fieldValidation = validations.find(v => v.name === name);

    if (!fieldValidation || !fieldValidation.rules) return [];

    const errors: string[] = [];

    for (const rule of fieldValidation.rules) {
      if (rule.required && (value === undefined || value === null || value === '')) {
        errors.push(rule.message || `${name} is required`);
        continue;
      }

      if (rule.min && typeof value === 'string' && value.length < rule.min) {
        errors.push(rule.message || `${name} must be at least ${rule.min} characters`);
      }

      if (rule.max && typeof value === 'string' && value.length > rule.max) {
        errors.push(rule.message || `${name} must not exceed ${rule.max} characters`);
      }

      if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
        errors.push(rule.message || `${name} format is invalid`);
      }

      if (rule.validator) {
        const result = rule.validator(value);
        if (result === false) {
          errors.push(`${name} is invalid`);
        } else if (typeof result === 'string') {
          errors.push(result);
        }
      }
    }

    return errors;
  };

  /**
   * Validate all form fields
   */
  private validateForm = (): { isValid: boolean; errors: Record<string, string[]> } => {
    const { values = {} } = this.state;
    const { validations = [] } = this.props;
    const errors: Record<string, string[]> = {};
    let isValid = true;

    for (const validation of validations) {
      const fieldErrors = this.validateField(validation.name, values[validation.name]);
      if (fieldErrors.length > 0) {
        errors[validation.name] = fieldErrors;
        isValid = false;
      }
    }

    return { isValid, errors };
  };

  /**
   * Handle field value change
   */
  private handleFieldChange = (name: string, value: any) => {
    const { values = {}, touchedFields = new Set(), dirtyFields = new Set() } = this.state;
    const { validateOnChange = true, onValuesChange, onFieldsChange } = this.props;

    const newValues = { ...values, [name]: value };
    const newTouchedFields = new Set(touchedFields).add(name);
    const newDirtyFields = new Set(dirtyFields).add(name);

    let newErrors = { ...this.state.errors };
    let isValid = this.state.isValid;

    if (validateOnChange) {
      const fieldErrors = this.validateField(name, value);
      if (fieldErrors.length > 0) {
        newErrors[name] = fieldErrors;
      } else {
        delete newErrors[name];
      }

      const validation = this.validateForm();
      isValid = validation.isValid;
      newErrors = { ...newErrors, ...validation.errors };
    }

    this.safeSetState({
      values: newValues,
      errors: newErrors,
      isValid,
      touchedFields: newTouchedFields,
      dirtyFields: newDirtyFields
    });

    onValuesChange?.({ [name]: value }, newValues);
    onFieldsChange?.([{ name, value }], Object.keys(newValues).map(key => ({ name: key, value: newValues[key] })));
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (name: string) => {
    const { validateOnBlur = true } = this.props;
    const { touchedFields = new Set() } = this.state;

    const newTouchedFields = new Set(touchedFields).add(name);

    let newErrors = { ...this.state.errors };
    let isValid = this.state.isValid;

    if (validateOnBlur) {
      const { values = {} } = this.state;
      const fieldErrors = this.validateField(name, values[name]);
      if (fieldErrors.length > 0) {
        newErrors[name] = fieldErrors;
      } else {
        delete newErrors[name];
      }

      const validation = this.validateForm();
      isValid = validation.isValid;
      newErrors = { ...newErrors, ...validation.errors };
    }

    this.safeSetState({
      errors: newErrors,
      isValid,
      touchedFields: newTouchedFields
    });
  };

  /**
   * Handle form submit
   */
  private handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const { onSubmit, onFinish, onFinishFailed, validateOnSubmit = false, submitting = false } = this.props;

    if (submitting) return;

    const { values = {} } = this.state;

    let validation = { isValid: true, errors: {} };

    if (validateOnSubmit) {
      validation = this.validateForm();
    }

    this.safeSetState({
      submitting: true,
      errors: validation.errors,
      isValid: validation.isValid
    });

    try {
      if (validation.isValid) {
        await onSubmit?.(values);
        await onFinish?.(values);
      } else {
        onFinishFailed?.({
          values,
          errorFields: Object.entries(validation.errors).map(([name, errors]) => ({ name, errors })),
          outOfDate: false
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      this.safeSetState({ submitting: false });
    }
  };

  /**
   * Handle form reset
   */
  private handleReset = () => {
    const { onReset, initialValues = {} } = this.props;

    this.safeSetState({
      values: initialValues,
      errors: {},
      isValid: true,
      touchedFields: new Set(),
      dirtyFields: new Set(),
      submitting: false
    });

    onReset?.();
  };

  /**
   * Generate responsive column classes
   */
  private generateResponsiveClasses = (config: any): string => {
    if (!config) return '';

    const classes: string[] = [];

    // Add span class
    if (config.span) {
      classes.push(`col-span-${config.span}`);
    }

    // Add offset class
    if (config.offset) {
      classes.push(`col-offset-${config.offset}`);
    }

    // Add responsive classes
    const responsiveKeys = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const;
    responsiveKeys.forEach(key => {
      if (config![key]) {
        classes.push(`col-${key}-${config![key]}`);
      }
    });

    return classes.join(' ');
  };

  /**
   * Render interactive form content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      children,
      formLayout = 'vertical',
      formSize = 'md',
      labelCol,
      wrapperCol,
      colon = true,
      requiredMark = true,
      validationStatus = 'default',
      disabled = false,
      readonly = false,
      spacing,
      padding,
      bordered = false,
      name,
      autoComplete,
      noValidate = false,
      className,
      testId,
      style
    } = this.props;

    const { values = {}, errors = {}, isValid, submitting } = this.state;

    // Build form classes based on props
    const formClasses = [
      'form-container',
      `form-${formLayout}`,
      `form-${formSize}`,
      `form-${validationStatus}`,
      disabled && 'form-disabled',
      readonly && 'form-readonly',
      bordered && 'form-bordered',
      submitting && 'form-submitting',
      !isValid && 'form-invalid',
      className
    ].filter(Boolean).join(' ');

    // Generate responsive column classes
    const labelColClasses = this.generateResponsiveClasses(labelCol);
    const wrapperColClasses = this.generateResponsiveClasses(wrapperCol);

    // Form container styles
    const containerStyle: React.CSSProperties = {
      gap: spacing ? (typeof spacing === 'number' ? `${spacing}px` : spacing) : undefined,
      padding: padding ? (typeof padding === 'number' ? `${padding}px` : padding) : undefined,
      ...style
    };

    // Form context for child components
    const formContext = {
      layout: formLayout,
      size: formSize,
      labelCol: labelColClasses,
      wrapperCol: wrapperColClasses,
      colon,
      requiredMark,
      validationStatus,
      disabled,
      readonly,
      values,
      errors,
      isValid,
      submitting,
      onFieldChange: this.handleFieldChange,
      onFieldBlur: this.handleFieldBlur
    };

    return (
      <form
        data-testid={testId || 'interactive-form-container'}
        className={formClasses}
        style={containerStyle}
        name={name}
        autoComplete={autoComplete}
        noValidate={noValidate}
        onSubmit={this.handleSubmit}
        onReset={this.handleReset}
        {...this.getAriaProps()}
      >
        {children}
      </form>
    );
  }
}

export default InteractiveFormContainer;
