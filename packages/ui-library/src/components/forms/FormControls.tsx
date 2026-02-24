/**
 * FormControls Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for form controls that follows enterprise patterns:
 * - React.PureComponent for performance optimization
 * - Direct theme token access (zero utility function overhead)
 * - Comprehensive prop interface with full TypeScript support
 * - Accessibility features with ARIA support
 * - Loading and disabled states
 * - Multiple button variants
 * - Keyboard navigation support
 * 
 * @author QuietSpace Frontend Team
 * @version 3.0.0
 * @since 2026-02-23
 */

import React, { PureComponent, ReactNode, FormEvent } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for FormControls component
 */
export interface IFormControlsProps {
  /** Whether form is currently submitting */
  isLoading: boolean;
  /** Whether submit button should be disabled */
  isDisabled: boolean;
  /** Function to handle form submission */
  handleSubmit: (e: FormEvent) => void;
  /** Submit button text */
  submitText?: string;
  /** Loading text */
  loadingText?: string;
  /** Theme tokens object */
  theme: ThemeTokens;
  /** CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Layout variant */
  variant?: 'default' | 'compact' | 'mobile';
  /** Show cancel button */
  showCancel?: boolean;
  /** Cancel button text */
  cancelText?: string;
  /** Function to handle cancel */
  onCancel?: () => void;
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * State for FormControls component
 */
interface IFormControlsState {
  isPressed: boolean;
}

/**
 * FormControls class component with enterprise patterns
 */
class FormControls extends PureComponent<IFormControlsProps, IFormControlsState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IFormControlsProps> = {
    isLoading: false,
    isDisabled: false,
    submitText: 'Submit',
    loadingText: 'Submitting...',
    variant: 'default',
    showCancel: false,
    cancelText: 'Cancel',
    size: 'md',
    testId: 'form-controls'
  };

  /**
   * Constructor with proper initialization
   * @param {IFormControlsProps} props - Component props
   */
  constructor(props: IFormControlsProps) {
    super(props);

    this.state = {
      isPressed: false
    };

    // Explicit method binding for enterprise patterns
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, handleSubmit } = this.props;

    if (!theme) {
      throw new Error('FormControls: theme prop is required for enterprise consistency');
    }

