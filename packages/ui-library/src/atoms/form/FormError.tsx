/**
 * FormError Atom - Error message display with icons and animations
 *
 * Displays form validation errors with optional icons, animations,
 * and proper ARIA attributes for accessibility.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Form error animation types
 */
export type FormErrorAnimation = 'none' | 'slide' | 'fade' | 'bounce';

/**
 * Form error props interface
 */
export interface IFormErrorProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Error message content */
  children: ReactNode;

  /** Associated form control ID for ARIA */
  id?: string;

  /** Whether to show error icon */
  showIcon?: boolean;

  /** Error animation type */
  animation?: FormErrorAnimation;

  /** Error size variant */
  size?: ComponentSize;

  /** Whether error is visible */
  visible?: boolean;

  /** Custom icon element */
  icon?: ReactNode;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form error state interface
 */
export interface IFormErrorState {
  /** Animation state */
  isAnimating: boolean;
}

/**
 * Form Error Component - Pure atom for form error display
 */
class FormError extends PureComponent<IFormErrorProps, IFormErrorState> {
  constructor(props: IFormErrorProps) {
    super(props);

    this.state = {
      isAnimating: false
    };
  }

  /**
   * Handle animation start
   */
  componentDidUpdate(prevProps: IFormErrorProps) {
    const { visible = true, animation = 'none' } = this.props;

    if (visible && !prevProps.visible && animation !== 'none') {
      this.setState({ isAnimating: true });

      // Reset animation state after animation completes
      setTimeout(() => {
        this.setState({ isAnimating: false });
      }, 300);
    }
  }

  /**
   * Create form error styles
   */
  private createFormErrorStyles = (): string => {
    const { theme, size = 'md', animation = 'none', visible = true } = this.props;
    const { isAnimating } = this.state;

    return css`
      display: flex;
      align-items: flex-start;
      gap: 0.375rem;
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.tight};
      color: #ef4444;
      margin-top: 0.25rem;
      opacity: ${visible ? 1 : 0};
      transition: all 0.2s ease-in-out;

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.xs};
        gap: 0.25rem;
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.base};
        gap: 0.5rem;
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.lg};
        gap: 0.625rem;
      `}

      /* Animation styles */
      ${animation === 'slide' && css`
        transform: translateY(${visible ? 0 : '-10px'});
        ${isAnimating && css`
          animation: slideInError 0.3s ease-out;
        `}
      `}

      ${animation === 'fade' && css`
        ${isAnimating && css`
          animation: fadeInError 0.3s ease-out;
        `}
      `}

      ${animation === 'bounce' && css`
        ${isAnimating && css`
          animation: bounceInError 0.4s ease-out;
        `}
      `}

      /* Icon styles */
      .form-error-icon {
        flex-shrink: 0;
        margin-top: 0.125rem;
        font-size: 0.875em;

        ${size === 'sm' && css`
          font-size: 0.75em;
        `}

        ${size === 'lg' && css`
          font-size: 1em;
        `}

        ${size === 'xl' && css`
          font-size: 1.125em;
        `}
      }

      /* Keyframe animations */
      @keyframes slideInError {
        0% {
          opacity: 0;
          transform: translateY(-10px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeInError {
        0% {
          opacity: 0;
        }
        100% {
          opacity: 1;
        }
      }

      @keyframes bounceInError {
        0% {
          opacity: 0;
          transform: scale(0.3);
        }
        50% {
          opacity: 1;
          transform: scale(1.05);
        }
        70% {
          transform: scale(0.9);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }
    `;
  };

  /**
   * Render error icon
   */
  private renderErrorIcon(): ReactNode {
    const { icon } = this.props;

    if (icon) {
      return icon;
    }

    // Default error icon (exclamation triangle)
    return (
      <svg
        className="form-error-icon"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  public override render(): ReactNode {
    const {
      children,
      id,
      showIcon = true,
      className = '',
      testId
    } = this.props;

    if (!children) {
      return null;
    }

    return (
      <div
        id={id}
        className={cx('form-error', this.createFormErrorStyles(), className)}
        role="alert"
        aria-live="polite"
        data-testid={testId}
      >
        {showIcon && this.renderErrorIcon()}
        <span className="form-error-message">
          {children}
        </span>
      </div>
    );
  }
}

export default FormError;
