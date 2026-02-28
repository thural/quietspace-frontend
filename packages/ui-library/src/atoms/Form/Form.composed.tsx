/**
 * Composed Form Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (FormField, Input, Button, CheckBox, Select)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, FormEvent, createRef } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import FormField from '../form/FormField';
import Input from '../Input/Input.unified';
import CheckBox from '../CheckBox/CheckBox.unified';
import Button from '../Button/Button.unified';

/**
 * Simple form field interface
 */
export interface ISimpleFormField {
  /** Field key/name */
  key: string;
  /** Field name */
  name?: string;
  /** Field label */
  label?: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'number' | 'checkbox';
  /** Field value */
  value?: any;
  /** Placeholder */
  placeholder?: string;
  /** Field is disabled */
  disabled?: boolean;
  /** Field is required */
  required?: boolean;
}

/**
 * Composed Form component props interface
 */
export interface IComposedFormProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Form fields configuration */
  fields: ISimpleFormField[];

  /** Initial form values */
  initialValues?: Record<string, any>;

  /** Form submission handler */
  onSubmit?: (values: Record<string, any>) => void;

  /** Form size */
  size?: ComponentSize;

  /** Whether to show submit button */
  showSubmitButton?: boolean;

  /** Submit button text */
  submitText?: string;

  /** Submit button variant */
  submitVariant?: 'primary' | 'secondary' | 'danger';

  /** Form CSS class */
  className?: string;

  /** Form test ID */
  testId?: string;

  /** Theme tokens */
  theme: ThemeTokens;

  /** Forwarded ref */
  forwardedRef?: RefObject<HTMLFormElement>;
}

/**
 * Composed Form Component State
 */
interface IComposedFormState {
  /** Form values */
  values: Record<string, any>;
}

/**
 * Composed Form Component - Forward Ref Wrapper
 */
const ComposedForm = forwardRef<HTMLFormElement, IComposedFormProps>(
  (props, ref) => {
    return <ComposedFormComponent {...props} forwardedRef={ref as RefObject<HTMLFormElement>} />;
  }
);

/**
 * Composed Form Component Class
 * 
 * Demonstrates atomic composition by using smaller FormField, Input, Button,
 * and CheckBox components instead of implementing everything in one large component.
 */
class ComposedFormComponent extends PureComponent<IComposedFormProps, IComposedFormState> {
  static displayName = 'ComposedForm';

  static defaultProps: Partial<IComposedFormProps> = {
    fields: [],
    initialValues: {},
    size: 'md',
    showSubmitButton: true,
    submitText: 'Submit',
    submitVariant: 'primary',
    className: '',
    testId: 'composed-form'
  };

  private formRef = createRef<HTMLFormElement>();

  constructor(props: IComposedFormProps) {
    super(props);

    // Initialize form state
    const initialValues = this.getInitialValues();
    this.state = {
      values: initialValues
    };
  }

  /**
   * Get initial values from props or field defaults
   */
  private getInitialValues = (): Record<string, any> => {
    const { fields, initialValues = {} } = this.props;

    const values: Record<string, any> = { ...initialValues };

    fields.forEach(field => {
      if (values[field.key] === undefined) {
        values[field.key] = field.value || '';
      }
    });

    return values;
  };

  /**
   * Handle field value change
   */
  private handleFieldChange = (fieldName: string, value: any): void => {
    this.setState(prevState => ({
      values: { ...prevState.values, [fieldName]: value }
    }));
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    this.props.onSubmit?.(this.state.values);
  };

  /**
   * Render field input based on type
   */
  private renderFieldInput = (field: ISimpleFormField): ReactNode => {
    const { theme } = this.props;
    const value = this.state.values[field.key];

    const commonProps = {
      value: value || '',
      theme
    };

    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return React.createElement(Input, {
          ...commonProps,
          type: field.type,
          placeholder: field.placeholder,
          size: this.props.size,
          disabled: field.disabled,
          onChange: (event: any) => this.handleFieldChange(field.key, event.target.value)
        });

      case 'checkbox':
        return React.createElement(CheckBox, {
          ...commonProps,
          checked: !!value,
          disabled: field.disabled,
          onChange: (event: any) => this.handleFieldChange(field.key, event.target.checked)
        });

      default:
        return React.createElement(Input, {
          ...commonProps,
          type: 'text',
          placeholder: field.placeholder,
          disabled: field.disabled,
          onChange: (event: any) => this.handleFieldChange(field.key, event.target.value)
        });
    }
  };

  /**
   * Render form field
   */
  private renderField = (field: ISimpleFormField): ReactNode => {
    const { theme } = this.props;

    // Use FormField atom for standard fields
    return React.createElement(FormField, {
      key: field.key,
      id: field.key,
      label: field.label,
      value: this.state.values[field.key],
      required: field.required,
      disabled: field.disabled,
      size: this.props.size,
      theme
    }, this.renderFieldInput(field));
  };

  /**
   * Render form actions
   */
  private renderActions = (): ReactNode => {
    const { showSubmitButton, submitText, submitVariant, theme } = this.props;

    if (!showSubmitButton) {
      return null;
    }

    return React.createElement(Button, {
      type: 'submit',
      variant: submitVariant,
      theme
    }, submitText);
  };

  /**
   * Get form styles
   */
  private getFormStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing?.md || '16px'
    };
  };

  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      fields,
      className = '',
      testId = 'composed-form',
      forwardedRef,
      theme
    } = this.props;

    const children: ReactNode[] = [
      // Render form fields
      ...fields.map(field => this.renderField(field))
    ];

    // Add form actions
    const actions = this.renderActions();
    if (actions) {
      children.push(
        React.createElement('div', {
          key: 'actions',
          style: {
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: theme.spacing?.lg || '24px'
          }
        }, actions)
      );
    }

    return React.createElement('form', {
      ref: forwardedRef || this.formRef,
      className: cx('composed-form', className),
      style: this.getFormStyles(),
      onSubmit: this.handleSubmit,
      'data-testid': testId
    }, children);
  }
}

// Set display name for forwardRef wrapper
ComposedForm.displayName = 'ComposedForm';

export default ComposedForm;
export { ComposedFormComponent as Form };
