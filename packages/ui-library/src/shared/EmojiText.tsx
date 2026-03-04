/**
 * EmojiText Component
 * 
 * A component that renders text with emoji support using react-easy-emoji.
 * Consolidated from utility/EmojiText with BaseClassComponent integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from './base/BaseClassComponent';
import emoji from "react-easy-emoji";

/**
 * EmojiText component state interface
 */
interface IEmojiTextState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
}

/**
 * EmojiText component props interface
 */
export interface EmojiTextProps extends IBaseComponentProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * EmojiText Component
 * 
 * Enterprise-grade component that renders text with emojis converted from text.
 * Built using BaseClassComponent pattern with proper error boundaries.
 * 
 * @example
 * ```tsx
 * <EmojiText text="Hello 👋 World 🌍" />
 * ```
 */
export class EmojiText extends BaseClassComponent<EmojiTextProps, IEmojiTextState> {
  static displayName = 'EmojiText';

  protected override getInitialState(): Partial<IEmojiTextState> {
    return {
      hasError: false,
      error: null
    };
  }

  protected override renderContent(): React.ReactNode {
    const { text, className, testId, id, onClick, style } = this.props;

    try {
      // Convert emoji text to actual emojis
      const processedText = emoji(text);

      return (
        <div 
          className={className}
          data-testid={testId}
          id={id}
          onClick={onClick}
          style={style}
        >
          {processedText}
        </div>
      );
    } catch (error) {
      this.setState({ hasError: true, error: error as Error });
      
      return (
        <div 
          className={className}
          data-testid={testId}
          id={id}
          onClick={onClick}
          style={style}
        >
          {text} {/* Fallback to original text */}
        </div>
      );
    }
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Validate component props
   */
  private validateProps(): void {
    const { text } = this.props;
    
    if (!text || typeof text !== 'string') {
      throw new Error('EmojiText: text prop is required and must be a string');
    }
  }
}
