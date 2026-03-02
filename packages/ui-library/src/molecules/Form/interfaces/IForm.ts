/**
 * Form Component Interface
 * 
 * Enterprise-grade interface for form component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0 - Consolidated with organism features
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Form variant types (consolidated)
 */
export type FormVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'compact' | 'spacious';

/**
 * Form layout types
 */
export type FormLayout = 'vertical' | 'horizontal' | 'inline' | 'grid';

/**
 * Form field interface (consolidated from molecules and organisms)
 */
export interface IFormField {
  /** Field name */
  name: string;
  /** Field label */
  label?: ReactNode;
  /** Field type */
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'search' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'file' | 'date' | 'time' | 'datetime';
  /** Field placeholder */
  placeholder?: string;
  /** Field value */
  value?: unknown;
  /** Field defaultValue */
  defaultValue?: unknown;
  /** Field is required */
  required?: boolean;
  /** Field is disabled */
  disabled?: boolean;
  /** Field is readonly */
  readonly?: boolean;
  /** Field validation rules */
  rules?: IFormRule[];
  /** Field options for select/radio/checkbox */
  options?: Array<{ label: ReactNode; value: unknown; disabled?: boolean }>;
  /** Field help text */
  helpText?: ReactNode;
  /** Field error message */
  error?: ReactNode;
  /** Field extra content */
  extra?: ReactNode;
  /** Field prefix */
  prefix?: ReactNode;
  /** Field suffix */
  suffix?: ReactNode;
  /** Field icon */
  icon?: ReactNode;
  /** Field className */
  className?: string;
  /** Field render */
  render?: (field: IFormField, value: unknown, onChange: (value: unknown) => void) => ReactNode;
  /** Minimum length (organism) */
  minLength?: number;
  /** Maximum length (organism) */
  maxLength?: number;
  /** Minimum value (organism) */
  min?: number;
  /** Maximum value (organism) */
  max?: number;
  /** Pattern regex (organism) */
  pattern?: string;
  /** Custom validator function (organism) */
  validator?: (value: unknown) => boolean | string;
  /** Additional field props (organism) */
  props?: Record<string, unknown>;
}

/**
 * Form action button interface (organism)
 */
export interface IFormAction {
  /** Unique action key */
  key: string;
  /** Button label */
  label?: string;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  /** Whether action is disabled */
  disabled?: boolean;
  /** Button loading state */
  loading?: boolean;
  /** Action handler */
  onClick?: () => void;
  /** Button icon */
  icon?: ReactNode;
}

/**
 * Form validation rule interface
 */
export interface IFormRule {
  /** Rule type */
  type: 'required' | 'email' | 'url' | 'min' | 'max' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  /** Rule value */
  value?: unknown;
  /** Rule message */
  message: string;
  /** Custom validator function */
  validator?: (value: unknown) => boolean | string;
}

/**
 * Form validation result interface
 */
export interface IFormValidationResult {
  /** Field name */
  field: string;
  /** Is valid */
  valid: boolean;
  /** Error message */
  error?: string;
}

/**
 * Form component props interface
 * Consolidates features from molecules and organisms Form implementations
 */
export interface IFormProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Form fields */
  fields: IFormField[];
  /** Form variant for visual styling */
  variant?: FormVariant;
  /** Form size for responsive design */
  size?: ComponentSize;
  /** Form layout */
  layout?: FormLayout;
  /** Form is bordered */
  bordered?: boolean;
  /** Form is disabled */
  disabled?: boolean;
  /** Form is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show submit button */
  showSubmit?: boolean;
  /** Show reset button */
  showReset?: boolean;
  /** Submit button text */
  submitText?: ReactNode;
  /** Reset button text */
  resetText?: ReactNode;
  /** Grid columns for grid layout */
  gridColumns?: number;
  /** Grid gap for grid layout */
  gridGap?: string;
  /** Form values */
  values?: Record<string, unknown>;
  /** Form initial values */
  initialValues?: Record<string, unknown>;
  /** Form actions (organism) */
  actions?: IFormAction[];
  /** Form onSubmit handler */
  onSubmit?: (values: Record<string, unknown>) => void;
  /** Form onReset handler */
  onReset?: () => void;
  /** Form onChange handler */
  onChange?: (values: Record<string, unknown>) => void;
  /** Form onValidate handler */
  onValidate?: (results: IFormValidationResult[]) => void;
  /** Field change handler (organism) */
  onFieldChange?: (fieldName: string, value: unknown, values: Record<string, unknown>) => void;
  /** Field render */
  fieldRender?: (field: IFormField, index: number) => ReactNode;
  /** Label render */
  labelRender?: (label: ReactNode, field: IFormField) => ReactNode;
  /** Input render */
  inputRender?: (field: IFormField, value: unknown, onChange: (value: unknown) => void) => ReactNode;
  /** Error render */
  errorRender?: (error: ReactNode, field: IFormField) => ReactNode;
  /** Help render */
  helpRender?: (help: ReactNode, field: IFormField) => ReactNode;
  /** Whether to show field labels (organism) */
  showLabels?: boolean;
  /** Whether to show field errors (organism) */
  showErrors?: boolean;
  /** Whether to show field help text (organism) */
  showHelpText?: boolean;
  /** Form CSS class */
  className?: string;
  /** Field CSS class (organism) */
  fieldClassName?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom form ID */
  id?: string;
  /** Form aria label for accessibility */
  ariaLabel?: string;
  /** Form aria described by */
  ariaDescribedBy?: string;
  /** Form aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Form style configuration interface
 */
export interface IFormStyleConfig {
  /** Form variant */
  variant?: FormVariant;
  /** Form size */
  size?: ComponentSize;
  /** Form layout */
  layout?: FormLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Grid columns modifier */
  gridColumns?: number;
  /** Grid gap modifier */
  gridGap?: string;
  /** Show submit modifier */
  showSubmit?: boolean;
  /** Show reset modifier */
  showReset?: boolean;
}

/**
 * Form component state interface
 */
export interface IFormState {
  /** Whether form is mounted */
  isMounted: boolean;
  /** Form values */
  values: Record<string, unknown>;
  /** Form errors */
  errors: Record<string, string>;
  /** Form touched fields */
  touched: Set<string>;
  /** Form is submitting */
  submitting: boolean;
  /** Form validation results */
  validationResults: IFormValidationResult[];
  /** Form validation state (organism) */
  isValid: boolean;
  /** Form submitted state (organism) */
  isSubmitted: boolean;
  /** Component mounted state (organism) */
  mounted: boolean;
  /** Form loading state (organism) */
  isLoading: boolean;
  /** Error state (organism) */
  error?: Error | null;
  /** Error info (organism) */
  errorInfo?: any;
}

export default IFormProps;
