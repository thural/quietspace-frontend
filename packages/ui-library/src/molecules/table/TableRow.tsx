/**
 * Table Row Molecule - Individual table row
 * 
 * Table row component with hover effects and proper styling.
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
 * Table Row component props interface
 */
export interface ITableRowProps extends BaseComponentProps {
  /** Row children */
  children: ReactNode;
  /** Whether row is selected */
  selected?: boolean;
  /** Whether row is striped */
  striped?: boolean;
}

/**
 * Enterprise Table Row Component
 */
class TableRow extends PureComponent<ITableRowProps> {
  static displayName = 'TableRow';

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get table row styles
   */
  private getTableRowStyles = (): string => {
    const theme = this.getTheme();
    const { selected, striped, className } = this.props;

    return css`
      transition: background-color 0.2s ease;
      
      &:hover {
        background-color: ${theme.colors.background.tertiary};
      }
      
      ${selected && css`
        background-color: ${theme.colors.brand[100]};
      `}
      
      ${striped && css`
        background-color: ${theme.colors.background.secondary};
        
        &:hover {
          background-color: ${theme.colors.background.tertiary};
        }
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
      <tr className={this.getTableRowStyles()} data-testid={testId} {...rest}>
        {children}
      </tr>
    );
  }
}

export default TableRow;
