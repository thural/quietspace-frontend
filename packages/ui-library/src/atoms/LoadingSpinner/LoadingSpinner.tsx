import * as React from 'react';
import { PureComponent } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Loading Spinner Props
 */
export interface ILoadingSpinnerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Spinner type */
  type?: 'default' | 'dots' | 'pulse' | 'bounce';
  
  /** Spinner size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  
  /** Spinner color */
  color?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Animation duration in ms */
  duration?: number;
}

/**
 * Loading Spinner Component
 * 
 * Enterprise-grade loading spinner with multiple animation types.
 * Follows atomic design principles as a focused atom component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class LoadingSpinner extends PureComponent<ILoadingSpinnerProps> {
  static defaultProps: Partial<ILoadingSpinnerProps> = {
    type: 'default',
    size: 'md',
    color: 'currentColor',
    duration: 1000,
    testId: 'loading-spinner'
  };

  /**
   * Get spinner size in pixels
   */
  private getSpinnerSize = (): string => {
    const { theme, size } = this.props;
    
    const sizeMap: Record<string, string> = {
      xs: theme.typography.fontSize.xs,
      sm: theme.typography.fontSize.sm,
      md: theme.typography.fontSize.md,
      lg: theme.typography.fontSize.lg,
      xl: theme.typography.fontSize.xl
    };
    
    return sizeMap[size as string] || size || sizeMap.md;
  };

  /**
   * Render default spinner
   */
  private renderDefaultSpinner = (): React.ReactNode => {
    const { color, duration } = this.props;
    const spinnerSize = this.getSpinnerSize();
    
    return (
      <div
        className={css`
          width: ${spinnerSize};
          height: ${spinnerSize};
          border: 2px solid transparent;
          border-top: 2px solid ${color};
          border-radius: 50%;
          animation: spin ${duration}ms linear infinite;
        `}
      />
    );
  };

  /**
   * Render dots spinner
   */
  private renderDotsSpinner = (): React.ReactNode => {
    const { color, duration } = this.props;
    const dotSize = parseInt(this.getSpinnerSize()) / 3;
    
    return (
      <div
        className={css`
          display: flex;
          gap: 2px;
          align-items: center;
        `}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={css`
              width: ${dotSize}px;
              height: ${dotSize}px;
              border-radius: 50%;
              background-color: ${color};
              animation: bounce 1.4s infinite ease-in-out both;
              animation-delay: ${i * 0.16}s;
            `}
          />
        ))}
      </div>
    );
  };

  /**
   * Render pulse spinner
   */
  private renderPulseSpinner = (): React.ReactNode => {
    const { color, duration } = this.props;
    const spinnerSize = this.getSpinnerSize();
    
    return (
      <div
        className={css`
          width: ${spinnerSize};
          height: ${spinnerSize};
          border-radius: 50%;
          background-color: ${color};
          animation: pulse ${duration}ms ease-in-out infinite;
        `}
      />
    );
  };

  /**
   * Render bounce spinner
   */
  private renderBounceSpinner = (): React.ReactNode => {
    const { color, duration } = this.props;
    const spinnerSize = this.getSpinnerSize();
    
    return (
      <div
        className={css`
          width: ${spinnerSize};
          height: ${spinnerSize};
          border-radius: 50%;
          background-color: ${color};
          animation: bounce ${duration}ms infinite;
        `}
      />
    );
  };

  /**
   * Main render method
   */
  public render(): React.ReactNode {
    const {
      type = 'default',
      className,
      testId,
      theme
    } = this.props;

    const spinnerContent = () => {
      switch (type) {
        case 'dots':
          return this.renderDotsSpinner();
        case 'pulse':
          return this.renderPulseSpinner();
        case 'bounce':
          return this.renderBounceSpinner();
        case 'default':
        default:
          return this.renderDefaultSpinner();
      }
    };

    return (
      <div
        className={css`
          display: inline-flex;
          align-items: center;
          justify-content: center;
          ${className || ''}
        `}
        data-testid={testId}
      >
        {spinnerContent()}
        
        {/* Global animations */}
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes bounce {
            0%, 80%, 100% {
              transform: scale(0);
            }
            40% {
              transform: scale(1);
            }
          }
          
          @keyframes pulse {
            0% {
              transform: scale(0.95);
              opacity: 0.7;
            }
            50% {
              transform: scale(1);
              opacity: 1;
            }
            100% {
              transform: scale(0.95);
              opacity: 0.7;
            }
          }
        `}</style>
      </div>
    );
  }
}

export default LoadingSpinner;
