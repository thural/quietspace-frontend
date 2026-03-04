/**
 * FormState Molecule Interface
 * 
 * Enterprise-grade form state management molecule that provides
 * unified form state handling, validation, and submission logic
 * for consistent form patterns across the UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Form Field Configuration
 */
export interface IFormField {
  /** Field name/identifier */
  name: string;
  
  /** Field label */
  label?: string;
  
  /** Field type */
  type?: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio';
  
  /** Field value */
  value?: string | number | boolean;
  
  /** Default value */
  defaultValue?: string | number | boolean;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Whether field is required */
  required?: boolean;
  
  /** Whether field is disabled */
  disabled?: boolean;
  
  /** Whether field is readonly */
  readonly?: boolean;
  
  /** Validation rules */
  validation?: IValidationRule[];
  
  /** Field options (for select/radio) */
  options?: IFieldOption[];
  
  /** Field metadata */
  metadata?: Record<string, any>;
}

/**
 * Field Option Configuration
 */
export interface IFieldOption {
  /** Option value */
  value: string | number;
  
  /** Option label */
  label: string;
  
  /** Whether option is disabled */
  disabled?: boolean;
  
  /** Option metadata */
  metadata?: Record<string, any>;
}

/**
 * Validation Rule Configuration
 */
export interface IValidationRule {
  /** Rule type */
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  
  /** Rule parameters */
  params?: Record<string, any>;
  
  /** Error message */
  message: string;
  
  /** Custom validation function */
  validator?: (value: any, formData: Record<string, any>) => boolean | string;
}

/**
 * Form State Data
 */
export interface IFormData {
  /** Form field values */
  values: Record<string, any>;
  
  /** Form field errors */
  errors: Record<string, string>;
  
  /** Form field touched state */
  touched: Record<string, boolean>;
  
  /** Form field dirty state */
  dirty: Record<string, boolean>;
  
  /** Form field validity */
  valid: Record<string, boolean>;
}

/**
 * Form Submission State
 */
export interface IFormSubmissionState {
  /** Whether form is currently submitting */
  isSubmitting: boolean;
  
  /** Whether form has been submitted */
  isSubmitted: boolean;
  
  /** Submission error */
  submissionError?: string;
  
  /** Submission result */
  submissionResult?: any;
  
  /** Submission timestamp */
  submissionTimestamp?: number;
}

/**
 * FormState Molecule Props
 */
export interface IFormStateProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Form fields configuration */
  fields: IFormField[];
  
  /** Initial form data */
  initialData?: Record<string, any>;
  
  /** Form submission handler */
  onSubmit?: (formData: IFormData) => Promise<any> | void;
  
  /** Form change handler */
  onChange?: (formData: IFormData) => void;
  
  /** Form validation handler */
  onValidate?: (formData: IFormData) => Record<string, string>;
  
  /** Form reset handler */
  onReset?: () => void;
  
  /** Whether to validate on change */
  validateOnChange?: boolean;
  
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  
  /** Whether to show validation errors */
  showErrors?: boolean;
  
  /** Custom validation rules */
  customValidation?: Record<string, IValidationRule[]>;
  
  /** Form CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Form accessibility label */
  ariaLabel?: string;
  
  /** Whether form is disabled */
  disabled?: boolean;
  
  /** Whether form is readonly */
  readonly?: boolean;
  
  /** Auto-save configuration */
  autoSave?: {
    /** Whether to enable auto-save */
    enabled: boolean;
    /** Auto-save delay in ms */
    delay: number;
    /** Auto-save handler */
    onSave: (formData: IFormData) => Promise<any> | void;
  };
}

/**
 * FormState Molecule State
 */
export interface IFormStateState {
  /** Form data */
  formData: IFormData;
  
  /** Submission state */
  submissionState: IFormSubmissionState;
  
  /** Form validity */
  isValid: boolean;
  
  /** Form dirty state */
  isDirty: boolean;
  
  /** Auto-save timer */
  autoSaveTimer?: NodeJS.Timeout;
}

/**
 * Form Field State
 */
export interface IFormFieldState {
  /** Field value */
  value: any;
  
  /** Field error */
  error?: string;
  
  /** Whether field is touched */
  touched: boolean;
  
  /** Whether field is dirty */
  dirty: boolean;
  
  /** Whether field is valid */
  valid: boolean;
  
  /** Whether field is focused */
  focused: boolean;
  
  /** Field validation state */
  validationState: 'idle' | 'validating' | 'valid' | 'invalid';
}

/**
 * Form Validation Result
 */
export interface IFormValidationResult {
  /** Whether form is valid */
  isValid: boolean;
  
  /** Field errors */
  errors: Record<string, string>;
  
  /** Field warnings */
  warnings?: Record<string, string>;
  
  /** Validation summary */
  summary?: string;
}

/**
 * Form Submission Result
 */
export interface IFormSubmissionResult {
  /** Whether submission was successful */
  success: boolean;
  
  /** Submission data */
  data?: any;
  
  /** Submission error */
  error?: string;
  
  /** Submission timestamp */
  timestamp: number;
  
  /** Submission metadata */
  metadata?: Record<string, any>;
}

/**
 * Default FormState Props
 */
export const DEFAULT_FORM_STATE_PROPS: Partial<IFormStateProps> = {
  validateOnChange: false,
  validateOnBlur: true,
  showErrors: true,
  disabled: false,
  readonly: false,
  autoSave: {
    enabled: false,
    delay: 1000,
  },
};

/**
 * Built-in Validation Rules
 */
export const BUILTIN_VALIDATION_RULES = {
  required: {
    type: 'required' as const,
    message: 'This field is required',
  },
  email: {
    type: 'email' as const,
    message: 'Please enter a valid email address',
  },
  minLength: (min: number) => ({
    type: 'minLength' as const,
    params: { min },
    message: `Minimum length is ${min} characters`,
  }),
  maxLength: (max: number) => ({
    type: 'maxLength' as const,
    params: { max },
    message: `Maximum length is ${max} characters`,
  }),
  pattern: (regex: RegExp, message: string) => ({
    type: 'pattern' as const,
    params: { pattern: regex },
    message,
  }),
} as const;

/**
 * Form Field Types
 */
export const FORM_FIELD_TYPES = {
  TEXT: 'text',
  EMAIL: 'email',
  PASSWORD: 'password',
  NUMBER: 'number',
  TEXTAREA: 'textarea',
  SELECT: 'select',
  CHECKBOX: 'checkbox',
  RADIO: 'radio',
} as const;

/**
 * Form Validation States
 */
export const FORM_VALIDATION_STATES = {
  IDLE: 'idle',
  VALIDATING: 'validating',
  VALID: 'valid',
  INVALID: 'invalid',
} as const;

/**
 * Form Submission States
 */
export const FORM_SUBMISSION_STATES = {
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  ERROR: 'error',
} as const;
