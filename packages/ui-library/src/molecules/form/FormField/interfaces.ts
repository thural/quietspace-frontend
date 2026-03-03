/**
 * FormField Molecule Interface
 * 
 * Defines the contract for the FormField molecule with enterprise-grade
 * form field functionality including atomic composition and validation patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule name */
  name: string;
  
  /** Validation function */
  validate: (value: string) => boolean | string;
  
  /** Error message */
  message: string;
}

/**
 * Input field type
 */
export type InputFieldType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';

/**
 * FormField molecule props interface
 */
export interface IFormFieldProps extends BaseComponentProps {
  /** Field label */
  label: string;
  
  /** Field name */
  name: string;
  
  /** Field value */
  value?: string;
  
  /** Field placeholder */
  placeholder?: string;
  
  /** Field type */
  type?: InputFieldType;
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Required field */
  required?: boolean;
  
  /** Disabled field */
  disabled?: boolean;
  
  /** Readonly field */
  readonly?: boolean;
  
  /** Validation rules */
  validationRules?: IValidationRule[];
  
  /** Error message */
  error?: string;
  
  /** Helper text */
  helperText?: string;
  
  /** Left adornment */
  leftAdornment?: React.ReactNode;
  
  /** Right adornment */
  rightAdornment?: React.ReactNode;
  
  /** Value change handler */
  onChange?: (value: string) => void;
  
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}

/**
 * FormField state interface
 */
export interface IFormFieldState {
  /** Component loading state */
  isLoading?: boolean;
  
  /** Component error state */
  hasError?: boolean;
  
  /** Error information */
  error?: Error | null;
  
  /** Field value */
  fieldValue: string;
  
  /** Field error */
  fieldError?: string;
  
  /** Field touched */
  fieldTouched: boolean;
  
  /** Field focused */
  fieldFocused: boolean;
}
