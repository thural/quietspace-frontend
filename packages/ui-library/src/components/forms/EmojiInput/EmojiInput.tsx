/**
 * Emoji Input Component - Pure UI Component
 * 
 * Pure emoji input component that renders UI without internal state management.
 * All business logic is handled by EmojiInputContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import InputEmoji from "react-input-emoji";
import { createEmojiInputWrapperStyles } from './styles';

/**
 * Emoji Input component props interface
 */
export interface IEmojiInputProps {
  /** Current input value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Enter key handler */
  onEnter?: () => void;
  /** Font size for emoji picker */
  fontSize?: number;
  /** Maximum character count */
  maxLength?: number;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Input variant */
  variant?: 'default' | 'outlined' | 'filled';
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Forwarded ref */
  forwardedRef?: React.Ref<any>;
}

/**
 * Emoji Input Pure Component
 * 
 * Renders an emoji input without internal state management.
 * All business logic is handled by the container component.
 */
export class EmojiInput extends PureComponent<IEmojiInputProps> {
  static displayName = 'EmojiInput';

  static defaultProps: Partial<IEmojiInputProps> = {
    fontSize: 15,
    maxLength: 255,
    size: 'md',
    placeholder: 'Type a message...',
    variant: 'default'
  };

  /**
   * Handle change event
   */
  private handleChange = (value: string): void => {
    const { onChange } = this.props;
    if (onChange) {
      onChange(value);
    }
  };

  /**
   * Handle enter key event
   */
  private handleEnter = (): void => {
    const { onEnter } = this.props;
    if (onEnter) {
      onEnter();
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      value = '',
      onChange,
      onEnter,
      fontSize = 15,
      maxLength = 255,
      placeholder = 'Type a message...',
      disabled = false,
      variant = 'default',
      size = 'md',
      theme,
      className,
      testId,
      forwardedRef
    } = this.props;

    if (!theme) {
      throw new Error('EmojiInput component requires a theme prop');
    }

    const styles = createEmojiInputWrapperStyles(theme);

    return (
      <div className={cx(styles, className)} data-testid={testId}>
        <InputEmoji
          ref={forwardedRef}
          value={value}
          onChange={this.handleChange}
          fontSize={fontSize}
          maxLength={maxLength}
          cleanOnEnter
          background="transparent"
          onEnter={this.handleEnter}
          theme="auto"
          placeholder={placeholder}
        />
      </div>
    );
  }
}