    if (!handleSubmit || typeof handleSubmit !== 'function') {
      throw new Error('FormControls: handleSubmit prop is required and must be a function');
    }
  }

  /**
   * Creates styles for the component based on props and state
   * @returns {Object} Style object for component elements
   */
  private createStyles = () => {
    const { theme, variant, size } = this.props;
    const { isPressed } = this.state;

    // Size configurations
    const sizeConfig = {
      sm: {
        padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
        fontSize: theme.typography.fontSize.sm,
        minHeight: '32px'
      },
      md: {
        padding: `${theme.spacing.sm} ${theme.spacing.md}`,
        fontSize: theme.typography.fontSize.base,
        minHeight: '40px'
      },
      lg: {
        padding: `${theme.spacing.md} ${theme.spacing.lg}`,
        fontSize: theme.typography.fontSize.lg,
        minHeight: '48px'
      }
    };

    const sizeKey = size as keyof typeof sizeConfig;
    const currentSize = sizeConfig[sizeKey];

    // Layout configurations
    const layoutConfig = {
      default: {
        flexDirection: 'row' as const,
        gap: theme.spacing.sm,
        justifyContent: 'flex-end' as const
      },
      compact: {
        flexDirection: 'row' as const,
        gap: theme.spacing.xs,
        justifyContent: 'flex-end' as const
      },
      mobile: {
        flexDirection: 'column' as const,
        gap: theme.spacing.sm,
        justifyContent: 'stretch' as const
      }
    };

    const layoutKey = variant as keyof typeof layoutConfig;
    const currentLayout = layoutConfig[layoutKey];

    // Container styles
    const containerStyles = css`
      display: flex;
      flex-direction: ${currentLayout.flexDirection};
      gap: ${currentLayout.gap};
      justify-content: ${currentLayout.justifyContent};
      align-items: center;
      width: 100%;
    `;

    // Button styles
    const buttonStyles = css`
      padding: ${currentSize.padding};
      border: none;
      border-radius: ${theme.radius.md};
      font-size: ${currentSize.fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      font-family: ${theme.typography.fontFamily.sans[0]};
      line-height: 1.2;
      cursor: ${this.props.isDisabled ? 'not-allowed' : 'pointer'};
      transition: all 0.2s ease;
      min-height: ${currentSize.minHeight};
      position: relative;
      user-select: none;
      
      ${isPressed && !this.props.isDisabled && `
        transform: scale(0.98);
      `}
      
      &:focus-visible {
        outline: ${theme.border.sm} solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `;

    // Submit button styles
    const submitButtonStyles = css`
      background-color: ${this.props.isLoading
        ? theme.colors.text.secondary
        : this.props.isDisabled
          ? theme.colors.background.tertiary
          : theme.colors.brand[500]
      };
      color: ${this.props.isLoading || this.props.isDisabled
        ? theme.colors.text.secondary
        : theme.colors.background.primary
      };
      
      &:hover {
        background-color: ${this.props.isLoading || this.props.isDisabled
        ? theme.colors.text.secondary
        : theme.colors.brand[600]
      };
      }
      
      &:focus-visible {
        outline-color: ${theme.colors.brand[500]};
      }
    `;

    // Cancel button styles
    const cancelButtonStyles = css`
      background-color: transparent;
      color: ${theme.colors.text.secondary};
      border: ${theme.border.sm} solid ${theme.colors.border.light};
      
      &:hover {
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
        border-color: ${theme.colors.border.medium};
      }
      
      &:focus-visible {
        outline-color: ${theme.colors.brand[500]};
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `;

    // Loading spinner styles
    const spinnerStyles = css`
      width: 16px;
      height: 16px;
      border: 2px solid ${theme.colors.background.primary};
      border-top: 2px solid ${theme.colors.text.secondary};
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-right: ${theme.spacing.xs};
      
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;

    return {
      container: containerStyles,
      button: buttonStyles,
      submitButton: submitButtonStyles,
      cancelButton: cancelButtonStyles,
      spinner: spinnerStyles
    };
  };

  /**
   * Handles form submission
   * @param {FormEvent} event - Form submit event
   */
  private handleSubmit = (event: FormEvent): void => {
    const { isLoading, isDisabled, handleSubmit } = this.props;

    if (!isLoading && !isDisabled) {
      handleSubmit(event);
    }
  };

  /**
   * Handles mouse down event
   */
  private handleMouseDown = (): void => {
    if (!this.props.isDisabled) {
      this.setState({ isPressed: true });
    }
  };

  /**
   * Handles mouse up event
   */
  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handles keyboard events
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    if ((event.key === 'Enter' || event.key === ' ') && !this.props.isDisabled) {
      event.preventDefault();
      this.handleSubmit(event as any);
    }
  };

  /**
   * Renders the loading spinner
   * @returns {ReactNode} Loading spinner component
   */
  private renderSpinner = (): ReactNode => {
    const { isLoading } = this.props;

    if (!isLoading) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <div className={styles.spinner} role="status" aria-label="Loading" />
    );
  };

  /**
   * Renders the submit button
   * @returns {ReactNode} Submit button component
   */
  private renderSubmitButton = (): ReactNode => {
    const { isLoading, isDisabled, submitText, loadingText } = this.props;
    const styles = this.createStyles();

    const buttonText = isLoading ? loadingText : submitText;
    const buttonDisabled = isLoading || isDisabled;

    return (
      <button
        type="submit"
        className={cx(styles.button, styles.submitButton)}
        disabled={buttonDisabled}
        onClick={this.handleSubmit}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onKeyDown={this.handleKeyDown}
        aria-disabled={buttonDisabled}
        aria-busy={isLoading}
      >
        {this.renderSpinner()}
        {buttonText}
      </button>
    );
  };

  /**
   * Renders the cancel button
   * @returns {ReactNode | null} Cancel button component
   */
  private renderCancelButton = (): ReactNode | null => {
    const { showCancel, cancelText, onCancel, isDisabled } = this.props;

    if (!showCancel) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <button
        type="button"
        className={cx(styles.button, styles.cancelButton)}
        disabled={isDisabled}
        onClick={onCancel}
        aria-disabled={isDisabled}
      >
        {cancelText}
      </button>
    );
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    // Validate props
    this.validateProps();

    const { className, testId } = this.props;
    const styles = this.createStyles();

    return (
      <div
        className={cx(styles.container, className)}
        data-testid={testId}
        data-component="form-controls"
      >
        {this.renderCancelButton()}
        {this.renderSubmitButton()}
      </div>
    );
  }
}

export default FormControls;
