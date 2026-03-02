/**
 * Table Cell Molecule - Individual table cell
 * 
 * Table cell component that can be used for both header
 * and data cells.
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
 * Table Cell component props interface
 */
export interface ITableCellProps extends BaseComponentProps {
  /** Cell children */
  children: ReactNode;
  /** Whether cell is a header cell */
  isHeader?: boolean;
  /** Cell alignment */
  align?: 'left' | 'center' | 'right';
  /** Cell width */
  width?: string | number;
}

/**
 * Enterprise Table Cell Component
 */
class TableCell extends PureComponent<ITableCellProps> {
  static displayName = 'TableCell';

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get table cell styles
   */
  private getTableCellStyles = (): string => {
    const theme = this.getTheme();
    const { isHeader, align, width, className } = this.props;

    const Component = isHeader ? 'th' : 'td';

    return css`
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      text-align: ${align || 'left'};
      font-weight: ${isHeader ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal};
      border-bottom: 1px solid ${theme.colors.border.light};
      color: ${theme.colors.text.primary};
      ${width && `width: ${typeof width === 'number' ? `${width}px` : width};`}
      
      ${className || ''}
    `;
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { children, isHeader, testId, ...rest } = this.props;
    const Component = isHeader ? 'th' : 'td';

    return (
      <Component className={this.getTableCellStyles()} data-testid={testId} {...rest}>
        {children}
      </Component>
    );
  }
}

export default TableCell;
