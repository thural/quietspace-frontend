import React, { PureComponent } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { boxContainerStyles } from './styles/BoxStyled.styles';
import { IBoxStyledProps } from './interfaces/IBoxStyled';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * BoxStyled Component State
 */
interface IBoxStyledState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

/**
 * Enterprise BoxStyled Component
 * 
 * A versatile box container component with enterprise-grade styling,
 * theme integration, and responsive design. Built with Emotion CSS
 * for optimal performance and consistency.
 * 
 * Converted to class-based architecture following enterprise patterns
 * with proper lifecycle management and error handling.
 * 
 * @example
 * ```tsx
 * <BoxStyled className="custom-box" theme={theme}>
 *   <Content />
 * </BoxStyled>
 * ```
 */
export class BoxStyled extends BaseClassComponent<IBoxStyledProps, IBoxStyledState> {
  static displayName = 'BoxStyled';

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<IBoxStyledState> {
    return {};
  }

  /**
   * Main render method using BaseClassComponent pattern
   */
  protected renderContent(): React.ReactNode {
    const {
      forwardedRef,
      children,
      className,
      testId,
      theme,
      ...props
    } = this.props;

    if (!theme) {
      throw new Error('BoxStyled component requires a theme prop');
    }

    return (
      <div
        className={cx(boxContainerStyles(theme), className)}
        ref={forwardedRef as React.Ref<HTMLDivElement>}
        data-testid={testId}
        {...props}
      >
        {children}
      </div>
    );
  }
}

export default BoxStyled;
