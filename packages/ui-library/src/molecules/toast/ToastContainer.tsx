/**
 * Toast Container Molecule - Container for ToastItem atoms
 * 
 * Manages multiple toast notifications with positioning, stacking,
 * and automatic dismissal. Composes ToastItem atoms.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import ToastItem from '../../atoms/toast/ToastItem';
import type { IToastItemProps } from '../../atoms/toast/ToastItem';

/**
 * Toast position options
 */
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Toast container props interface
 */
export interface IToastContainerProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Toast items */
  toasts: Array<Omit<IToastItemProps, 'theme'>>;
  
  /** Container position */
  position?: ToastPosition;
  
  /** Maximum number of toasts to display */
  maxToasts?: number;
  
  /** Whether to show close button on all toasts */
  showCloseButton?: boolean;
  
  /** Whether to show progress bar on all toasts */
  showProgress?: boolean;
  
  /** Default toast duration */
  defaultDuration?: number;
  
  /** Container spacing */
  spacing?: ComponentSize;
  
  /** Container z-index */
  zIndex?: number;
  
  /** Toast close handler */
  onClose?: (toast: IToastItemProps) => void;
  
  /** Toast click handler */
  onClick?: (toast: IToastItemProps) => void;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Toast Container Component - Molecule for toast management
 */
class ToastContainer extends PureComponent<IToastContainerProps> {
  /**
   * Get container styles based on position
   */
  private getContainerStyles = (): string => {
    const { theme, position = 'top-right', zIndex = 1000, spacing = 'md' } = this.props;

    const spacingMap = {
      xs: theme.spacing.sm,
      sm: theme.spacing.md,
      md: theme.spacing.lg,
      lg: theme.spacing.xl,
      xl: String(Number(theme.spacing.xl) * 1.25)
    };

    const currentSpacing = spacingMap[spacing] || spacingMap.md;

    const positionStyles = {
      'top-right': css`
        top: ${currentSpacing};
        right: ${currentSpacing};
      `,
      'top-left': css`
        top: ${currentSpacing};
        left: ${currentSpacing};
      `,
      'bottom-right': css`
        bottom: ${currentSpacing};
        right: ${currentSpacing};
      `,
      'bottom-left': css`
        bottom: ${currentSpacing};
        left: ${currentSpacing};
      `,
      'top-center': css`
        top: ${currentSpacing};
        left: 50%;
        transform: translateX(-50%);
      `,
      'bottom-center': css`
        bottom: ${currentSpacing};
        left: 50%;
        transform: translateX(-50%);
      `
    };

    return css`
      position: fixed;
      z-index: ${zIndex};
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
      max-width: 400px;
      width: 100%;
      pointer-events: none;
      
      ${positionStyles[position] || positionStyles['top-right']}
      
      /* Stack direction based on position */
      ${(position.startsWith('top') ? css`
        align-items: flex-end;
      ` : css`
        align-items: flex-end;
        flex-direction: column-reverse;
      `)}
      
      /* Center positioning adjustments */
      ${(position.includes('center')) && css`
        align-items: center;
        max-width: 500px;
      `}
      
      /* Toast container animation */
      .toast-container-enter {
        animation: toastSlideIn ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      }
      
      .toast-container-exit {
        animation: toastSlideOut ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      }
      
      @keyframes toastSlideIn {
        from {
          opacity: 0;
          transform: ${position.startsWith('top') ? 'translateY(-100%)' : 'translateY(100%)'};
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes toastSlideOut {
        from {
          opacity: 1;
          transform: translateY(0);
        }
        to {
          opacity: 0;
          transform: ${position.startsWith('top') ? 'translateY(-100%)' : 'translateY(100%)'};
        }
      }
      
      /* Responsive design */
      @media (max-width: 768px) {
        left: ${theme.spacing.sm} !important;
        right: ${theme.spacing.sm} !important;
        top: ${theme.spacing.sm} !important;
        bottom: ${theme.spacing.sm} !important;
        transform: none !important;
        max-width: none;
        width: auto;
        
        ${position.includes('center') && css`
          align-items: stretch;
        `}
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .toast-container-enter,
        .toast-container-exit {
          animation: none;
          transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        }
        
        .toast-container-exit {
          opacity: 0;
        }
      }
    `;
  };

  /**
   * Handle toast close
   */
  private handleToastClose = (toast: IToastItemProps) => {
    if (this.props.onClose) {
      this.props.onClose(toast);
    }
  };

  /**
   * Handle toast click
   */
  private handleToastClick = (toast: IToastItemProps) => {
    if (this.props.onClick) {
      this.props.onClick(toast);
    }
  };

  /**
   * Get limited toasts
   */
  private getLimitedToasts = (): Array<Omit<IToastItemProps, 'theme'>> => {
    const { toasts, maxToasts } = this.props;
    
    if (!maxToasts || toasts.length <= maxToasts) {
      return toasts;
    }
    
    // Show the most recent toasts
    return toasts.slice(-maxToasts);
  };

  public override render(): ReactNode {
    const { 
      showCloseButton = true, 
      showProgress = false,
      defaultDuration = 5000,
      className = '', 
      testId 
    } = this.props;
    
    const limitedToasts = this.getLimitedToasts();

    return (
      <div
        className={cx('toast-container', this.getContainerStyles(), className)}
        data-testid={testId}
        role="region"
        aria-label="Toast notifications"
        aria-live="polite"
      >
        {limitedToasts.map((toast) => (
          <ToastItem
            key={toast.key}
            type={toast.type}
            title={toast.title}
            message={toast.message}
            duration={toast.duration || defaultDuration}
            closable={toast.closable ?? showCloseButton}
            showProgress={toast.showProgress ?? showProgress}
            icon={toast.icon}
            render={toast.render}
            onClose={this.handleToastClose}
            onClick={this.handleToastClick}
            theme={this.props.theme}
          />
        ))}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ToastContainer
 */
const ToastContainerWithRef = forwardRef<HTMLDivElement, IToastContainerProps>(
  (props, ref) => {
    return <ToastContainer {...props} ref={ref as any} />;
  }
);

ToastContainerWithRef.displayName = 'ToastContainer';

export default ToastContainerWithRef;
