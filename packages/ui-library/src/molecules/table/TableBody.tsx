/**
 * Table Body Molecule - Container for table body rows
 * 
 * Container component for table body rows with proper semantic
 * HTML and styling.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps } from '../../utils/types';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Table Body component props interface
 */
export interface ITableBodyProps extends BaseComponentProps {
  /** Body children */
  children: ReactNode;
}

/**
 * Enterprise Table Body Component
 */
class TableBody extends PureComponent<ITableBodyProps> {
  static displayName = 'TableBody';

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get table body styles
   */
  private getTableBodyStyles = (): string => {
    const theme = this.getTheme();
    const { className } = this.props;

    return css`
      ${className || ''}
    `;
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { children, testId, ...rest } = this.props;

    return (
      <tbody className={this.getTableBodyStyles()} data-testid={testId} {...rest}>
        {children}
      </tbody>
    );
  }
}

export default TableBody;
