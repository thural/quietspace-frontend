/**
 * Error State Component
 * 
 * Enterprise-grade error state component with consistent
 * error display and retry functionality. Eliminates
 * duplicate error handling implementations across molecules.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { css } from '@emotion/css';

// Import atoms for composition
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Error State Props
 */
export interface IErrorStateProps {
  /** Theme tokens */
  theme?: ThemeTokens;
  /** Error message to display */
  message: string;
  /** Error title */
  title?: string;
  /** Error variant */
  variant?: 'default' | 'critical' | 'warning' | 'subtle';
  /** Error size */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom error icon */
  icon?: ReactNode;
  /** Show retry button */
  showRetry?: boolean;
  /** Retry button text */
  retryText?: string;
  /** Retry callback function */
  onRetry?: () => void;
  /** Show dismiss button */
  showDismiss?: boolean;
  /** Dismiss callback function */
  onDismiss?: () => void;
  /** Additional actions */
  actions?: Array<{
    id: string;
    label: string;
    variant?: 'primary' | 'secondary' | 'outline';
    onClick: () => void;
  }>;
}

/**
 * Error State Component
 * 
 * A reusable error state molecule that provides consistent
 * error display and handling across the UI library.
 * Follows atomic design principles as a molecule component.
 */
export class ErrorState extends React.PureComponent<IErrorStateProps> {
  static defaultProps: Partial<IErrorStateProps> = {
    variant: 'default',
    size: 'md',
    showRetry: false,
    retryText: 'Retry',
    showDismiss: false
  };

  /**
   * Get error state styles
   */
  private getErrorStyles = (): string => {
    const { variant, size } = this.props;
    const theme = this.props.theme || {} as ThemeTokens;

    const baseStyles = css`
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: ${theme.spacing?.md || '16px'};
      padding: ${theme.spacing?.lg || '24px'};
      border-radius: ${theme.radius?.md || '8px'};
      transition: all 0.2s ease-in-out;
      text-align: center;
      min-height: 120px;
    `;

    const variantStyles = {
      default: css`
        background: ${theme.colors?.background?.secondary || '#f8fafc'};
        border: 1px solid ${theme.colors?.semantic?.error || '#ef4444'};
        color: ${theme.colors?.semantic?.error || '#ef4444'};
      `,
      critical: css`
        background: ${theme.colors?.semantic?.error || '#ef4444'}10;
        border: 2px solid ${theme.colors?.semantic?.error || '#ef4444'};
        color: ${theme.colors?.semantic?.error || '#ef4444'};
      `,
      warning: css`
        background: ${theme.colors?.semantic?.warning || '#f59e0b'}10;
        border: 1px solid ${theme.colors?.semantic?.warning || '#f59e0b'};
        color: ${theme.colors?.semantic?.warning || '#f59e0b'};
      `,
      subtle: css`
        background: transparent;
        border: none;
        color: ${theme.colors?.text?.secondary || '#4a5568'};
      `
    };

    const sizeStyles = {
      sm: css`
        padding: ${theme.spacing?.md || '16px'};
        font-size: ${theme.typography?.fontSize?.sm || '14px'};
        min-height: 80px;
      `,
      md: css`
        padding: ${theme.spacing?.lg || '24px'};
        font-size: ${theme.typography?.fontSize?.md || '16px'};
        min-height: 120px;
      `,
      lg: css`
        padding: ${theme.spacing?.xl || '32px'};
        font-size: ${theme.typography?.fontSize?.lg || '18px'};
        min-height: 160px;
      `
    };

    return css`
      ${baseStyles}
      ${variantStyles[variant || 'default']}
      ${sizeStyles[size || 'md']}
    `;
  };

  /**
   * Get error icon
   */
  private getErrorIcon = (): ReactNode => {
    const { icon, variant } = this.props;

    if (icon) {
      return icon;
    }

    const defaultIcons = {
      default: '⚠️',
      critical: '❌',
      warning: '⚠️',
      subtle: 'ℹ️'
    };

    return (
      <Text
        theme={this.props.theme}
        variant="h2"
        style={{ fontSize: '48px' }}
      >
        {defaultIcons[variant || 'default']}
      </Text>
    );
  };

  /**
   * Get error title
   */
  private getErrorTitle = (): ReactNode => {
    const { title, variant, size } = this.props;

    if (!title) {
      return null;
    }

    const titleVariant = size === 'sm' ? 'h4' : size === 'lg' ? 'h2' : 'h3';

    return (
      <Text
        theme={this.props.theme}
        variant={titleVariant}
        weight="semibold"
        color={variant === 'subtle' ? 'secondary' : 'primary'}
      >
        {title}
      </Text>
    );
  };

  /**
   * Get error message
   */
  private getErrorMessage = (): ReactNode => {
    const { message, variant, size } = this.props;

    const messageVariant = size === 'sm' ? 'caption' : size === 'lg' ? 'body1' : 'body2';

    return (
      <Text
        theme={this.props.theme}
        variant={messageVariant}
        color={variant === 'subtle' ? 'secondary' : 'primary'}
        style={{ lineHeight: 1.5 }}
      >
        {message}
      </Text>
    );
  };

  /**
   * Get error actions
   */
  private getErrorActions = (): ReactNode => {
    const { showRetry, retryText, onRetry, showDismiss, onDismiss, actions } = this.props;

    const actionButtons: ReactNode[] = [];

    // Retry button
    if (showRetry && onRetry) {
      actionButtons.push(
        <Button
          key="retry"
          theme={this.props.theme}
          variant="primary"
          size="sm"
          onClick={onRetry}
        >
          <Text variant="body2">{retryText}</Text>
        </Button>
      );
    }

    // Dismiss button
    if (showDismiss && onDismiss) {
      actionButtons.push(
        <Button
          key="dismiss"
          theme={this.props.theme}
          variant="outline"
          size="sm"
          onClick={onDismiss}
        >
          <Text variant="body2">Dismiss</Text>
        </Button>
      );
    }

    // Custom actions
    if (actions && actions.length > 0) {
      actions.forEach(action => {
        actionButtons.push(
          <Button
            key={action.id}
            theme={this.props.theme}
            variant={action.variant || 'secondary'}
            size="sm"
            onClick={action.onClick}
          >
            <Text variant="body2">{action.label}</Text>
          </Button>
        );
      });
    }

    if (actionButtons.length === 0) {
      return null;
    }

    return (
      <Container variant="default" style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        {actionButtons}
      </Container>
    );
  };

  /**
   * Render error state
   */
  public override render(): ReactNode {
    const {
      theme,
      className,
      testId,
      message,
      title,
      variant,
      size,
      icon,
      showRetry,
      retryText,
      onRetry,
      showDismiss,
      onDismiss,
      actions
    } = this.props;

    // Validate props
    if (!message) {
      return null;
    }

    const errorStyles = this.getErrorStyles();
    const errorIcon = this.getErrorIcon();
    const errorTitle = this.getErrorTitle();
    const errorMessage = this.getErrorMessage();
    const errorActions = this.getErrorActions();

    // Combine class names
    const combinedClassName = [
      'error-state',
      `error-state--${variant || 'default'}`,
      `error-state--${size || 'md'}`,
      errorStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
        role="alert"
        aria-label={title || 'Error'}
        aria-live="polite"
      >
        {errorIcon}
        {errorTitle}
        {errorMessage}
        {errorActions}
      </Container>
    );
  }
}

export default ErrorState;
