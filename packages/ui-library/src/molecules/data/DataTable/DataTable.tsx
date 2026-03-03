/**
 * DataTable Molecule - Table management with TableRow and TableCell atoms
 * 
 * Provides comprehensive table functionality with sorting, filtering,
 * pagination, and consistent styling. Built using atomic Container and Text
 * components for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';

/**
 * DataTable props interface
 */
export interface IDataTableProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Table columns configuration */
  columns: ITableColumnConfig[];

  /** Table rows data */
  rows: ITableRowData[];

  /** Component size */
  size?: ComponentSize;

  /** Show table borders */
  bordered?: boolean;

  /** Show striped rows */
  striped?: boolean;

  /** Hoverable rows */
  hoverable?: boolean;

  /** Sortable table */
  sortable?: boolean;

  /** Current sort column */
  sortColumn?: string;

  /** Sort direction */
  sortDirection?: 'asc' | 'desc';

  /** Sort change handler */
  onSort?: (columnId: string, direction: 'asc' | 'desc') => void;

  /** Row selection handler */
  onRowSelect?: (rowId: string, selected: boolean) => void;

  /** Empty state message */
  emptyMessage?: string;

  /** Loading state */
  loading?: boolean;

  /** Theme tokens */
  theme?: ThemeTokens;
}

/**
 * Table column configuration interface
 */
export interface ITableColumnConfig {
  /** Column unique identifier */
  id: string;

  /** Column header text */
  header: string;

  /** Column width */
  width?: string;

  /** Column alignment */
  align?: 'left' | 'center' | 'right';

  /** Sortable column */
  sortable?: boolean;

  /** Filterable column */
  filterable?: boolean;

  /** Custom cell renderer */
  render?: (value: any, row: any, index: number) => ReactNode;
}

/**
 * Table row data interface
 */
export interface ITableRowData {
  /** Row unique identifier */
  id: string;

  /** Row data object */
  data: Record<string, any>;

  /** Whether row is selected */
  selected?: boolean;

  /** Whether row is disabled */
  disabled?: boolean;

  /** Row click handler */
  onClick?: () => void;
}

/**
 * DataTable Molecule Component
 * 
 * Enterprise-grade table management molecule with atomic composition
 * and comprehensive interaction patterns.
 */
export class DataTable extends PureComponent<IDataTableProps> {
  static displayName = 'DataTable';

  static defaultProps: Partial<IDataTableProps> = {
    size: 'md',
    bordered: true,
    striped: true,
    hoverable: true,
    sortable: false,
    emptyMessage: 'No data available',
    loading: false
  };

  /**
   * Get table styles
   */
  private getTableStyles = (): React.CSSProperties => {
    const { bordered, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      width: '100%',
      borderCollapse: 'collapse',
      border: bordered ? `1px solid ${currentTheme.colors.neutral[200]}` : 'none',
      borderRadius: currentTheme.radius.md,
      overflow: 'hidden'
    };
  };

