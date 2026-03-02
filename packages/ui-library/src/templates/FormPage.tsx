/**
 * Form Page Template - Form-based page template with form layout
 * 
 * Provides a form-based page layout where the main content is displayed
 * within a structured form. Composes form components with advanced form
 * management and page-level controls.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../utils/types';
import type { BaseComponentProps } from '../utils/types';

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

  public override render(): ReactNode {
    const {
      config,
      children,
      className,
      testId,
      size = 'md',
      loading: externalLoading,
      error: externalError
    } = this.props;

    const { loading, error, formData } = this.state;

    const finalLoading = externalLoading || loading;
    const finalError = externalError || error;

    return (
      <div
        className={cx('form-page', this.createFormPageStyles(), className)}
        data-testid={testId}
      >
        {/* Header */}
        <div className={this.createHeaderStyles()}>
          {config?.title && (
            <h1>{config.title}</h1>
          )}

          {config?.subtitle && (
            <p>{config.subtitle}</p>
          )}

          {config?.description && (
            <p>{config.description}</p>
          )}
        </div>

        {/* Content */}
        <div className={this.createContentStyles()}>
          {/* Back button */}
          {config?.showBackButton && (
            <button
              className={this.createButtonStyles('secondary')}
              onClick={this.handleBack}
              disabled={finalLoading}
            >
              Back
            </button>
          )}

          {/* Form content */}
          <div className={this.createFormStyles()}>
            {finalError && (
              <div
                css={css`
                  color: ${this.props.theme?.colors?.error || '#ff0000'};
                  background: ${this.props.theme?.colors?.errorBackground || '#ffebee'};
                  padding: ${this.props.theme?.spacing?.sm || '8px'};
                  border-radius: ${this.props.theme?.radius?.sm || '4px'};
                  margin-bottom: ${this.props.theme?.spacing?.md || '16px'};
                  text-align: center;
                `}
              >
                {finalError}
              </div>
            )}

            {finalLoading && (
              <div
                css={css`
                  text-align: center;
                  padding: ${this.props.theme?.spacing?.xl || '24px'};
                `}
              >
                Loading...
              </div>
            )}

            {!finalLoading && !finalError && children}
          </div>

          {/* Actions */}
          <div className={this.createActionsStyles()}>
            {config?.showResetButton && (
              <button
                className={this.createButtonStyles('secondary')}
                onClick={this.handleReset}
                disabled={finalLoading}
              >
                Reset
              </button>
            )}

            {config?.showSaveButton && (
              <button
                className={this.createButtonStyles('primary')}
                onClick={this.handleSave}
                disabled={finalLoading}
              >
                {finalLoading ? 'Saving...' : 'Save'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default FormPage;
