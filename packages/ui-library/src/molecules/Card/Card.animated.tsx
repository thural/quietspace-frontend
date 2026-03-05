/**
 * Animated Card Component
 * 
 * Revolutionary atomic component with single responsibility for animated card display.
 * Uses BaseClassComponent for animation state management.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IAnimatedCardProps } from './interfaces/ICard.animated';

/**
 * Animated Card Component State
 */
interface IAnimatedCardState extends IBaseComponentState {
    /** Animation state for visual feedback */
    isAnimating?: boolean;
    
    /** Current animation type */
    currentAnimation?: 'slide' | 'fade' | 'scale' | 'lift' | 'glow';
    
    /** Animation progress (0-1) */
    animationProgress?: number;
}

/**
 * Animated Card Component - Single Responsibility: Animated Display
 * 
 * PERFECT: Uses BaseClassComponent for animation state functionality
 * - Has animation state (isAnimating, currentAnimation, animationProgress)
 * - Has side effects (animation timers, CSS transitions)
 * - Follows proper base class component decision logic
 */
export class AnimatedCard extends BaseClassComponent<IAnimatedCardProps, IAnimatedCardState> {
  static displayName = 'AnimatedCard';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IAnimatedCardState> {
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
    const { animationVariant = 'slide', duration = 1000 } = this.props;
    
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
  private handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const { onClick } = this.props;
    
    // Start animation on click
    this.startAnimation();
    
    onClick?.(event);
  };

  /**
   * Handle mouse enter with hover animation
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    const { onHoverEnter } = this.props;
    
    // Start subtle hover animation
    this.startAnimation();
    
    onHoverEnter?.();
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    const { onHoverLeave } = this.props;
    
    onHoverLeave?.();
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
      case 'slide':
        return {
          ...baseStyles,
          transform: `translateY(${animationProgress * 10}px)`,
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
      case 'lift':
        return {
          ...baseStyles,
          transform: `translateY(-${animationProgress * 8}px)`,
          boxShadow: `0 ${4 + (animationProgress * 8)}px ${8 + (animationProgress * 12)}px rgba(0, 0, 0, ${0.1 + (animationProgress * 0.1)})`,
        };
      case 'glow':
        return {
          ...baseStyles,
          boxShadow: `0 0 ${20 + (animationProgress * 20)}px rgba(59, 130, 246, ${0.2 + (animationProgress * 0.3)})`,
        };
      default:
        return baseStyles;
    }
  };

  /**
   * Render animated card content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      cardVariant = 'default',
      title,
      subtitle,
      footer,
      header,
      image,
      imageAlt,
      imagePosition = 'top',
      radius = 'md',
      shadow = false,
      border = false,
      padding = 'md',
      className,
      testId,
      animationVariant = 'slide'
    } = this.props;

    const { isAnimating } = this.state;

    // Build card classes based on props and state
    const cardClasses = [
      'card',
      `card-${cardVariant}`,
      `card-radius-${radius}`,
      shadow && 'card-shadow',
      border && 'card-border',
      `card-padding-${padding}`,
      `card-${animationVariant}`,
      isAnimating && 'card-animating',
      className
    ].filter(Boolean).join(' ');

    // Render image if provided
    const renderImage = () => {
      if (!image) return null;

      const imageClasses = [
        'card-image',
        `card-image-${imagePosition}`
      ].filter(Boolean).join(' ');

      return (
        <div className={imageClasses}>
          <img src={image} alt={imageAlt || 'Card image'} />
        </div>
      );
    };

    // Render header if provided
    const renderHeader = () => {
      if (header) return header;
      
      if (title || subtitle) {
        return (
          <div className="card-header">
            {title && <div className="card-title">{title}</div>}
            {subtitle && <div className="card-subtitle">{subtitle}</div>}
          </div>
        );
      }
      
      return null;
    };

    // Render footer if provided
    const renderFooter = () => {
      if (!footer) return null;
      return <div className="card-footer">{footer}</div>;
    };

    // Determine content layout based on image position
    const renderContent = () => {
      const content = (
        <>
          {renderHeader()}
          {children && <div className="card-content">{children}</div>}
          {renderFooter()}
        </>
      );

      if (imagePosition === 'background') {
        return (
          <div className="card-background" style={{ backgroundImage: `url(${image})` }}>
            {content}
          </div>
        );
      }

      if (imagePosition === 'left') {
        return (
          <div className="card-layout-horizontal">
            {renderImage()}
            <div className="card-body">
              {content}
            </div>
          </div>
        );
      }

      if (imagePosition === 'right') {
        return (
          <div className="card-layout-horizontal">
            <div className="card-body">
              {content}
            </div>
            {renderImage()}
          </div>
        );
      }

      // Default: top or bottom
      return (
        <>
          {imagePosition === 'top' && renderImage()}
          <div className="card-body">
            {content}
          </div>
          {imagePosition === 'bottom' && renderImage()}
        </>
      );
    };

    return (
      <div 
        data-testid={testId || 'animated-card'} 
        className={cardClasses}
        style={this.getAnimationStyles()}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        {...this.getAriaProps()}
      >
        {renderContent()}
      </div>
    );
  }
}

export default AnimatedCard;
