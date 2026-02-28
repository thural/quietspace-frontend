import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { ITextProps } from './interfaces';
import { createTextStyles } from './styles';

/**
 * Text Component State
 */
interface ITextState {
  hasError?: boolean;
  error?: Error | null;
}

/**
 * Text Component
 * 
 * A specialized text component for consistent typography
 * with theme integration and responsive design.
 * 
 * Converted to enterprise class-based architecture with
 * decoupled styling for better maintainability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Text extends PureComponent<ITextProps, ITextState> {
  static defaultProps: Partial<ITextProps> = {
    variant: 'body1',
    as: 'p',
    className: '',
    testId: 'text'
  };

  constructor(props: ITextProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Handles click events with error handling
   * @param {React.MouseEvent} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLElement>): void => {
    try {
      this.props.onClick?.(event);
    } catch (error) {
      this.setState({ hasError: true, error: error as Error });
      console.error('Text component click error:', error);
    }
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered text element
   */
  render(): ReactNode {
    const {
      children,
      variant = 'body1',
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      as = 'p',
      className = '',
      testId = 'text',
      id,
      onClick,
      theme,
      ...rest
    } = this.props;

    // Generate styles using decoupled style function
    const textStyles = theme ? createTextStyles(theme, {
      variant,
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp
    }) : '';

    // Combine class names
    const combinedClassName = [
      textStyles,
      className
    ].filter(Boolean).join(' ');

    // Render using React.createElement for dynamic component
    return React.createElement(
      as,
      {
        className: combinedClassName,
        'data-testid': testId,
        id: id,
        onClick: this.handleClick,
        ...rest
      },
      children
    );
  }
}

export default Text;
