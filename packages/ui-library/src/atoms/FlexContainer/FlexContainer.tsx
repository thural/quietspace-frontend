import React, { PureComponent, ReactNode } from 'react';
import { IFlexContainerProps } from './interfaces';
import { createFlexContainerStyles } from './styles';

/**
 * FlexContainer Component State
 */
interface IFlexContainerState {
  hasError?: boolean;
  error?: Error | null;
}

/**
 * FlexContainer Component
 * 
 * Enterprise-grade flexbox container that provides comprehensive flexbox
 * utilities for creating flexible and responsive layouts with advanced
 * alignment and spacing controls.
 * 
 * Converted to class-based architecture with decoupled styling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class FlexContainer extends PureComponent<IFlexContainerProps, IFlexContainerState> {
  static defaultProps: Partial<IFlexContainerProps> = {
    direction: 'row',
    wrap: 'nowrap',
    justify: 'flex-start',
    align: 'stretch',
    inline: false,
    className: '',
    testId: 'flex-container'
  };

  constructor(props: IFlexContainerProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Handles click events with error handling
   * @param {React.MouseEvent<HTMLDivElement>} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    try {
      this.props.onClick?.(event);
    } catch (error) {
      this.setState({ hasError: true, error: error as Error });
      console.error('FlexContainer click error:', error);
    }
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered flex container element
   */
  render(): ReactNode {
    const {
      children,
      direction = 'row',
      wrap = 'nowrap',
      justify = 'flex-start',
      align = 'stretch',
      gap,
      padding,
      margin,
      className = '',
      testId = 'flex-container',
      id,
      onClick,
      ref,
      inline = false,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      minHeight,
      maxHeight,
      containerClassName,
      ...rest
    } = this.props;

    // Generate styles using decoupled style function
    const flexContainerStyles = createFlexContainerStyles({
      direction,
      wrap,
      justify,
      align,
      gap,
      padding,
      margin,
      inline,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      minHeight,
      maxHeight
    });

    // Combine class names
    const combinedClassName = [
      flexContainerStyles,
      className,
      containerClassName
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={ref}
        id={id}
        className={combinedClassName}
        data-testid={testId}
        onClick={this.handleClick}
        {...rest}
      >
        {children}
      </div>
    );
  }
}

export default FlexContainer;
