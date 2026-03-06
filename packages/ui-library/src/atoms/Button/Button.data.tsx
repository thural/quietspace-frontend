/**
 * Data Button Component - Layer 3 Specialized Component
 * 
 * Combines Base + Animation + Interactive + Data + Retry features
 * Perfect for data-heavy applications with smart retry logic
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Refined Balanced Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';
import type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
import type { IAnimatedButtonProps } from './interfaces/IButton.animated';

/**
 * Data Button Component Props
 * Combines Base + Animation + Interactive + Data features
 */
export interface IDataButtonProps extends
  IBaseButtonProps,
  IInteractiveButtonProps,
  IAnimatedButtonProps {
  /** Disable animation features (default: false) */
  disableAnimation?: boolean;

  /** Disable interactive features (default: false) */
  disableInteractive?: boolean;

  /** Data source URL */
  dataSource?: string;

  /** Callback when data is fetched successfully */
  onDataFetch?: (data: any) => void;

  /** Callback when data fetch fails */
  onError?: (error: Error) => void;

  /** Enable retry logic with default timer (default: false) */
  enableRetry?: boolean;

  /** Custom retry interval in ms (if present, auto-enables retry) */
  retryInterval?: number;

  /** Maximum number of retry attempts (default: 3) */
  maxRetries?: number;

  /** Callback when retry occurs */
  onRetry?: (attempt: number) => void;

  /** Validation callback (if present, enables validation) */
  onValidation?: (data: any) => boolean | string;

  /** Validation trigger timing */
  validationTrigger?: 'before-fetch' | 'after-fetch' | 'both';
}

/**
 * Data Button Component State
 */
export interface IDataButtonState extends IBaseComponentState {
  /** Whether button is currently hovered */
  isHovered?: boolean;

  /** Whether button is currently active (pressed) */
  isActive?: boolean;

  /** Whether button was recently clicked */
  isClicked?: boolean;

  /** Whether data is currently loading */
  isLoading?: boolean;

  /** Whether button is currently animating */
  isAnimating?: boolean;

  /** Current animation type */
  animationType?: string;

  /** Advanced hover state tracking */
  hoverDuration?: number;

  /** Touch interaction state */
  isTouched?: boolean;

  /** Long press state */
  isLongPressing?: boolean;

  /** Fetched data */
  data?: any;

  /** Current error */
  error?: Error | null;

  /** Current retry attempt */
  retryAttempt?: number;

  /** Whether validation is in progress */
  isValidating?: boolean;

  /** Whether current data is valid */
  isValid?: boolean;

  /** Whether to show validation message */
  showValidationMessage?: boolean;

  /** Current validation message */
  validationMessage?: string;
}

/**
 * Data Button Component - Base + Animation + Interactive + Data + Retry
 */
export class DataButtonComponent extends BaseClassComponent<IDataButtonProps, IDataButtonState> {
  static displayName = 'DataButton';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDataButtonState> {
    return {
      isHovered: false,
      isActive: false,
      isClicked: false,
      isLoading: false,
      isAnimating: false,
      animationType: undefined,
      hoverDuration: 0,
      isTouched: false,
      isLongPressing: false,
      data: null,
      error: null,
      retryAttempt: 0,
      isValidating: false,
      isValid: true,
      showValidationMessage: false,
      validationMessage: ''
    };
  }

