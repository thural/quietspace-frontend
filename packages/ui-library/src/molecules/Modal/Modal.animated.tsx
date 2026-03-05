/**
 * Animated Modal Component
 * 
 * Revolutionary atomic component with single responsibility for animated modal display.
 * Uses BaseClassComponent for animation state management.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IAnimatedModalProps } from './interfaces/IModal.animated';

/**
 * Animated Modal Component State
 */
interface IAnimatedModalState extends IBaseComponentState {
    /** Whether modal is currently open */
    isOpen?: boolean;
    
    /** Whether modal is animating */
    isAnimating?: boolean;
    
    /** Current animation type */
    currentAnimation?: 'slide' | 'fade' | 'scale' | 'bounce' | 'flip' | 'zoom';
    
    /** Animation progress (0-1) */
    animationProgress?: number;
}

/**
 * Animated Modal Component - Single Responsibility: Animated Display
 * 
 * PERFECT: Uses BaseClassComponent for animation state functionality
 * - Has animation state (isOpen, isAnimating, currentAnimation, animationProgress)
 * - Has side effects (animation timers, CSS transitions)
 * - Follows proper base class component decision logic
 */
export class AnimatedModal extends BaseClassComponent<IAnimatedModalProps, IAnimatedModalState> {
  static displayName = 'AnimatedModal';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IAnimatedModalState> {
    return {
      isOpen: false,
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
   * Start modal open animation
   */
  private startOpenAnimation = () => {
    const { animationVariant = 'slide', duration = 300 } = this.props;
    
    this.safeSetState({ 
      isOpen: true, 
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
        this.safeSetState({ isAnimating: false, animationProgress: 1 });
      }
    };

    this._animationFrame = requestAnimationFrame(animate);
  };

  /**
   * Start modal close animation
   */
  private startCloseAnimation = () => {
    const { animationVariant = 'slide', duration = 300 } = this.props;
    
    this.safeSetState({ 
      isAnimating: true, 
      currentAnimation: animationVariant,
      animationProgress: 1 
    });

    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      this.safeSetState({ animationProgress: 1 - progress });

      if (progress < 1) {
        this._animationFrame = requestAnimationFrame(animate);
      } else {
        this.safeSetState({ 
          isOpen: false, 
          isAnimating: false, 
          animationProgress: 0 
        });
      }
    };

    this._animationFrame = requestAnimationFrame(animate);
  };

  /**
   * Handle modal open
   */
  private handleOpen = () => {
    this.startOpenAnimation();
    this.props.onOpen?.();
  };

  /**
   * Handle modal close
   */
  private handleClose = () => {
    this.startCloseAnimation();
    this.props.onClose?.();
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const { backdropClosable = true } = this.props;
    
    if (backdropClosable) {
      this.handleClose();
    }
    
    this.props.onBackdropClick?.(event);
  };

  /**
   * Handle escape key press
   */
  private handleEscapeKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { escapeClosable = true } = this.props;
    
    if (escapeClosable && event.key === 'Escape') {
      this.handleClose();
    }
    
    this.props.onEscapeKey?.(event);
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
    const { duration = 300, easing = 'ease-in-out' } = this.props;

    if (!isAnimating || !currentAnimation) return {};

    const baseStyles: React.CSSProperties = {
      transition: `all ${duration}ms ${easing}`,
    };

    switch (currentAnimation) {
      case 'slide':
        return {
          ...baseStyles,
          transform: `translateY(${(1 - animationProgress) * 100}px)`,
          opacity: animationProgress,
        };
      case 'fade':
        return {
          ...baseStyles,
          opacity: animationProgress,
        };
      case 'scale':
        return {
          ...baseStyles,
          transform: `scale(${0.8 + (animationProgress * 0.2)})`,
          opacity: animationProgress,
        };
      case 'bounce':
        const bounce = Math.sin(animationProgress * Math.PI);
        return {
          ...baseStyles,
          transform: `translateY(${bounce * -20}px) scale(${0.95 + (animationProgress * 0.05)})`,
          opacity: animationProgress,
        };
      case 'flip':
        return {
          ...baseStyles,
          transform: `rotateY(${(1 - animationProgress) * 180}deg)`,
        };
      case 'zoom':
        return {
          ...baseStyles,
          transform: `scale(${0.5 + (animationProgress * 0.5)})`,
          opacity: animationProgress,
        };
      default:
        return baseStyles;
    }
  };

  /**
   * Render animated modal content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      modalVariant = 'default',
      modalSize = 'md',
      modalPosition = 'center',
      title,
      subtitle,
      footer,
      header,
      closable = true,
      backdrop = true,
      open = false,
      className,
      testId,
      animationVariant = 'slide'
    } = this.props;

    const { isOpen, isAnimating } = this.state;

    // If modal is not open and not animating, render nothing
    if (!isOpen && !isAnimating) {
      return null;
    }

    // Build modal classes based on props and state
    const modalClasses = [
      'modal',
      `modal-${modalVariant}`,
      `modal-${modalSize}`,
      `modal-${modalPosition}`,
      `modal-${animationVariant}`,
      isOpen && 'modal-open',
      isAnimating && 'modal-animating',
      className
    ].filter(Boolean).join(' ');

    // Build backdrop classes
    const backdropClasses = [
      'modal-backdrop',
      `modal-backdrop-${modalVariant}`,
      isOpen && 'modal-backdrop-open',
      isAnimating && 'modal-backdrop-animating'
    ].filter(Boolean).join(' ');

    // Build content classes
    const contentClasses = [
      'modal-content',
      `modal-content-${modalVariant}`,
      `modal-content-${modalSize}`,
      `modal-content-${animationVariant}`,
      isOpen && 'modal-content-open',
      isAnimating && 'modal-content-animating'
    ].filter(Boolean).join(' ');

    // Render header if provided
    const renderHeader = () => {
      if (header) return header;
      
      if (title || subtitle) {
        return (
          <div className="modal-header">
            <div className="modal-header-content">
              {title && <div className="modal-title">{title}</div>}
              {subtitle && <div className="modal-subtitle">{subtitle}</div>}
            </div>
            {closable && (
              <button 
                className="modal-close" 
                aria-label="Close modal"
                onClick={this.handleClose}
              >
                ×
              </button>
            )}
          </div>
        );
      }
      
      return null;
    };

    // Render footer if provided
    const renderFooter = () => {
      if (!footer) return null;
      return <div className="modal-footer">{footer}</div>;
    };

    // Render backdrop
    const renderBackdrop = () => {
      if (!backdrop) return null;
      return (
        <div 
          className={backdropClasses}
          onClick={this.handleBackdropClick}
        />
      );
    };

    return (
      <div className="modal-portal">
        {renderBackdrop()}
        <div 
          data-testid={testId || 'animated-modal'} 
          className={modalClasses}
          role="dialog"
          aria-modal="true"
          onKeyDown={this.handleEscapeKey}
          style={this.getAnimationStyles()}
          {...this.getAriaProps()}
        >
          <div className={contentClasses}>
            {renderHeader()}
            {children && <div className="modal-body">{children}</div>}
            {renderFooter()}
          </div>
        </div>
      </div>
    );
  }
}

export default AnimatedModal;
