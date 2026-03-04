/**
 * Loading Overlay Component - Pure UI Component
 * 
 * Pure loading overlay component that renders UI without internal state management.
 * All business logic is handled by LoadingOverlayContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Loading overlay component props interface
 */
export interface ILoadingOverlayProps {
  /** Is overlay visible */
  visible?: boolean;
  /** Loading spinner size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Loading spinner color */
  color?: string;
  /** Loading message */
  message?: string;
  /** Content radius */
  radius?: 'sm' | 'md' | 'lg' | 'xl';
  /** Background blur amount */
  blur?: number;
  /** Content background color */
  backgroundColor?: string;
  /** Overlay background color */
  overlayColor?: string;
  /** Custom content */
  children?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Click handler */
  onClick?: () => void;
  /** Prevent click through */
  preventClick?: boolean;
}

/**
 * Loading Overlay Pure Component
 * 
 * Renders a loading overlay without internal state management.
 * All business logic is handled by container component.
 */
export class LoadingOverlay extends PureComponent<ILoadingOverlayProps> {
  static displayName = 'LoadingOverlay';

  static defaultProps: Partial<ILoadingOverlayProps> = {
    visible: false,
    size: 'md',
    radius: 'md',
    blur: 0,
    preventClick: true
  };

  /**
   * Spin animation keyframes
   */
  private spinKeyframes = keyframes`
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  `;

  /**
   * Handle overlay click
   */
  private handleOverlayClick = (): void => {
    const { onClick, preventClick = true } = this.props;
    if (onClick && !preventClick) {
      onClick();
    }
  };

  /**
   * Get spinner size in pixels
   */
  private getSpinnerSize = (): string => {
    const { theme, size = 'md' } = this.props;
    
    switch (size) {
      case 'xs': return theme.spacing.sm;
      case 'sm': return theme.spacing.md;
      case 'md': return theme.spacing.lg;
      case 'lg': return theme.spacing.xl;
      case 'xl': return theme.spacing.xxl;
      default: return theme.spacing.lg;
    }
  };

  /**
   * Get content radius
   */
  private getContentRadius = (): string => {
    const { theme, radius = 'md' } = this.props;
    
    switch (radius) {
      case 'xs': return theme.radius.sm;
      case 'sm': return theme.radius.sm;
      case 'md': return theme.radius.md;
      case 'lg': return theme.radius.lg;
      case 'xl': return theme.radius.xl;
      default: return theme.radius.md;
    }
  };

  /**
   * Get spinner color
   */
  private getSpinnerColor = (): string => {
    const { theme, color } = this.props;
    return color || theme.colors.brand[500];
  };

  /**
   * Render spinner
   */
  private renderSpinner = (): ReactNode => {
    const { theme } = this.props;
    const spinnerSize = this.getSpinnerSize();
    const spinnerColor = this.getSpinnerColor();

    const spinnerStyles = css`
      width: ${spinnerSize};
      height: ${spinnerSize};
      border: 2px solid ${theme.colors.border.light};
      border-top: 2px solid ${spinnerColor};
      border-radius: 50%;
      animation: ${this.spinKeyframes} 1s linear infinite;
    `;

    return <div className={spinnerStyles} />;
  };

  /**
   * Render loading content
   */
  private renderContent = (): ReactNode => {
    const {
      children,
      message,
      theme,
      backgroundColor,
      radius = 'md'
    } = this.props;

    const contentStyles = css`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.lg};
      background: ${backgroundColor || theme.colors.background.primary};
      border-radius: ${this.getContentRadius()};
      box-shadow: ${theme.shadows.lg};
    `;

    const messageStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      text-align: center;
      margin-top: ${theme.spacing.sm};
    `;

    return (
      <div className={contentStyles}>
        {children || this.renderSpinner()}
        {message && <div className={messageStyles}>{message}</div>}
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      visible = false,
      theme,
      className,
      testId,
      blur = 0,
      overlayColor,
      preventClick = true,
      ariaLabel = 'Loading...'
    } = this.props;

    if (!theme) {
      throw new Error('LoadingOverlay component requires a theme prop');
    }

    if (!visible) {
      return null;
    }

    const overlayStyles = css`
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: ${overlayColor || 'rgba(0, 0, 0, 0.5)'};
      backdrop-filter: ${blur > 0 ? `blur(${blur}px)` : 'none'};
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      ${preventClick ? css`
        cursor: not-allowed;
      ` : css`
        cursor: pointer;
      `}
    `;

    return (
      <div
        className={cx(overlayStyles, className)}
        data-testid={testId || 'loading-overlay'}
        role="dialog"
        aria-modal={true}
        aria-label={ariaLabel}
        onClick={this.handleOverlayClick}
      >
        {this.renderContent()}
      </div>
    );
  }
}

export default LoadingOverlay;
