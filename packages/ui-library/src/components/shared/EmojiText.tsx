/**
 * EmojiText Component
 * 
 * A component that renders text with emoji support.
 * Moved from main-app shared components to ui-library.
 * 
 * Converted to class-based architecture for enterprise consistency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React, { PureComponent, ReactNode } from 'react';

/**
 * EmojiText component state interface
 */
interface IEmojiTextState {
  hasError?: boolean;
  error?: Error | null;
}

/**
 * EmojiText component props interface
 */
export interface EmojiTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders text with emoji support
 * 
 * Enterprise class-based component with error handling
 * and consistent architecture patterns.
 */
export class EmojiText extends PureComponent<EmojiTextProps, IEmojiTextState> {
  static defaultProps: Partial<EmojiTextProps> = {
    className: ''
  };

  constructor(props: EmojiTextProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Handles click events with error handling
   * @param {React.MouseEvent<HTMLSpanElement>} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLSpanElement>): void => {
    try {
      // Add any click handling logic if needed in the future
      console.log('EmojiText clicked:', this.props.text);
    } catch (error) {
      this.setState({ hasError: true, error: error as Error });
      console.error('EmojiText click error:', error);
    }
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered span element
   */
  render(): ReactNode {
    const { text, className = '', style } = this.props;

    return (
      <span
        className={className}
        style={style}
        onClick={this.handleClick}
      >
        {text}
      </span>
    );
  }
}

export default EmojiText;
