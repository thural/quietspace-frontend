/**
 * Table Header Molecule - Container for table header rows
 * 
 * Container component for table header rows with proper semantic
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
 * Table Header component props interface
 */
export interface ITableHeaderProps extends BaseComponentProps {
  /** Header children */
  children: ReactNode;
}

/**
 * Enterprise Table Header Component
 */
class TableHeader extends PureComponent<ITableHeaderProps> {
  static displayName = 'TableHeader';

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get table header styles
   */
  private getTableHeaderStyles = (): string => {
    const theme = this.getTheme();
    const { className } = this.props;

    return css`
      background-color: ${theme.colors.background.secondary};
      border-bottom: 2px solid ${theme.colors.border.medium};
      
      ${className || ''}
    `;
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { children, testId, ...rest } = this.props;

    return (
      <thead className={this.getTableHeaderStyles()} data-testid={testId} {...rest}>
        {children}
      </thead>
    );
  }
}

export default TableHeader;
