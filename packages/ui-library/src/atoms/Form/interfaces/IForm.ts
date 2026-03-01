/**
 * Form Component Interfaces
 * 
 * Enterprise-grade form component interfaces following
 * strict TypeScript patterns and comprehensive prop definitions.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Form field interface for form configuration
 */
export interface IFormField {
  /** Field name/identifier */
  name: string;
  /** Field label */
  label?: string;
  /** Field type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'file';
  /** Field placeholder */
  placeholder?: string;
  /** Default value */
  defaultValue?: any;
  /** Whether field is required */
  required?: boolean;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Whether field is read-only */
  readOnly?: boolean;
  /** Field validation rules */
  validation?: {
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    custom?: (value: any) => string | null;
  };
  /** Field help text */
  helperText?: string;
  /** Field error message */
  errorMessage?: string;
  /** Field options for select/radio/checkbox */
  options?: Array<{
    label: string;
    value: any;
    disabled?: boolean;
  }>;
  /** Custom field renderer */
  render?: (field: IFormField, value: any, onChange: (value: any) => void, error?: string) => ReactNode;
}

/**
 * Form validation state
 */
export interface IFormValidation {
  /** Whether form is valid */
  isValid: boolean;
  /** Form errors by field name */
  errors: Record<string, string>;
  /** Whether form has been touched */
  isTouched: boolean;
  /** Whether form is currently validating */
  isValidating: boolean;
}

/**
 * Form submission state
 */
export interface IFormSubmission {
  /** Whether form is currently submitting */
  isSubmitting: boolean;
  /** Submission error message */
  error?: string;
  /** Submission success state */
  isSuccess: boolean;
  /** Submission result data */
  result?: any;
}

/**
 * Form layout configuration
 */
export interface IFormLayout {
  /** Layout direction */
  direction?: 'vertical' | 'horizontal';
  /** Field spacing */
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Number of columns */
  columns?: number;
  /** Responsive breakpoints */
  responsive?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
}

/**
 * Form style configuration
 */
export interface IFormStyleConfig {
  /** Background color */
  backgroundColor?: string;
  /** Border color */
  borderColor?: string;
  /** Border radius */
  borderRadius?: string;
  /** Padding */
  padding?: string;
  /** Field label styling */
  labelStyle?: {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    marginBottom?: string;
  };
  /** Field input styling */
  inputStyle?: {
    backgroundColor?: string;
    borderColor?: string;
    borderRadius?: string;
    padding?: string;
    fontSize?: string;
  };
  /** Error message styling */
  errorStyle?: {
    color?: string;
    fontSize?: string;
    marginTop?: string;
  };
  /** Helper text styling */
  helperTextStyle?: {
    color?: string;
    fontSize?: string;
    marginTop?: string;
  };
  /** Submit button styling */
  submitButtonStyle?: {
    backgroundColor?: string;
    color?: string;
    borderRadius?: string;
    padding?: string;
    fontSize?: string;
  };
}

/**
 * Form component props
 */
export interface IFormProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  /** Form fields configuration */
  fields: IFormField[];
  /** Initial form values */
  initialValues?: Record<string, any>;
  /** Form submission handler */
  onSubmit?: (values: Record<string, any>) => Promise<void> | void;
  /** Form change handler */
  onChange?: (values: Record<string, any>, fieldName: string, value: any) => void;
  /** Form validation handler */
  onValidationChange?: (validation: IFormValidation) => void;
  /** Form layout configuration */
  layout?: IFormLayout;
  /** Style configuration */
  styleConfig?: IFormStyleConfig;
  /** Form variant */
  variant?: ComponentVariant;
  /** Form size */
  size?: ComponentSize;
  /** Whether form is disabled */
  disabled?: boolean;
  /** Whether to show submit button */
  showSubmitButton?: boolean;
  /** Submit button text */
  submitButtonText?: string;
  /** Submit button variant */
  submitButtonVariant?: ComponentVariant;
  /** Whether to reset form after submission */
  resetOnSubmit?: boolean;
  /** Custom form renderer */
  renderProps?: {
    /** Custom form header renderer */
    header?: (props: IFormProps) => ReactNode;
    /** Custom form footer renderer */
    footer?: (props: IFormProps) => ReactNode;
    /** Custom field renderer */
    field?: (field: IFormField, value: any, onChange: (value: any) => void, error?: string) => ReactNode;
    /** Custom submit button renderer */
    submitButton?: (props: IFormProps) => ReactNode;
  };
  /** Accessibility props */
  accessibility?: {
    'aria-label'?: string;
    'aria-describedby'?: string;
    role?: string;
  };
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS classes */
  className?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Element ID */
  id?: string;
}

/**
 * Form component state
 */
export interface IFormState {
  /** Current form values */
  values: Record<string, any>;
  /** Form validation state */
  validation: IFormValidation;
  /** Form submission state */
  submission: IFormSubmission;
  /** Whether form is mounted */
  isMounted: boolean;
  /** Form interaction state */
  interactionState: {
    isFocused: boolean;
    isDirty: boolean;
    touchedFields: Set<string>;
  };
}