  /**
   * Get header cell styles
   */
  private getHeaderStyles = (column: ITableColumnConfig): React.CSSProperties => {
    const { sortable, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const baseStyles: React.CSSProperties = {
      padding: currentTheme.spacing.md,
      backgroundColor: currentTheme.colors.neutral[50],
      border: `1px solid ${currentTheme.colors.neutral[200]}`,
      fontWeight: 'bold',
      textAlign: column.align || 'left',
      color: currentTheme.colors.text.primary,
      whiteSpace: 'nowrap',
      cursor: sortable ? 'pointer' : 'default',
      userSelect: sortable ? 'none' : 'auto'
    };

    if (column.width) {
      baseStyles.width = column.width;
    }

    return baseStyles;
  };

  /**
   * Get cell styles
   */
  private getCellStyles = (column: ITableColumnConfig, rowIndex: number): React.CSSProperties => {
    const { striped, hoverable, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const baseStyles: React.CSSProperties = {
      padding: currentTheme.spacing.md,
      border: `1px solid ${currentTheme.colors.neutral[200]}`,
      textAlign: column.align || 'left',
      color: currentTheme.colors.text.primary,
      verticalAlign: 'middle'
    };

    // Add striped styling
    if (striped && rowIndex % 2 === 1) {
      baseStyles.backgroundColor = currentTheme.colors.neutral[50];
    }

    return baseStyles;
  };

  /**
   * Get row styles
   */
  private getRowStyles = (row: ITableRowData, rowIndex: number): React.CSSProperties => {
    const { hoverable, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const baseStyles: React.CSSProperties = {
      backgroundColor: row.selected ? currentTheme.colors.primary[50] : 'transparent',
      opacity: row.disabled ? 0.6 : 1,
      cursor: row.onClick && !row.disabled ? 'pointer' : 'default'
    };

    return baseStyles;
  };

  /**
   * Handle sort click
   */
  private handleSortClick = (column: ITableColumnConfig): void => {
    const { sortable, sortColumn, sortDirection, onSort } = this.props;

    if (!sortable || !column.sortable || !onSort) return;

    let newDirection: 'asc' | 'desc' = 'asc';

    if (sortColumn === column.id) {
      newDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    }

    onSort(column.id, newDirection);
  };

  /**
   * Render sort indicator
   */
  private renderSortIndicator = (column: ITableColumnConfig): ReactNode => {
    const { sortable, sortColumn, sortDirection } = this.props;

    if (!sortable || !column.sortable || sortColumn !== column.id) {
      return null;
    }

    const indicator = sortDirection === 'asc' ? '↑' : '↓';

    return (
      <Text variant="body2" style={{ marginLeft: '4px', color: 'inherit' }}>
        {indicator}
      </Text>
    );
  };

  /**
   * Render header cell
   */
  private renderHeaderCell = (column: ITableColumnConfig): ReactNode => {
    const { sortable } = this.props;

    const headerContent = (
      <Container variant="default" style={{ display: 'flex', alignItems: 'center', justifyContent: column.align || 'flex-start' }}>
        <Text variant="body2" style={{ fontWeight: 'bold', color: 'inherit' }}>
          {column.header}
        </Text>
        {this.renderSortIndicator(column)}
      </Container>
    );

    if (sortable && column.sortable) {
      return (
        <th
          key={column.id}
          style={this.getHeaderStyles(column)}
          onClick={() => this.handleSortClick(column)}
        >
          {headerContent}
        </th>
      );
    }

    return (
      <th key={column.id} style={this.getHeaderStyles(column)}>
        {headerContent}
      </th>
    );
  };

  /**
   * Render cell content
   */
  private renderCellContent = (column: ITableColumnConfig, row: ITableRowData, rowIndex: number): ReactNode => {
    const value = row.data[column.id];

    if (column.render) {
      return column.render(value, row.data, rowIndex);
    }

    if (typeof value === 'string' || typeof value === 'number') {
      return (
        <Text variant="body2" style={{ color: 'inherit' }}>
          {value}
        </Text>
      );
    }

    return value;
  };

  /**
   * Render data cell
   */
  private renderDataCell = (column: ITableColumnConfig, row: ITableRowData, rowIndex: number): ReactNode => {
    return (
      <td key={`${row.id}-${column.id}`} style={this.getCellStyles(column, rowIndex)}>
        {this.renderCellContent(column, row, rowIndex)}
      </td>
    );
  };

  /**
   * Render table row
   */
  private renderRow = (row: ITableRowData, rowIndex: number): ReactNode => {
    const { columns, onRowSelect } = this.props;

    const handleRowClick = () => {
      if (row.onClick && !row.disabled) {
        row.onClick();
      }
    };

    const handleRowSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onRowSelect) {
        onRowSelect(row.id, event.target.checked);
      }
    };

    return (
      <tr
        key={row.id}
        style={this.getRowStyles(row, rowIndex)}
        onClick={handleRowClick}
      >
        {onRowSelect && (
          <td style={this.getCellStyles({ id: 'select', align: 'center' } as any, rowIndex)}>
            <input
              type="checkbox"
              checked={row.selected || false}
              onChange={handleRowSelect}
              disabled={row.disabled}
            />
          </td>
        )}
        {columns.map(column => this.renderDataCell(column, row, rowIndex))}
      </tr>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
    const { emptyMessage, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{ padding: currentTheme.spacing.xl, textAlign: 'center' }}>
        <Text variant="body1" style={{ color: currentTheme.colors.text.secondary }}>
          {emptyMessage}
        </Text>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoadingState = (): ReactNode => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{ padding: currentTheme.spacing.xl, textAlign: 'center' }}>
        <Text variant="body1" style={{ color: currentTheme.colors.text.secondary }}>
          Loading...
        </Text>
      </Container>
    );
  };

  /**
   * Render DataTable molecule
   */
  public render(): ReactNode {
    const {
      columns,
      rows,
      size = 'md',
      bordered = true,
      striped = true,
      hoverable = true,
      sortable = false,
      loading = false,
      emptyMessage = 'No data available',
      className = '',
      testId,
      theme
    } = this.props;

    if (loading) {
      return this.renderLoadingState();
    }

    if (!rows || rows.length === 0) {
      return this.renderEmptyState();
    }

    return (
      <Container variant="default" className={cx('data-table', className)} testId={testId} theme={theme}>
        <table style={this.getTableStyles()}>
          <thead>
            <tr>
              {columns.map(column => this.renderHeaderCell(column))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => this.renderRow(row, index))}
          </tbody>
        </table>
      </Container>
    );
  }
}

export default DataTable;
