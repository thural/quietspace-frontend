import * as React from 'react';
import { PureComponent } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { createContainerInlineStyles } from './ContainerInline.styles';
import { IContainerProps } from './interfaces/IContainer';

/**
 * Container Component State
 */
interface IContainerState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

/**
 * Container Component
 * 
 * Enterprise-grade layout container that provides consistent spacing,
 * positioning, and layout utilities across application with comprehensive
 * variant support and responsive design.
 * 
 * Converted to class-based architecture following enterprise patterns
 * with proper lifecycle management and error handling.
 */
export class Container extends BaseClassComponent<IContainerProps, IContainerState> {
  static displayName = 'Container';

  static defaultProps: Partial<IContainerProps> = {
    className: '',
    variant: 'default',
    size: 'md',
    padding: 'md',
    margin: 'none',
    verticalAlign: 'center',
    horizontalAlign: 'stretch',
    overflow: 'visible'
  };

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<IContainerState> {
    return {};
  }

  /**
   * Main render method using BaseClassComponent pattern
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      className = '',
      id,
      testId,
      onClick,
      variant = 'default',
      size = 'md',
      padding = 'md',
      margin = 'none',
      maxWidth,
      minWidth,
      fullHeight,
      verticalAlign = 'center',
      horizontalAlign = 'stretch',
      overflow = 'visible',
      backgroundColor,
      borderRadius,
      boxShadow,
      containerClassName,
      as: Component = 'div',
      theme
    } = this.props;

    const currentTheme = theme || ({} as ThemeTokens);

    const containerStyles = createContainerInlineStyles(
      currentTheme,
      verticalAlign,
      horizontalAlign,
      padding,
      size,
      margin,
      overflow,
      borderRadius,
      variant,
      boxShadow,
      backgroundColor
    );

    return (
      <Component
        className={cx(containerStyles, className, containerClassName || '')}
        id={id?.toString()}
        data-testid={testId}
        onClick={onClick}
      >
        {children}
      </Component>
    );
  }
}

export default Container;
