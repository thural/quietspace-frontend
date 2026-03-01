/**
 * ContactSection Component Interface
 * 
 * Enterprise-grade interface for contact section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Contact field interface
 */
export interface ContactField {
  /** Field ID */
  id: string;
  /** Field name */
  name: string;
  /** Field label */
  label: string;
  /** Field type */
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'radio';
  /** Field placeholder */
  placeholder?: string;
  /** Field value */
  value?: string | boolean;
  /** Field is required */
  required?: boolean;
  /** Field is disabled */
  disabled?: boolean;
  /** Field is readonly */
  readonly?: boolean;
  /** Field validation rules */
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
  /** Field options (for select, radio, checkbox) */
  options?: Array<{
    value: string;
    label: string;
    disabled?: boolean;
  }>;
  /** Field onChange handler */
  onChange?: (value: string | boolean) => void;
  /** Field onBlur handler */
  onBlur?: () => void;
  /** Field onFocus handler */
  onFocus?: () => void;
  /** Field error message */
  error?: string;
  /** Field help text */
  helpText?: string;
  /** Field metadata */
  metadata?: Record<string, any>;
}

/**
 * Contact method interface
 */
export interface ContactMethod {
  /** Method ID */
  id: string;
  /** Method name */
  name: string;
  /** Method type */
  type: 'email' | 'phone' | 'address' | 'social' | 'form';
  /** Method value */
  value: string;
  /** Method icon */
  icon?: ReactNode;
  /** Method is primary */
  primary?: boolean;
  /** Method is disabled */
  disabled?: boolean;
  /** Method URL */
  url?: string;
  /** Method onClick handler */
  onClick?: () => void;
  /** Method metadata */
  metadata?: Record<string, any>;
}

/**
 * Contact section action interface
 */
export interface ContactSectionAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action icon */
  icon?: ReactNode;
  /** Action type */
  type?: 'button' | 'link';
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
  /** Action URL */
  url?: string;
  /** Action onClick handler */
  onClick?: () => void;
  /** Action badge */
  badge?: ReactNode;
  /** Action metadata */
  metadata?: Record<string, any>;
}

/**
 * Contact section variant types
 */
export type ContactSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Contact section layout types
 */
export type ContactSectionLayout = 'default' | 'split' | 'stacked' | 'centered' | 'minimal';

/**
 * Contact section component props interface
 */
export interface IContactSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Contact section variant for visual styling */
  variant?: ContactSectionVariant;
  /** Contact section size for responsive design */
  size?: ComponentSize;
  /** Contact section layout type */
  layout?: ContactSectionLayout;
  /** Contact section is bordered */
  bordered?: boolean;
  /** Contact section is disabled */
  disabled?: boolean;
  /** Contact section is readonly */
  readonly?: boolean;
  /** Contact section is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show contact methods */
  showContactMethods?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show form */
  showForm?: boolean;
  /** Contact section title */
  title?: string;
  /** Contact section subtitle */
  subtitle?: string;
  /** Contact section description */
  description?: string;
  /** Contact form fields */
  fields?: ContactField[];
  /** Contact methods */
  contactMethods?: ContactMethod[];
  /** Contact section actions */
  actions?: ContactSectionAction[];
  /** Form submit button text */
  submitButtonText?: string;
  /** Form reset button text */
  resetButtonText?: string;
  /** Form submission handler */
  onSubmit?: (data: Record<string, any>) => void;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Form reset handler */
  onReset?: () => void;
  /** Contact section onFieldChange handler */
  onFieldChange?: (field: ContactField, value: string | boolean) => void;
  /** Contact section onMethodClick handler */
  onMethodClick?: (method: ContactMethod) => void;
  /** Contact section onActionClick handler */
  onActionClick?: (action: ContactSectionAction) => void;
  /** Contact section onClick handler */
  onClick?: () => void;
  /** Field render */
  fieldRender?: (field: ContactField, index: number) => ReactNode;
  /** Contact method render */
  methodRender?: (method: ContactMethod, index: number) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: ContactSectionAction[]) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Success state render */
  successRender?: (message: string) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom contact section ID */
  id?: string;
  /** Contact section aria label for accessibility */
  ariaLabel?: string;
  /** Contact section aria described by */
  ariaDescribedBy?: string;
  /** Contact section aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Contact section style configuration interface
 */
export interface IContactSectionStyleConfig {
  /** Contact section variant */
  variant?: ContactSectionVariant;
  /** Contact section size */
  size?: ComponentSize;
  /** Contact section layout type */
  layout?: ContactSectionLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has header modifier */
  hasHeader?: boolean;
  /** Has contact methods modifier */
  hasContactMethods?: boolean;
  /** Has actions modifier */
  hasActions?: boolean;
  /** Has form modifier */
  hasForm?: boolean;
}

/**
 * Contact section component state interface
 */
export interface IContactSectionState {
  /** Whether contact section is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Form data */
  formData: Record<string, any>;
  /** Form errors */
  formErrors: Record<string, string | undefined>;
  /** Is submitted */
  isSubmitted: boolean;
  /** Success message */
  successMessage?: string;
  /** Error state */
  error?: Error;
}

export default IContactSectionProps;