  /**
   * Handle mouse enter with duration tracking
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({
      isHovered: true,
      hoverDuration: Date.now()
    });

    console.log('Data button hovered');
  };

  /**
   * Handle mouse leave with duration calculation
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    const hoverDuration = Date.now() - (this.state.hoverDuration || 0);

    this.setState({
      isHovered: false,
      isActive: false
    });

    console.log('Data button hover ended');
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({ isActive: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({ isActive: false });
  };

  /**
   * Handle click with data fetching and retry logic
   */
  private handleClick = async (event: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
    const { onClick, disabled, enableRetry, retryInterval, maxRetries = 3, disableAnimation, disableInteractive } = this.props;

    // Prevent clicks if disabled
    if (disabled) {
      return;
    }

    // Interactive feature
    if (!disableInteractive) {
      this.setState({ isClicked: true });

      // Reset clicked state after animation
      setTimeout(() => {
        this.setState({ isClicked: false });
      }, 200);
    }

    // Animation feature
    if (!disableAnimation) {
      this.triggerAnimation('click');
    }

    // Validation before fetch if configured
    if (this.props.onValidation && this.props.validationTrigger !== 'after-fetch') {
      const isValid = await this.validateData();
      if (!isValid) {
        return; // Stop if validation fails
      }
    }

    // Data fetching with retry logic
    if (this.props.dataSource) {
      await this.fetchDataWithRetry();
    }

    // Call click handler
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle double click
   */
  private handleDoubleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onDoubleClick, disableInteractive } = this.props;

    if (disableInteractive) return;

    if (onDoubleClick) {
      onDoubleClick();
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    const { onKeyDown } = this.props;

    if (onKeyDown) {
      // For data button, we'll handle key events
      console.log('Key pressed:', event.key);
    }

    // Handle Ctrl+Enter
    if (event.ctrlKey && event.key === 'Enter') {
      if (this.props.onValidation) {
        this.validateData();
      }
    }
  };

  /**
   * Handle touch start
   */
  private handleTouchStart = (event: React.TouchEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({ isTouched: true });

    // Start long press timer
    setTimeout(() => {
      if (this.state.isTouched) {
        this.setState({ isLongPressing: true });
        if (this.props.onLongPress) {
          this.props.onLongPress();
        }
      }
    }, 500);

    console.log('Touch started on data button');
  };

  /**
   * Handle touch end
   */
  private handleTouchEnd = (event: React.TouchEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({
      isTouched: false,
      isLongPressing: false
    });

    console.log('Touch ended on data button');
  };

  /**
   * Animation trigger (only if not disabled)
   */
  private triggerAnimation = (type: string): void => {
    const { disableAnimation, animationDuration = 300, onAnimationComplete } = this.props;

    if (disableAnimation) return;

    this.setState({
      isAnimating: true,
      animationType: type
    });

    setTimeout(() => {
      this.setState({
        isAnimating: false,
        animationType: undefined
      });

      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }, animationDuration);
  };

