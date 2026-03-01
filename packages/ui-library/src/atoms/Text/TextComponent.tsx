import * as React from 'react';
import { PureComponent, ReactNode, RefObject } from 'react';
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
   * Render component
   */
  public render(): ReactNode {
    const {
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
      styleConfig,
      theme,
      className = '',
      testId = 'text',
      id,
      onClick,
      onFocus,
      onBlur,
      onKeyDown,
      style,
      children,
      ariaLabel,
      ariaDescribedBy,
      ref,
      as: Component = 'p',
      ...rest
    } = this.props;

    // Generate text styles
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
      lineClamp,
      ...styleConfig
    }) : '';

    // Combine class names
    const combinedClassName = [
      textStyles,
      className
    ].filter(Boolean).join(' ');

    // Render using JSX for dynamic component
    return (
      <Component
        ref={ref as any}
        className={combinedClassName}
        data-testid={testId}
        id={id}
        onClick={onClick || this.handleClick}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        style={style}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        {...rest}
      >
        {children}
      </Component>
    );
  }
}

export default Text;
