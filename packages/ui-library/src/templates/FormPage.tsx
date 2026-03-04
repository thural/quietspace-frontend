/**
 * Form Page Template - Form-based page template with form layout
 *
 * Provides a form-based page layout where the main content is displayed
 * within a structured form. Composes form components with advanced form
 * management and page-level controls.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 *
 * @author QuietSpace UI Library
 * @version 6.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import {PureComponent, ReactNode} from 'react';
import {css, cx} from '@emotion/css';
import type {BaseComponentProps, ComponentSize} from '../utils/types';
// Import atoms for atomic composition
import Container from '../atoms/Container';
import Text from '../atoms/Text';
import Button from '../atoms/Button';
import LoadingState from '../molecules/LoadingState/LoadingState';
import ErrorState from '../molecules/ErrorState/ErrorState';
import { FormState } from '../molecules/FormState';

/**
 * Form page configuration interface
 */
export interface IFormPageConfig {
  /** Page title */
  title?: ReactNode;

  /** Page subtitle */
  subtitle?: ReactNode;

  /** Form description */
  description?: ReactNode;

  /** Show back button */
  showBackButton?: boolean;

  /** Show save button */
  showSaveButton?: boolean;

  /** Show reset button */
  showResetButton?: boolean;

  /** Form size */
  size?: ComponentSize;

  /** Loading state */
  loading?: boolean;

  /** Error state */
  error?: string;
}

/**
 * Form Page Template Props
 */
export interface IFormPageProps extends BaseComponentProps {
  /** Form page configuration */
  config?: IFormPageConfig;

  /** Page content */
  children?: ReactNode;

  /** Form submit handler */
  onSubmit?: (data: Record<string, any>) => void;

  /** Back button handler */
  onBack?: () => void;

  /** Save button handler */
  onSave?: (data: Record<string, any>) => void;

  /** Reset button handler */
  onReset?: () => void;

  /** Use FormState molecule instead of traditional implementation */
  useFormState?: boolean;

  /** Form fields configuration for FormState */
  formFields?: Array<{
    name: string;
    label: string;
    type: string;
    required?: boolean;
    placeholder?: string;
    validation?: Array<{
      type: string;
      message: string;
      params?: any;
    }>;
  }>;
}

/**
 * Form Page Template State
 */
export interface IFormPageState {
  /** Loading state */
  loading: boolean;

  /** Error state */
  error: string | null;

  /** Form data */
  formData: Record<string, any>;
}

/**
 * Form Page Template - Enterprise form page with structured layout
 */
export class FormPage extends PureComponent<IFormPageProps, IFormPageState> {
  constructor(props: IFormPageProps) {
    super(props);

    this.state = {
      loading: false,
      error: null,
      formData: {}
    };
  }

  /**
   * Handle form submission
   */
  private handleSubmit = (data: Record<string, any>): void => {
    const { onSubmit } = this.props;

    try {
      this.setState({ loading: true, error: null });

      if (onSubmit) {
        await onSubmit(data);
      }

      this.setState({ loading: false });
    } catch (error) {
      this.setState({
        loading: false,
        error: error instanceof Error ? error.message : 'Form submission failed'
      });
    }
  };

  /**
   * Handle back button
   */
  private handleBack = (): void => {
    const { onBack } = this.props;

    if (onBack) {
      onBack();
    }
  };

  /**
   * Handle save button
   */
  private handleSave = (): void => {
    const { onSave, formData } = this.state;

    try {
      this.setState({ loading: true, error: null });

      if (onSave) {
        onSave(formData);
      }

      this.setState({ loading: false });
    } catch (error) {
      this.setState({
        loading: false,
        error: error instanceof Error ? error.message : 'Save failed'
      });
    }
  };

  /**
   * Handle reset button
   */
  private handleReset = (): void => {
    const { onReset } = this.props;

    this.setState({
      formData: {},
      error: null
    });

    if (onReset) {
      onReset();
    }
  };

