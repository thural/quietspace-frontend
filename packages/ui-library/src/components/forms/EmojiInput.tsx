
/**
 * EmojiInput Component
 * 
 * Enterprise-grade input component with emoji support, proper lifecycle
 * management, and SOLID principles compliance.
 * 
 * @author QuietSpace UI Library Team
 * @version 2.0.0
 * @since 2023-01-01
 * @example
 * ```tsx
 * <EmojiInput 
 *   value={message}
 *   onChange={setMessage}
 *   placeholder="Type a message..."
 *   theme={theme}
 * />
 * ```
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { IEmojiInputProps } from '../../molecules/EmojiInput/interfaces';
import { createEmojiInputWrapperStyles } from '../../molecules/EmojiInput/styles';

/**
 * Enterprise EmojiInput component with class-based architecture
 * and comprehensive theme integration.
 */
export class EmojiInput extends BaseClassComponent<IEmojiInputProps> {
  // Static properties for enterprise patterns
  static defaultProps: Partial<IEmojiInputProps> = {
    isEnabled: true,
    maxLength: 255,
    fontSize: 15,
    size: 'md',
    placeholder: 'Type a message...'
  };

  // Private properties with explicit types
  private readonly internalRef = React.createRef<HTMLInputElement>();

  /**
   * Component mount lifecycle
   */
  protected onMount(): void {
    // Component mount logic
  }

  /**
   * Component unmount lifecycle
   */
  protected onUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle input value change
   * @param {string} value - New input value
   */
  private handleChange = (value: string): void => {
    const { onChange, maxLength } = this.props;

    if (maxLength && value.length > maxLength) {
      return; // Don't exceed max length
    }

    if (onChange) {
      onChange(value);
    }
  };

  /**
   * Handle enter key press
   * @param {string} value - Current input value
   */
  private handleEnter = (value: string): void => {
    const { onEnter } = this.props;

    if (onEnter) {
      onEnter();
    }
  };

  /**
   * Handle click event
   * @param {React.MouseEvent} event - Click event
   */
  private handleClick = (event: React.MouseEvent): void => {
    const { onClick } = this.props;

    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Render component content following enterprise patterns
   * @returns {ReactNode} Component content
   */
  protected renderContent(): ReactNode {
    const {
      forwardedRef,
      value,
      fontSize,
      maxLength,
      onEnter,
      variant,
      size,
      placeholder,
      disabled,
      isEnabled = true,
      className,
      testId,
      id,
      onClick,
      style,
      theme,
      children
    } = this.props;

    if (!theme) {
      throw new Error('EmojiInput component requires a theme prop');
    }

    // Create styles using enterprise theme integration
    const wrapperStyles = createEmojiInputWrapperStyles(theme);

    return (
      <div
        className={wrapperStyles}
        data-testid={testId}
        id={id}
        onClick={this.handleClick}
        style={style}
        role="textbox"
        aria-label={placeholder}
        aria-disabled={disabled}
      >
        <div className="react-input-emoji--container">
          <input
            ref={forwardedRef || this.internalRef}
            type="text"
            value={value || ''}
            onChange={(e) => this.handleChange(e.target.value)}
            maxLength={maxLength}
            placeholder={placeholder}
            disabled={disabled || !isEnabled}
            onKeyDown={(e) => e.key === 'Enter' && this.handleEnter((e.target as HTMLInputElement).value)}
          />
        </div>
        {children}
      </div>
    );
  }
}

export default EmojiInput;