  /**
   * Smart retry logic with configurable interval
   */
  private fetchDataWithRetry = async (): Promise<void> => {
    const { dataSource, enableRetry, retryInterval, maxRetries = 3 } = this.props;

    if (!dataSource) return;

    // Determine if retry is enabled
    const retryEnabled = enableRetry || retryInterval !== undefined;
    if (!retryEnabled) {
      // Single fetch without retry
      await this.fetchData();
      return;
    }

    // Retry logic
    let attempt = 0;
    const interval = retryInterval || 2000; // Default 2 seconds

    while (attempt < maxRetries) {
      try {
        await this.fetchData();
        return; // Success, exit retry loop
      } catch (error) {
        attempt++;
        this.setState({
          retryAttempt: attempt,
          error: error as Error
        });

        if (this.props.onRetry) {
          this.props.onRetry(attempt);
        }

        if (attempt < maxRetries) {
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, interval));
        }
      }
    }
  };

  /**
   * Core data fetching
   */
  private fetchData = async (): Promise<void> => {
    const { dataSource, onDataFetch, onError } = this.props;

    if (!dataSource) throw new Error('No data source provided');

    this.setState({ isLoading: true, error: null });

    try {
      const response = await fetch(dataSource);
      const data = await response.json();

      this.setState({ data, isLoading: false });

      // Post-fetch validation if configured
      if (this.props.onValidation && this.props.validationTrigger !== 'before-fetch') {
        const isValid = await this.validateData();
        if (!isValid && this.props.validationTrigger === 'both') {
          throw new Error('Post-fetch validation failed');
        }
      }

      if (onDataFetch) onDataFetch(data);
    } catch (error) {
      this.setState({ error: error as Error, isLoading: false });
      if (onError) onError(error as Error);
      throw error;
    }
  };

  /**
   * Validation logic (conditional based on callback presence)
   */
  private validateData = async (): Promise<boolean> => {
    if (!this.props.onValidation) return true;

    this.setState({ isValidating: true });

    try {
      const result = this.props.onValidation(this.state.data);

      if (typeof result === 'boolean') {
        this.setState({
          isValid: result,
          showValidationMessage: !result,
          validationMessage: result ? '' : 'Invalid data',
          isValidating: false
        });
        return result;
      } else {
        this.setState({
          isValid: false,
          showValidationMessage: true,
          validationMessage: result,
          isValidating: false
        });
        return false;
      }
    } catch (error) {
      this.setState({
        isValid: false,
        showValidationMessage: true,
        validationMessage: 'Validation error',
        isValidating: false
      });
      return false;
    }
  };

  /**
   * Get button CSS classes
   */
  private getButtonClasses(): string {
    const {
      buttonVariant = 'primary',
      size = 'md',
      disabled = false,
      className = '',
      disableAnimation,
      disableInteractive
    } = this.props;

    const {
      isHovered,
      isActive,
      isClicked,
      isLoading,
      isAnimating,
      isTouched,
      isLongPressing,
      isValid,
      showValidationMessage
    } = this.state;

    const classes = [
      'button',
      `button-${buttonVariant}`,
      `button-${size}`,
      disabled && 'button-disabled',
      !disableInteractive && isHovered && 'button-hovered',
      !disableInteractive && isActive && 'button-active',
      !disableInteractive && isClicked && 'button-clicked',
      isLoading && 'button-loading',
      !disableAnimation && isAnimating && 'button-animating',
      !disableInteractive && isTouched && 'button-touched',
      !disableInteractive && isLongPressing && 'button-long-pressing',
      !isValid && showValidationMessage && 'button-invalid',
      isValid && !showValidationMessage && 'button-valid',
      className
    ].filter(Boolean).join(' ');

    return classes;
  };

  /**
   * Render content
   */
  protected renderContent(): ReactNode {
    const {
      children,
      disabled = false,
      testId = 'data-button',
      ariaLabel,
      disableAnimation,
      disableInteractive
    } = this.props;

    const {
      isLoading,
      error,
      data,
      retryAttempt,
      isValidating,
      isValid,
      showValidationMessage,
      validationMessage,
      isAnimating,
      isTouched,
      isLongPressing
    } = this.state;

    return (
      <div className="data-button-container" data-testid={testId}>
        <button
          className={this.getButtonClasses()}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          onMouseDown={this.handleMouseDown}
          onMouseUp={this.handleMouseUp}
          onClick={this.handleClick}
          onDoubleClick={this.handleDoubleClick}
          onKeyDown={this.handleKeyDown}
          onTouchStart={this.handleTouchStart}
          onTouchEnd={this.handleTouchEnd}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-busy={isLoading || isValidating}
          aria-invalid={!isValid}
        >
          {children}
          {isLoading && <span className="button-loading-spinner">⟳</span>}
          {!disableAnimation && isAnimating && <span className="button-animation-indicator">✨</span>}
          {(retryAttempt || 0) > 0 && <span className="button-retry-indicator">🔄</span>}
        </button>

        {showValidationMessage && !isValid && validationMessage && (
          <div className="button-validation-message">
            {validationMessage}
          </div>
        )}

        {!disableInteractive && isTouched && <div className="touch-indicator" />}
        {!disableInteractive && isLongPressing && <div className="long-press-indicator" />}

        {error && (
          <div className="button-error-message">
            Error: {error.message}
          </div>
        )}

        {data && (
          <div className="button-data-preview">
            Data loaded: {JSON.stringify(data).substring(0, 50)}...
          </div>
        )}
      </div>
    );
  }
}

export default DataButtonComponent;
