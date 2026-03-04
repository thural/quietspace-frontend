/**
 * PureCommentForm Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for comment form with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No service imports or business logic
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureCommentFormProps,
  IPureCommentFormState,
  IFormData,
  IValidationErrors
} from './interfaces/IPureCommentForm';
import {
  createCommentFormStyles,
  title,
  formField,
  buttonContainer,
  primaryButton,
  secondaryButton,
  errorMessage,
  validationError
} from './styles/PureCommentForm.styles';

import { Input } from '../../interactive/Input';
import { Container } from '../../layout/Container';

/**
 * PureCommentForm class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All comment logic is handled by the parent container.
 */
class PureCommentForm extends PureComponent<IPureCommentFormProps, IPureCommentFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureCommentFormProps> = {
    showCancelButton: false,
    className: '',
    testId: 'pure-comment-form'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureCommentFormProps} props - Component props
   */
  constructor(props: IPureCommentFormProps) {
    super(props);

    this.state = {
      fieldErrors: {}
    };

    // Explicit method binding for enterprise patterns
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureCommentForm: theme prop is required for enterprise consistency');
    }

    if (!this.props.onSubmit) {
      throw new Error('PureCommentForm: onSubmit prop is required');
    }
  }

  /**
   * Handles input changes with validation
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = event.target;
    const { fieldErrors } = this.state;

    // Clear field error when user starts typing
    const newFieldErrors = { ...fieldErrors };
    if (newFieldErrors[name as keyof typeof newFieldErrors]) {
      delete newFieldErrors[name as keyof typeof newFieldErrors];
    }

    this.setState({ fieldErrors: newFieldErrors });

    // Notify parent of change
    if (this.props.onInputChange) {
      const formData = this.getFormData();
      this.props.onInputChange(formData);
    }
  };

  /**
   * Handles form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSubmit = (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { onSubmit, onValidationError } = this.props;

    // Validate form
    const validationErrors = this.validateForm();

    if (Object.keys(validationErrors).length > 0) {
      this.setState({ fieldErrors: validationErrors });

      if (onValidationError) {
        onValidationError(validationErrors);
      }
      return;
    }

    // Submit form data to parent
    const formData = this.getFormData();
    return onSubmit(formData);
  };

  /**
   * Handles cancel button click
   */
  private handleCancel = (): void => {
    const { onCancel } = this.props;

    if (onCancel) {
      onCancel();
    }
  };

  /**
   * Validates form fields
   * @returns {IValidationErrors} Validation errors object
   */
  private validateForm = (): IValidationErrors => {
    const formData = this.getFormData();
    const fieldErrors: IValidationErrors = {};

    // Comment validation
    if (!formData.text.trim()) {
      fieldErrors.text = 'Comment cannot be empty';
    } else if (formData.text.length < 3) {
      fieldErrors.text = 'Comment must be at least 3 characters';
    } else if (formData.text.length > 1000) {
      fieldErrors.text = 'Comment must be less than 1000 characters';
    }

    return fieldErrors;
  };

  /**
   * Gets current form data from DOM
   * @returns {IFormData} Current form data
   */
  private getFormData = (): IFormData => {
    const form = document.querySelector(`[data-testid="${this.props.testId}"] form`) as HTMLFormElement;
    if (!form) return { text: '' };

    const textInput = form.querySelector('input[name="text"]') as HTMLInputElement;

    return {
      text: textInput?.value || ''
    };
  };

  /**
   * Renders error message
   * @returns {ReactNode | null} Error component
   */
  private renderError(): ReactNode | null {
    const { error, isError } = this.props;

    if (!isError || !error) return null;

    const errorStyles = errorMessage({ theme: this.props.theme });

    return (
      <div className={errorStyles}>
        {error}
      </div>
    );
  }

  /**
   * Renders form content
   * @returns {ReactNode} Form content
   */
  private renderForm(): ReactNode {
    const { theme, isLoading, showCancelButton } = this.props;
    const { fieldErrors: stateFieldErrors } = this.state;

    // Merge prop errors with state errors
    const fieldErrors = { ...stateFieldErrors, ...(this.props.validationErrors || {}) };

    const containerStyles = createCommentFormStyles({ variant: 'default', size: 'md', theme });
    const titleStyles = title({ theme });
    const formFieldStyles = formField({ theme });
    const buttonContainerStyles = buttonContainer({ theme });
    const primaryButtonStyles = primaryButton({ theme, isLoading });
    const secondaryButtonStyles = secondaryButton({ theme });
    const validationErrorStyles = validationError({ theme });

    return (
      <div className={cx(containerStyles)}>
        <h2 className={titleStyles}>Add Comment</h2>

        <form onSubmit={this.handleSubmit}>
          <div className={formFieldStyles}>
            <Input
              placeholder="Write a comment..."
              name="text"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="Comment text"
              aria-invalid={!!fieldErrors.text}
              aria-describedby={fieldErrors.text ? 'text-error' : undefined}
            />
            {fieldErrors.text && (
              <div id="text-error" className={validationErrorStyles}>
                {fieldErrors.text}
              </div>
            )}
          </div>

          <div className={buttonContainerStyles}>
            <button
              className={primaryButtonStyles}
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
            >
              {isLoading ? 'Posting...' : 'Post Comment'}
            </button>

            {showCancelButton && (
              <button
                className={secondaryButtonStyles}
                onClick={this.handleCancel}
                type="button"
                aria-label="Cancel comment"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {this.renderError()}

        {this.props.children}
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { className, testId } = this.props;

    return (
      <div className={cx(className)} data-testid={testId}>
        {this.renderForm()}
      </div>
    );
  }
}

export default PureCommentForm;
