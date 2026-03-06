/**
 * Interactive Button Component
 * 
 * Revolutionary atomic component with single responsibility for interactive button display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveButtonProps } from './interfaces/IButton.interactive';

/**
 * Interactive Button Component State
 */
interface IInteractiveButtonState extends IBaseComponentState {
  /** Hover state for visual feedback */
  isHovered?: boolean;

  /** Active/clicked state for visual feedback */
  isActive?: boolean;

  /** Loading state for async operations */
  isLoading?: boolean;
}

/**
 * Interactive Button Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isHovered, isActive, isLoading)
 * - Has side effects (event handling, animations)
 * - Follows proper base class component decision logic
 */
export class InteractiveButton extends BaseClassComponent<IInteractiveButtonProps, IInteractiveButtonState> {
  static displayName = 'InteractiveButton';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveButtonState> {
    return {
      isHovered: false,
      isActive: false,
      isLoading: false,
    };
  }

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
    this.safeSetState({ isHovered: true });
    this.props.onHoverEnter?.(event);
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>) => {
    this.safeSetState({ isHovered: false });
    this.props.onHoverLeave?.(event);
  };

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>) => {
    this.safeSetState({ isActive: true });
  };

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>) => {
    this.safeSetState({ isActive: false });
  };

  /**
   * Handle click event with debouncing if configured
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const { disabled, onClick, debounceMs } = this.props;

    if (disabled) return;

    if (debounceMs && this._clickTimeout) return;

    onClick?.(event);

    if (debounceMs) {
      this._clickTimeout = setTimeout(() => {
        this._clickTimeout = null;
      }, debounceMs);
    }
  };

  private _clickTimeout: NodeJS.Timeout | null = null;

  /**
   * Cleanup timeout on unmount
   */
  protected onUnmount(): void {
    if (this._clickTimeout) {
      clearTimeout(this._clickTimeout);
      this._clickTimeout = null;
    }
  }

  /**
   * Render interactive button content following base class component patterns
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
      interactiveVariant = 'button'
    } = this.props;

    const { isHovered, isActive, isLoading } = this.state;

    // Build button classes based on props and state
    const buttonClasses = [
      'btn',
      `btn-${buttonVariant}`,
      `btn-${size}`,
      `btn-${interactiveVariant}`,
      fullWidth && 'btn-full-width',
      rounded && 'btn-rounded',
      outlined && 'btn-outlined',
      gradient && 'btn-gradient',
      isHovered && 'btn-hover',
      isActive && 'btn-active',
      disabled && 'btn-disabled',
      isLoading && 'btn-loading',
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        data-testid={testId || 'interactive-button'}
        className={buttonClasses}
        type={type}
        disabled={disabled}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onClick={this.handleClick}
        {...this.getAriaProps()}
      >
        {isLoading ? (
          <span className="btn-loading-text">Loading...</span>
        ) : (
          children
        )}
      </button>
    );
  }
}

export default InteractiveButton;
