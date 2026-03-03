/**
 * Modal Organism Interface
 * 
 * Defines the contract for the Modal organism with enterprise-grade
 * modal functionality including molecular composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Modal form field configuration
 */
export interface IModalFormField {
  /** Field name */
  name: string;
  
  /** Field label */
  label: string;
  
  /** Field type */
  type: 'text' | 'email' | 'password' | 'textarea' | 'select';
  
  /** Field placeholder */
  placeholder?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Validation rules */
  validationRules?: Array<{
    name: string;
    validate: (value: string) => boolean | string;
    message: string;
  }>;
  
  /** Field value */
  value?: string;
  
  /** Options for select field */
  options?: Array<{ label: string; value: string }>;
}

/**
 * Modal organism props interface
 */
export interface IModalProps extends BaseComponentProps {
  /** Modal title */
  title: string;
  
  /** Modal subtitle */
  subtitle?: string;
  
  /** Modal content */
  content?: React.ReactNode;
  
  /** Form fields configuration */
  formFields?: IModalFormField[];
  
  /** Submit button text */
  submitText?: string;
  
  /** Cancel button text */
  cancelText?: string;
  
  /** Modal size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show close button */
  showCloseButton?: boolean;
  
  /** Show backdrop */
  showBackdrop?: boolean;
  
  /** Close on backdrop click */
  closeOnBackdropClick?: boolean;
  
  /** Loading state */
  loading?: boolean;
  
  /** Modal open state */
  open?: boolean;
  
  /** Submit handler */
  onSubmit?: (formData: Record<string, string>) => void;
  
  /** Cancel handler */
  onCancel?: () => void;
  
  /** Close handler */
  onClose?: () => void;
}

/**
 * Modal state interface
 */
export interface IModalState {
  /** Form field values */
  formValues: Record<string, string>;
  
  /** Form field errors */
  formErrors: Record<string, string>;
  
  /** Component loading state */
  isSubmitting?: boolean;
}
