/**
 * Loading State Component
 * 
 * Enterprise-grade loading state component with consistent
 * loading indicator and message display. Eliminates
 * duplicate loading implementations across molecules.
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
import StatusIndicator from '../../atoms/StatusIndicator';
import { Animation } from '../Animation';

/**
 * Loading State Props
 */
export interface ILoadingStateProps {
  /** Theme tokens */
  theme?: ThemeTokens;
  /** Loading message to display */
  message?: string;
  /** Loading variant */
  variant?: 'default' | 'subtle' | 'overlay';
  /** Loading size */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom loading indicator */
  indicator?: ReactNode;
  /** Show spinner animation */
  showSpinner?: boolean;
  /** Position of the loading content */
  position?: 'center' | 'left' | 'right';
}

/**
 * Loading State Component
 * 
 * A reusable loading state molecule that provides consistent
 * loading indicators and messages across the UI library.
 * Follows atomic design principles as a molecule component.
 */
export class LoadingState extends React.PureComponent<ILoadingStateProps> {
  static defaultProps: Partial<ILoadingStateProps> = {
    variant: 'default',
    size: 'md',
    showSpinner: true,
    position: 'center',
    message: 'Loading...'
  };

  /**
   * Get loading state styles
   */
  private getLoadingStyles = (): string => {
    const { variant, size, position } = this.props;
    const theme = this.props.theme || {} as ThemeTokens;

    const baseStyles = css`
      display: flex;
      align-items: center;
      justify-content: ${position === 'center' ? 'center' : position === 'left' ? 'flex-start' : 'flex-end'};
      gap: ${theme.spacing?.sm || '8px'};
      padding: ${theme.spacing?.md || '16px'};
      border-radius: ${theme.radius?.md || '8px'};
      transition: all 0.2s ease-in-out;
    `;

    const variantStyles = {
      default: css`
        background: ${theme.colors?.background?.secondary || '#f8fafc'};
        border: 1px solid ${theme.colors?.border?.primary || '#e2e8f0'};
      `,
      subtle: css`
        background: transparent;
        border: none;
      `,
      overlay: css`
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(4px);
        border: 1px solid ${theme.colors?.border?.primary || '#e2e8f0'};
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      `
    };

    const sizeStyles = {
      sm: css`
        padding: ${theme.spacing?.sm || '8px'};
        font-size: ${theme.typography?.fontSize?.sm || '14px'};
      `,
      md: css`
        padding: ${theme.spacing?.md || '16px'};
        font-size: ${theme.typography?.fontSize?.md || '16px'};
      `,
      lg: css`
        padding: ${theme.spacing?.lg || '24px'};
        font-size: ${theme.typography?.fontSize?.lg || '18px'};
      `
    };

    return css`
      ${baseStyles}
      ${variantStyles[variant || 'default']}
      ${sizeStyles[size || 'md']}
    `;
  };

  /**
   * Get loading indicator
   */
  private getLoadingIndicator = (): ReactNode => {
    const { indicator, showSpinner, size, variant } = this.props;

    if (indicator) {
      return indicator;
    }

    if (!showSpinner) {
      return null;
    }

    return (
      <StatusIndicator
        theme={this.props.theme}
        status="loading"
        size={size}
        variant={variant === 'overlay' ? 'subtle' : 'default'}
      />
    );
  };

  /**
   * Get loading message
   */
  private getLoadingMessage = (): ReactNode => {
    const { message, size } = this.props;

    if (!message) {
      return null;
    }

    const textVariant = size === 'sm' ? 'caption' : size === 'lg' ? 'body1' : 'body2';

    return (
      <Text
        theme={this.props.theme}
        variant={textVariant}
        color="secondary"
      >
        {message}
      </Text>
    );
  };

  /**
   * Render loading state
   */
  public override render(): ReactNode {
    const {
      theme,
      className,
      testId,
      message,
      variant,
      size,
      position,
      indicator,
      showSpinner
    } = this.props;

    // Validate props
    if (!showSpinner && !message && !indicator) {
      return null;
    }

    const loadingStyles = this.getLoadingStyles();
    const loadingIndicator = this.getLoadingIndicator();
    const loadingMessage = this.getLoadingMessage();

    // Combine class names
    const combinedClassName = [
      'loading-state',
      `loading-state--${variant || 'default'}`,
      `loading-state--${size || 'md'}`,
      `loading-state--${position || 'center'}`,
      loadingStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Animation
        theme={theme}
        type="fadeIn"
        trigger="onMount"
        duration="fast"
        easing="easeInOut"
      >
        <Container
          variant="default"
          className={combinedClassName}
          data-testid={testId}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: theme?.spacing.sm || '8px',
            padding: theme?.spacing.md || '16px',
            borderRadius: theme?.radius.md || '8px',
            backgroundColor: variant === 'subtle' ? theme?.colors.background.secondary : 'transparent',
            border: variant === 'subtle' ? `1px solid ${theme?.colors.border.light}` : 'none',
          }}
        >
          {loadingIndicator}
          {loadingMessage}
        </Container>
      </Animation>
    );
  }
}

export default LoadingState;
