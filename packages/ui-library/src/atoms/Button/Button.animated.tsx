/**
 * Animated Button Component
 * 
 * Revolutionary atomic component with single responsibility for animated button display.
 * Uses BaseClassComponent for animation state management.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IAnimatedButtonProps } from './interfaces/IButton.animated';

/**
 * Animated Button Component State
 */
interface IAnimatedButtonState extends IBaseComponentState {
  /** Animation state for visual feedback */
  isAnimating?: boolean;

  /** Current animation type */
  currentAnimation?: 'pulse' | 'bounce' | 'slide' | 'fade' | 'scale' | 'rotate';

  /** Animation progress (0-1) */
  animationProgress?: number;
}

/**
 * Animated Button Component - Single Responsibility: Animated Display
 * 
 * PERFECT: Uses BaseClassComponent for animation state functionality
 * - Has animation state (isAnimating, currentAnimation, animationProgress)
 * - Has side effects (animation timers, CSS transitions)
 * - Follows proper base class component decision logic
 */
export class AnimatedButton extends BaseClassComponent<IAnimatedButtonProps, IAnimatedButtonState> {
  static displayName = 'AnimatedButton';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IAnimatedButtonState> {
    return {
      isAnimating: false,
      currentAnimation: undefined,
      animationProgress: 0,
    };
  }

  /**
   * Animation frame reference
   */
  private _animationFrame: number | null = null;

  /**
   * Start animation based on variant
   */
  private startAnimation = () => {
    const { animationVariant = 'pulse', duration = 1000 } = this.props;

    this.safeSetState({
      isAnimating: true,
      currentAnimation: animationVariant,
      animationProgress: 0
    });

    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      this.safeSetState({ animationProgress: progress });

      if (progress < 1) {
        this._animationFrame = requestAnimationFrame(animate);
      } else {
        this.safeSetState({ isAnimating: false, animationProgress: 0 });
      }
    };

    this._animationFrame = requestAnimationFrame(animate);
  };

  /**
   * Handle click event with animation
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const { disabled, onClick } = this.props;

    if (disabled) return;

    // Start animation on click
    this.startAnimation();

    onClick?.(event);
  };

  /**
   * Handle mouse enter with hover animation
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
    const { onHoverEnter } = this.props;

    // Start subtle hover animation
    this.startAnimation();

    onHoverEnter?.(event);
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>) => {
    const { onHoverLeave } = this.props;

    onHoverLeave?.(event);
  };

  /**
   * Cleanup animation frame on unmount
   */
  protected onUnmount(): void {
    if (this._animationFrame) {
      cancelAnimationFrame(this._animationFrame);
      this._animationFrame = null;
    }
  }

  /**
   * Get animation styles based on current state
   */
  private getAnimationStyles = (): React.CSSProperties => {
    const { isAnimating, currentAnimation, animationProgress = 0 } = this.state;
    const { duration = 1000, easing = 'ease-in-out' } = this.props;

    if (!isAnimating || !currentAnimation) return {};

    const baseStyles: React.CSSProperties = {
      transition: `all ${duration}ms ${easing}`,
    };

    switch (currentAnimation) {
      case 'pulse':
        return {
          ...baseStyles,
          transform: `scale(${1 + (animationProgress * 0.1)})`,
        };
      case 'bounce':
        return {
          ...baseStyles,
          transform: `translateY(${Math.sin(animationProgress * Math.PI) * -10}px)`,
        };
      case 'slide':
        return {
          ...baseStyles,
          transform: `translateX(${animationProgress * 5}px)`,
        };
      case 'fade':
        return {
          ...baseStyles,
          opacity: 0.7 + (animationProgress * 0.3),
        };
      case 'scale':
        return {
          ...baseStyles,
          transform: `scale(${1 + (animationProgress * 0.05)})`,
        };
      case 'rotate':
        return {
          ...baseStyles,
          transform: `rotate(${animationProgress * 5}deg)`,
        };
      default:
        return baseStyles;
    }
  };

  /**
   * Render animated button content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      children,
      buttonVariant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      type = 'button',
      disabled = false,
      className,
      testId,
      animationVariant = 'pulse'
    } = this.props;

    const { isAnimating } = this.state;

    // Build button classes based on props and state
    const buttonClasses = [
      'btn',
      `btn-${buttonVariant}`,
      `btn-${size}`,
      `btn-${animationVariant}`,
      fullWidth && 'btn-full-width',
      rounded && 'btn-rounded',
      outlined && 'btn-outlined',
      gradient && 'btn-gradient',
      isAnimating && 'btn-animating',
      disabled && 'btn-disabled',
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        data-testid={testId || 'animated-button'}
        className={buttonClasses}
        type={type}
        disabled={disabled}
        style={this.getAnimationStyles()}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        {...this.getAriaProps()}
      >
        {children}
      </button>
    );
  }
}

export default AnimatedButton;
