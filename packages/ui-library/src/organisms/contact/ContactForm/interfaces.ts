/**
 * ContactForm Organism Interface
 * 
 * Defines the contract for the ContactForm organism with enterprise-grade
 * contact form functionality including molecular composition and validation patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';
import { IValidationRule } from '../../../molecules/form/FormField/interfaces';

/**
 * Contact form field configuration
 */
export interface IContactFormField {
  /** Field name */
  name: string;
  
  /** Field label */
  label: string;
  
  /** Field type */
  type: 'text' | 'email' | 'tel' | 'textarea';
  
  /** Field placeholder */
  placeholder?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Validation rules */
  validationRules?: IValidationRule[];
  
  /** Field value */
  value?: string;
  
  /** Error message */
  error?: string;
}

/**
 * ContactForm organism props interface
 */
export interface IContactFormProps extends BaseComponentProps {
  /** Form fields configuration */
  fields: IContactFormField[];
  
  /** Submit button text */
  submitText?: string;
  
  /** Loading state */
  loading?: boolean;
  
  /** Submitted state */
  submitted?: boolean;
  
  /** Success message */
  successMessage?: string;
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Form submission handler */
  onSubmit?: (formData: Record<string, string>) => void;
  
  /** Field change handler */
  onFieldChange?: (fieldName: string, value: string) => void;
}

/**
 * ContactForm state interface
 */
export interface IContactFormState {
  /** Form field values */
  values: Record<string, string>;
  
  /** Form field errors */
  errors: Record<string, string>;
  
  /** Form touched state */
  touched: Record<string, boolean>;
  
  /** Form submitting state */
  isSubmitting: boolean;
  
  /** Form submitted state */
  isSubmitted: boolean;
}
