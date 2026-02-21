import { ReactNode } from 'react';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: any;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Form field interface
 */
export interface IFormField {
  /** Unique field key */
  key: string;
  /** Field label */
  label?: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'file';
  /** Field name */
  name: string;
  /** Field placeholder */
  placeholder?: string;
  /** Field value */
  value?: any;
  /** Default value */
  defaultValue?: any;
  /** Whether field is required */
  required?: boolean;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Whether field is readonly */
  readonly?: boolean;
  /** Field validation rules */
  validation?: {
    /** Minimum length */
    minLength?: number;
    /** Maximum length */
    maxLength?: number;
    /** Minimum value (for numbers) */
    min?: number;
    /** Maximum value (for numbers) */
    max?: number;
    /** Pattern regex */
    pattern?: string;
    /** Custom validator function */
    validator?: (value: any) => string | null;
  };
  /** Field options (for select, radio) */
  options?: Array<{
    value: any;
    label: string;
    disabled?: boolean;
  }>;
  /** Field help text */
  helpText?: string;
  /** Field error message */
  error?: string;
  /** Field icon */
  icon?: ReactNode;
  /** Additional field props */
  props?: Record<string, any>;
}

/**
 * Form action button interface
 */
export interface IFormAction {
  /** Unique action key */
  key: string;
  /** Button label */
  label: string;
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
 * Form Component Props Interface
 */
export interface IFormProps extends BaseComponentProps {
  /** Form fields configuration */
  fields: IFormField[];
  /** Form actions */
  actions?: IFormAction[];
  /** Form submit handler */
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;
  /** Form change handler */
  onChange?: (values: Record<string, any>) => void;
  /** Form field change handler */
  onFieldChange?: (fieldName: string, value: any, values: Record<string, any>) => void;
  /** Form validation handler */
  onValidation?: (values: Record<string, any>, errors: Record<string, string>) => void;
  /** Initial form values */
  initialValues?: Record<string, any>;
  /** Form layout */
  layout?: 'vertical' | 'horizontal' | 'inline';
  /** Form size */
  size?: 'sm' | 'md' | 'lg';
  /** Form variant */
  variant?: 'default' | 'compact' | 'spacious';
  /** Whether to show field labels */
  showLabels?: boolean;
  /** Whether to show field errors */
  showErrors?: boolean;
  /** Whether to show field help text */
  showHelpText?: boolean;
  /** Whether form is disabled */
  disabled?: boolean;
  /** Whether form is readonly */
  readonly?: boolean;
  /** Form loading state */
  loading?: boolean;
  /** Form CSS class */
  formClassName?: string;
  /** Field CSS class */
  fieldClassName?: string;
  /** Theme object */
  theme?: any;
}

/**
 * Form Component State Interface
 */
export interface IFormState {
  /** Form field values */
  values: Record<string, any>;
  /** Form field errors */
  errors: Record<string, string>;
  /** Form field touched state */
  touched: Record<string, boolean>;
  /** Form validation state */
  isValid: boolean;
  /** Form loading state */
  isLoading: boolean;
  /** Form submitted state */
  isSubmitted: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
