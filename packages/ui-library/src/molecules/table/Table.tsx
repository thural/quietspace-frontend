/**
 * Table Molecule - Container for table elements
 * 
 * Basic table container that provides styling and layout for
 * table headers, body, and rows.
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
 * Table component props interface
 */
export interface ITableProps extends BaseComponentProps {
  /** Whether table has striped rows */
  striped?: boolean;
  /** Whether table has borders */
  bordered?: boolean;
  /** Whether table has hover effects */
  hoverable?: boolean;
  /** Whether table is compact */
  compact?: boolean;
  /** Table children */
  children: ReactNode;
}

/**
 * Enterprise Table Component
 */
class Table extends PureComponent<ITableProps> {
  static displayName = 'Table';

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get table styles
   */
  private getTableStyles = (): string => {
    const theme = this.getTheme();
    const { striped, bordered, hoverable, compact, className } = this.props;

    return css`
      display: table;
      width: 100%;
      border-collapse: collapse;
      background-color: ${theme.colors.background.primary};
      font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.primary};
      
      ${bordered && css`
        border: 1px solid ${theme.colors.border.medium};
      `}
      
      ${compact && css`
        font-size: ${theme.typography.fontSize.xs};
      `}
      
      ${className || ''}
    `;
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { children, testId, ...rest } = this.props;

    return (
      <table className={this.getTableStyles()} data-testid={testId} {...rest}>
        {children}
      </table>
    );
  }
}

export default Table;