  /**
   * Handle form data change
   */
  private handleFormChange = (field: string, value: any): void => {
    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [field]: value
      }
    }));
  };

  /**
   * Create form page styles
   */
  private createFormPageStyles = () => {
    const { theme } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      font-family: ${theme.typography.fontFamily.primary};
    `;
  };

  /**
   * Create header styles
   */
  private createHeaderStyles = () => {
    const { theme } = this.props;

    return css`
      padding: ${theme.spacing.xl} ${theme.spacing.lg};
      border-bottom: 1px solid ${theme.colors.border.light};
      background: ${theme.colors.background.secondary};

      h1 {
        margin: 0 0 ${theme.spacing.md} 0;
        font-size: ${theme.typography.fontSize.xl};
        font-weight: ${theme.typography.fontWeight.bold};
        color: ${theme.colors.text.primary};
      }

      p {
        margin: ${theme.spacing.sm} 0 0 0;
        font-size: ${theme.typography.fontSize.md};
        color: ${theme.colors.text.secondary};
      }
    `;
  };

  /**
   * Create content styles
   */
  private createContentStyles = () => {
    const { theme } = this.props;

    return css`
      flex: 1;
      padding: ${theme.spacing.lg};
      overflow-y: auto;
    `;
  };

  /**
   * Create form styles
   */
  private createFormStyles = () => {
    const { theme } = this.props;

    return css`
      background: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.lg};
      padding: ${theme.spacing.lg};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      border: 1px solid ${theme.colors.border.light};
    `;
  };

  /**
   * Create actions styles
   */
  private createActionsStyles = () => {
    const { theme } = this.props;

    return css`
      display: flex;
      gap: ${theme.spacing.md};
      justify-content: flex-end;
      padding-top: ${theme.spacing.lg};
      border-top: 1px solid ${theme.colors.border.light};
      margin-top: ${theme.spacing.lg};
    `;
  };

  /**
   * Create button styles
   */
  private createButtonStyles = (variant: 'primary' | 'secondary' = 'primary') => {
    const { theme } = this.props;

    return css`
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      border-radius: ${theme.radius.md};
      border: none;
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeight.medium};
      cursor: pointer;
      transition: all 0.2s ease;

      ${variant === 'primary' ? css`
        background: ${theme.colors.brand?.[500] || '#007bff'};
        color: white;

        &:hover {
          background: ${theme.colors.brand?.[600] || '#0056b3'};
        }
      ` : css`
        background: ${theme.colors.background?.secondary || '#f8f9fa'};
        color: ${theme.colors.text?.primary || '#212529'};
        border: 1px solid ${theme.colors.border?.light || '#dee2e6'};

        &:hover {
          background: ${theme.colors.background?.tertiary || '#e9ecef'};
        }
      `}

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `;
  };

  /**
   * Render form using FormState molecule (enhanced version)
   */
  private renderFormState = (): ReactNode => {
    const { config, theme, onSubmit, onSave, className, testId, size = 'md', formFields } = this.props;

    return (
      <Container
        variant="default"
        className={cx('form-page', 'form-page-enhanced', this.createFormPageStyles(), className)}
        testId={testId}
      >
        {/* Header */}
        <Container variant="default" className={this.createHeaderStyles()}>
          {config?.title && (
            <Text variant="h1">{config.title}</Text>
          )}

          {config?.subtitle && (
            <Text variant="body1">{config.subtitle}</Text>
          )}

          {config?.description && (
            <Text variant="body2">{config.description}</Text>
          )}
        </Container>

        {/* Form Content */}
        <Container variant="default" className={this.createContentStyles()}>
          {formFields && (
            <FormState
              theme={theme}
              fields={formFields}
              onSubmit={async (formData) => {
                if (onSubmit) {
                  await onSubmit(formData.values);
                }
              }}
              validateOnChange={true}
              validateOnBlur={true}
              showErrors={true}
            />
          )}
          
          {/* Back button */}
          {config?.showBackButton && (
            <Button
              variant="secondary"
              size="md"
              onClick={this.handleBack}
              theme={theme}
            >
              <Text variant="body2">Back</Text>
            </Button>
          )}

          {/* Save button */}
          {config?.showSaveButton && (
            <Button
              variant="primary"
              size="md"
              onClick={this.handleSave}
              theme={theme}
            >
              <Text variant="body2">Save</Text>
            </Button>
          )}

          {/* Submit button */}
          {config?.showSubmitButton && (
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                // FormState handles submission internally
              }}
              theme={theme}
            >
              <Text variant="body2">Submit</Text>
            </Button>
          )}
        </Container>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      config,
      children,
      className,
      testId,
      size = 'md',
      loading: externalLoading,
      error: externalError,
      useFormState = false,
      formFields
    } = this.props;

    // Use FormState molecule if enabled
    if (useFormState && formFields) {
      return this.renderFormState();
    }

    const { loading, error, formData } = this.state;

    const finalLoading = externalLoading || loading;
    const finalError = externalError || error;

    return (
      <Container
        variant="default"
        className={cx('form-page', this.createFormPageStyles(), className)}
        testId={testId}
      >
        {/* Header */}
        <Container variant="default" className={this.createHeaderStyles()}>
          {config?.title && (
            <Text variant="h1">{config.title}</Text>
          )}

          {config?.subtitle && (
            <Text variant="body1">{config.subtitle}</Text>
          )}

          {config?.description && (
            <Text variant="body2">{config.description}</Text>
          )}
        </Container>

        {/* Content */}
        <Container variant="default" className={this.createContentStyles()}>
          {/* Back button */}
          {config?.showBackButton && (
            <Button
              variant="secondary"
              size="md"
              onClick={this.handleBack}
              disabled={finalLoading}
              theme={this.props.theme}
            >
              <Text variant="body2">Back</Text>
            </Button>
          )}

          {/* Form content */}
          <Container variant="default" className={this.createFormStyles()}>
            {finalError && (
              <ErrorState
                theme={this.props.theme}
                message={finalError}
                variant="subtle"
                size="md"
                className="formpage-error"
              />
            )}

            {finalLoading && (
              <LoadingState
                theme={this.props.theme}
                message="Processing form..."
                variant="subtle"
                size="lg"
                className="formpage-loading"
              />
            )}

            {!finalLoading && !finalError && children}
          </Container>

          {/* Actions */}
          <Container variant="default" className={this.createActionsStyles()}>
            {config?.showResetButton && (
              <Button
                variant="secondary"
                size="md"
                onClick={this.handleReset}
                disabled={finalLoading}
                theme={this.props.theme}
              >
                <Text variant="body2">Reset</Text>
              </Button>
            )}

            {config?.showSaveButton && (
              <Button
                variant="primary"
                size="md"
                onClick={this.handleSave}
                disabled={finalLoading}
                loading={finalLoading}
                theme={this.props.theme}
              >
                <Text variant="body2">{finalLoading ? 'Saving...' : 'Save'}</Text>
              </Button>
            )}
          </Container>
        </Container>
      </Container>
    );
  }
}

export default FormPage;
