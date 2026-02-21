/** @jsxImportSource @emotion/css */
/**
 * Table Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const createTableContainerStyles = (theme: ThemeTokens) => css`
  width: 100%;
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  overflow: hidden;
  box-shadow: ${theme.shadows.sm};
`;

export const createTableHeaderStyles = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.background.secondary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

export const createTableHeaderCellStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
`;

export const createTableBodyStyles = (theme: ThemeTokens) => css`
  .table-row {
    border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
    transition: background-color 0.2s ease;
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
    }
    
    &.selected {
      background-color: ${theme.colors.brand[500]};
      border-color: ${theme.colors.brand[200]};
    }
  }
`;

export const createTableRowStyles = (theme: ThemeTokens) => css`
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

export const createTableCellStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.sm};
  color: ${theme.colors.text.primary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  
  &:last-child {
    border-bottom: none;
  }
`;

export const createTablePaginationStyles = (theme: ThemeTokens) => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
`;

export const createSortIndicatorStyles = (theme: ThemeTokens) => css`
  margin-left: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.brand[500]};
`;

// Consolidated export for backward compatibility
export const TableStyles = {
  container: createTableContainerStyles,
  header: createTableHeaderStyles,
  headerCell: createTableHeaderCellStyles,
  body: createTableBodyStyles,
  row: createTableRowStyles,
  cell: createTableCellStyles,
  pagination: createTablePaginationStyles,
  sortIndicator: createSortIndicatorStyles,
};
