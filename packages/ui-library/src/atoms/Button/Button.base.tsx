/**
 * Base Button Component - Universal Foundation for Hybrid Architecture
 * 
 * Following hybrid component architecture principles:
 * - Provides universal implementation for ALL button components
 * - Contains all features needed by every button type
 * - Uses BaseClassComponent for state management and inheritance
 * - Generic design for proper TypeScript inheritance support
 * 
 * Universal Features Provided:
 * - State Management: isDisabled, isHovered, isActive, isClicked, isLoading
 * - Event Handlers: handleClick, handleMouseEnter, handleMouseLeave, handleKeyDown
 * - CSS Classes: getBaseClasses() method
 * - Accessibility: ARIA props, keyboard navigation
 * - Flexible Render: protected renderContent() for child override
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Component Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';

/**
 * Base Button Component State - Universal Only
 * Following hybrid architecture: Only include universal state needed by ALL buttons
 */
export interface IBaseButtonState extends IBaseComponentState {
  /** Universal disabled state - can be controlled internally */
  isDisabled: boolean;

  /** Universal hover state - needed by all interactive buttons */
  isHovered: boolean;

  /** Universal active state - needed by all interactive buttons */
  isActive: boolean;

  /** Universal clicked state - needed by all interactive buttons */
  isClicked: boolean;

  /** Universal loading state - needed by all async buttons */
  isLoading: boolean;
}

/**
 * Base Button Component - Universal Foundation (Generic)
 * Following hybrid architecture: Generic design for proper TypeScript inheritance
 */
export class BaseButton<T extends IBaseButtonProps = IBaseButtonProps, S extends IBaseButtonState = IBaseButtonState> extends BaseClassComponent<T, S> {
  static displayName = 'BaseButton';

  /**
   * Universal state initialization
   * Following hybrid architecture: Shared state defaults for ALL buttons
   */
  protected getInitialState(): Partial<S> {
    return {
      isDisabled: this.props.disabled ?? false,
      isHovered: false,
      isActive: false,
      isClicked: false,
      isLoading: this.props.isLoading ?? false
    } as Partial<S>;
  }

  /**
   * Universal click handler - common event stub
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled, onClick, isLoading } = this.props;
    const { isDisabled, isLoading: internalLoading } = this.state;

    // Universal disabled check
    if (disabled || isDisabled || internalLoading || isLoading) return;

    // Universal clicked state
    this.setState({ isClicked: true });
    setTimeout(() => this.setState({ isClicked: false }), 200);

    // Universal click handling
    if (onClick) {
      onClick(event);
    }

    // Development logging only (removed in production)
    if (process.env.NODE_ENV === 'development') {
      console.log('BaseButton clicked:', this.props.children);
    }
  };

  /**
   * Public method to access base click handler for inheritance
   * Following hybrid architecture: Allow child components to call base implementation
   */
  public baseHandleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.handleClick(event);
  };

  /**
   * Universal mouse enter handler
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled } = this.props;
    const { isDisabled } = this.state;

    // Universal disabled check
    if (disabled || isDisabled) return;

    // Universal hover state
    this.setState({ isHovered: true });

    // Universal event handling (base implementation)
    console.log('BaseButton mouse enter:', this.props.children);
  };

  /**
   * Universal mouse leave handler
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled } = this.props;
    const { isDisabled } = this.state;

    // Universal disabled check
    if (disabled || isDisabled) return;

    // Universal state reset
    this.setState({
      isHovered: false,
      isActive: false
    });

    // Universal event handling (base implementation)
    console.log('BaseButton mouse leave:', this.props.children);
  };

  /**
   * Universal mouse down handler
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled } = this.props;
    const { isDisabled } = this.state;

    // Universal disabled check
    if (disabled || isDisabled) return;

    // Universal active state
    this.setState({ isActive: true });
  };

  /**
   * Universal mouse up handler
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled } = this.props;
    const { isDisabled } = this.state;

    // Universal disabled check
    if (disabled || isDisabled) return;

    // Universal active state reset
    this.setState({ isActive: false });
  };

  /**
   * Universal key down handler
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    const { disabled } = this.props;
    const { isDisabled } = this.state;

    // Universal disabled check
    if (disabled || isDisabled) return;

    // Universal keyboard handling
    if (event.key === 'Enter' || event.key === ' ') {
      this.handleClick(event as any);
    }

    // Universal event handling (base implementation)
    console.log('BaseButton key down:', event.key);
  };

  /**
   * Universal CSS classes - base styling
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected getBaseClasses(): string {
    const {
      buttonVariant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      className = ''
    } = this.props;

    const {
      isDisabled,
      isHovered,
      isActive,
      isClicked,
      isLoading
    } = this.state;

    const classes = [
      'button',
      'button-base',
      `button-${buttonVariant}`,
      `button-${size}`,
      fullWidth && 'button-full-width',
      rounded && 'button-rounded',
      outlined && 'button-outlined',
      gradient && 'button-gradient',
      (isDisabled || this.props.disabled) && 'button-disabled',
      isHovered && 'button-hovered',
      isActive && 'button-active',
      isClicked && 'button-clicked',
      isLoading && 'button-loading',
      className
    ].filter(Boolean).join(' ');

    return classes;
  }

  /**
   * Universal ARIA props - accessibility
   * Following hybrid architecture: Protected for easy override/extension
   */
  protected getAriaProps(): Record<string, any> {
    const {
      disabled,
      'aria-label': ariaLabel,
      role,
      tabIndex
    } = this.props;

    const { isDisabled, isLoading } = this.state;

    return {
      'aria-label': ariaLabel,
      'aria-disabled': disabled || isDisabled,
      'aria-busy': isLoading,
      role: role || 'button',
      tabIndex: (disabled || isDisabled) ? -1 : (tabIndex ?? 0)
    };
  }

  /**
   * Render button content following hybrid architecture patterns
   * Uses renderContent() for clean JSX organization and child override capability
   */
  protected renderContent(): ReactNode {
    const {
      children,
      disabled,
      type = 'button',
      className,
      testId
    } = this.props;

    const { isDisabled, isLoading } = this.state;

    // Build button classes using universal method
    const buttonClasses = this.getBaseClasses();

    return (
      <button
        data-testid={testId || 'base-button'}
        className={buttonClasses}
        type={type}
        disabled={disabled || isDisabled}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onKeyDown={this.handleKeyDown}
        {...this.getAriaProps()}
      >
        {children}
        {isLoading && (
          <span className="button-loading-indicator" aria-hidden="true">
            ⟳
          </span>
        )}
      </button>
    );
  }
}

export default BaseButton;
