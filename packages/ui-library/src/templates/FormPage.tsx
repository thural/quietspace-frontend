/**
 * Form Page Template - Complete form page composed of EnhancedForm organism and navigation
 * 
 * Provides a complete form page layout with form submission, validation,
 * navigation, and comprehensive form management. Composes EnhancedForm organism
 * with additional navigation and layout components.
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
import EnhancedForm from '../organisms/form/EnhancedForm';
import type { IFormFieldConfig, IEnhancedFormProps } from '../organisms/form/EnhancedForm';

/**
 * Form page configuration interface
 */
export interface IFormPageConfig {
  /** Form title */
  title?: ReactNode;

  /** Form description */
  description?: ReactNode;

  /** Form fields configuration */
  fields: IFormFieldConfig[];

  /** Navigation content */
  navigation?: ReactNode;

  /** Sidebar content */
  sidebar?: ReactNode;

  /** Footer content */
  footer?: ReactNode;

  /** Whether to show navigation */
  showNavigation?: boolean;

  /** Whether to show sidebar */
  showSidebar?: boolean;

  /** Whether to show footer */
  showFooter?: boolean;

  /** Form layout style */
  layout?: 'single-column' | 'two-column' | 'sidebar';

  /** Whether form is in loading state */
  loading?: boolean;

  /** Whether form is read-only */
  readOnly?: boolean;

  /** Form submission state */
  submissionState?: 'idle' | 'submitting' | 'success' | 'error';

  /** Success message */
  successMessage?: string;

  /** Error message */
  errorMessage?: string;
}

/**
 * Form page props interface
 */
export interface IFormPageProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Form page configuration */
  config: IFormPageConfig;

  /** Component size */
  size?: ComponentSize;

  /** Page padding */
  padding?: ComponentSize;

  /** Maximum width for form content */
  maxWidth?: string | number;

  /** Whether to show breadcrumbs */
  showBreadcrumbs?: boolean;

  /** Breadcrumb items */
  breadcrumbs?: Array<{ label: string; href?: string }>;

  /** Form submission handler */
  onSubmit?: (values: Record<string, any>) => Promise<void> | void;

  /** Form change handler */
  onChange?: (values: Record<string, any>) => void;

  /** Form validation handler */
  onValidate?: (values: Record<string, any>) => Record<string, string>;

  /** Cancel handler */
  onCancel?: () => void;

  /** Reset handler */
  onReset?: () => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form Page Template - Template for complete form pages
 */
