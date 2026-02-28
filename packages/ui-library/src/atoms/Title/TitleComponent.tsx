import React, { PureComponent, ReactNode } from 'react';
import { ITitleProps } from './interfaces';
import { createTitleStyles } from './styles/Title.styles';

// Import JSX namespace for dynamic components
const jsx = React.createElement;

/**
 * Title Component State
 */
interface ITitleState {
  hasError?: boolean;
  error?: Error | null;
}

/**
 * Title Component
 * 
 * A specialized heading component for titles and headings
 * with consistent styling and theme integration.
 * 
 * Converted to class-based architecture with decoupled styling.
 * 
 * @example
 * ```tsx
 * <Title 
 *   variant="h1" 
 *   size="2.5rem" 
 *   weight="bold"
 *   color="text.primary"
 * >
 *   Your title content here
 * </Title>
 * ```
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Title extends PureComponent<ITitleProps, ITitleState> {
  static defaultProps: Partial<ITitleProps> = {
    as: 'h1',
    className: '',
    testId: 'title'
  };

  constructor(props: ITitleProps) {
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
  private handleClick = (event: React.MouseEvent): void => {
    try {
      this.props.onClick?.(event);
    } catch (error) {
      this.setState({ hasError: true, error: error as Error });
      console.error('Title component click error:', error);
    }
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered title element
   */
  render(): ReactNode {
    const {
      children,
      variant,
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      fontFamily,
      truncate,
      lineClamp,
      as = 'h1',
      className = '',
      testId = 'title',
      id,
      onClick,
      theme,
      ...rest
    } = this.props;

    // Generate styles using decoupled style function
    const titleStyles = theme ? createTitleStyles(theme, {
      variant,
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      fontFamily,
      truncate,
      lineClamp
    }) : '';

    // Combine class names
    const combinedClassName = [
      titleStyles,
      className
    ].filter(Boolean).join(' ');

    // Render using JSX with dynamic component
    return jsx(
      as,
      {
        className: combinedClassName,
        'data-testid': testId,
        id: id,
        onClick: onClick,
        ...rest
      },
      children
    );
  }
}

export default Title;