class FormPage extends PureComponent<IFormPageProps> {
  /**
   * Handle form submission
   */
  private handleSubmit = async (values: Record<string, any>) => {
    if (this.props.onSubmit) {
      try {
        await this.props.onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
  };

  /**
   * Handle form change
   */
  private handleChange = (values: Record<string, any>) => {
    if (this.props.onChange) {
      this.props.onChange(values);
    }
  };

  /**
   * Handle form validation
   */
  private handleValidate = (values: Record<string, any>) => {
    if (this.props.onValidate) {
      return this.props.onValidate(values);
    }
    return {};
  };

  /**
   * Handle cancel
   */
  private handleCancel = () => {
    if (this.props.onCancel) {
      this.props.onCancel();
    }
  };

  /**
   * Handle reset
   */
  private handleReset = () => {
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  /**
   * Create form page styles
   */
  private createFormPageStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { config } = this.props;

    return css`
      .form-page {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        padding: ${this.getPaddingValue()};
        
        /* Page header */
        .form-page-header {
          margin-bottom: ${theme.spacing.xl};
          
          .form-title {
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.sm};
          }
          
          .form-description {
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.secondary};
            line-height: ${theme.typography.lineHeight.relaxed};
          }
        }
        
        /* Breadcrumbs */
        .form-breadcrumbs {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.lg};
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          
          .breadcrumb-item {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            
            &:not(:last-child)::after {
              content: '/';
              color: ${theme.colors.neutral[400]};
            }
            
            a {
              color: ${theme.colors.brand[600]};
              text-decoration: none;
              
              &:hover {
                color: ${theme.colors.brand[700]};
                text-decoration: underline;
              }
            }
          }
        }
        
        /* Form content wrapper */
        .form-content-wrapper {
          display: flex;
          gap: ${theme.spacing.xl};
          flex: 1;
          
          ${config.layout === 'single-column' && css`
            flex-direction: column;
            max-width: ${this.getMaxWidthValue()};
            margin: 0 auto;
          `}
          
          ${config.layout === 'two-column' && css`
            flex-direction: row;
            max-width: ${this.getMaxWidthValue()};
            margin: 0 auto;
            
            @media (max-width: 768px) {
              flex-direction: column;
            }
          `}
          
          ${config.layout === 'sidebar' && css`
            position: relative;
          `}
        }
        
        /* Main form area */
        .form-main {
          flex: 1;
          
          ${config.layout === 'sidebar' && css`
            max-width: ${this.getMaxWidthValue()};
          `}
        }
        
        /* Sidebar */
        .form-sidebar {
          width: 300px;
          flex-shrink: 0;
          
          ${config.layout === 'sidebar' && css`
            position: sticky;
            top: ${theme.spacing.lg};
            height: fit-content;
          `}
          
          @media (max-width: 768px) {
            width: 100%;
          }
        }
        
        /* Navigation */
        .form-navigation {
          margin-bottom: ${theme.spacing.xl};
        }
        
        /* Footer */
        .form-footer {
          margin-top: ${theme.spacing.xl};
          padding-top: ${theme.spacing.lg};
          border-top: 1px solid ${theme.colors.border.light};
        }
        
        /* Loading overlay */
        .form-loading-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: ${theme.colors.background.primary}80;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }
        
        /* Submission states */
        .form-success-message {
          background-color: #f0f9ff;
          border: 1px solid #e0f2fe;
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.md};
          margin-bottom: ${theme.spacing.lg};
          color: #0c4a6e;
        }
        
        .form-error-message {
          background-color: #fef2f2;
          border: 1px solid #fee2e2;
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.md};
          margin-bottom: ${theme.spacing.lg};
          color: #991b1b;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          padding: ${theme.spacing.md};
          
          .form-page-header {
            margin-bottom: ${theme.spacing.lg};
            
            .form-title {
              font-size: ${theme.typography.fontSize.xl};
            }
          }
          
          .form-content-wrapper {
            gap: ${theme.spacing.lg};
          }
        }
      }
    `;
  };

  /**
   * Get padding value based on size prop
   */
  private getPaddingValue = (): string => {
    const { padding = 'lg', theme } = this.props;

    switch (padding) {
      case 'xs':
        return theme.spacing.xs;
      case 'sm':
        return theme.spacing.sm;
      case 'md':
        return theme.spacing.md;
      case 'lg':
        return theme.spacing.lg;
      case 'xl':
        return theme.spacing.xl;
      default:
        return theme.spacing.lg;
    }
  };

  /**
   * Get max width value
   */
  private getMaxWidthValue = (): string => {
    const { maxWidth = '800px' } = this.props;
    return typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth;
  };

  public override render(): ReactNode {
    const {
      config,
      size = 'md',
      showBreadcrumbs = false,
      breadcrumbs = [],
      className = '',
      testId
    } = this.props;

    return (
      <div
        className={cx('form-page', this.createFormPageStyles(), className)}
        data-testid={testId}
      >
        {/* Breadcrumbs */}
        {showBreadcrumbs && breadcrumbs.length > 0 && (
          <div className="form-breadcrumbs">
            {breadcrumbs.map((item, index) => (
              <div key={index} className="breadcrumb-item">
                {item.href ? (
                  <a href={item.href}>{item.label}</a>
                ) : (
                  <span>{item.label}</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Page header */}
        {(config.title || config.description) && (
          <div className="form-page-header">
            {config.title && (
              <h1 className="form-title">{config.title}</h1>
            )}
            {config.description && (
              <p className="form-description">{config.description}</p>
            )}
          </div>
        )}

        {/* Navigation */}
        {config.showNavigation && config.navigation && (
          <div className="form-navigation">
            {config.navigation}
          </div>
        )}

        {/* Form content wrapper */}
        <div className="form-content-wrapper">
          {/* Main form area */}
          <div className="form-main">
            {/* Success message */}
            {config.submissionState === 'success' && config.successMessage && (
              <div className="form-success-message">
                {config.successMessage}
              </div>
            )}

            {/* Error message */}
            {config.submissionState === 'error' && config.errorMessage && (
              <div className="form-error-message">
                {config.errorMessage}
              </div>
            )}

            {/* Enhanced Form */}
            <EnhancedForm
              fields={config.fields}
              onSubmit={this.handleSubmit}
              onValidate={this.handleValidate}
              loading={config.loading}
              readOnly={config.readOnly}
              submitText={config.submissionState === 'submitting' ? 'Submitting...' : 'Submit'}
              theme={this.props.theme}
            />

            {/* Loading overlay */}
            {config.loading && (
              <div className="form-loading-overlay">
                <div>Loading...</div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          {config.showSidebar && config.sidebar && (
            <div className="form-sidebar">
              {config.sidebar}
            </div>
          )}
        </div>

        {/* Footer */}
        {config.showFooter && config.footer && (
          <div className="form-footer">
            {config.footer}
          </div>
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for FormPage
 */
const FormPageWithRef = forwardRef<HTMLDivElement, IFormPageProps>(
  (props, ref) => {
    return <FormPage {...props} ref={ref as any} />;
  }
);

FormPageWithRef.displayName = 'FormPage';

export default FormPageWithRef;
