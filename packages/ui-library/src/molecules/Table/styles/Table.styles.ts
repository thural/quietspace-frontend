/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITableStyleConfig, TableVariant } from '../interfaces/ITable';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Table component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITableStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTableStyles = (theme: ThemeTokens, config: ITableStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { fontSize: string; padding: string; cellPadding: string; headerHeight: string; rowHeight: string }> = {
    xs: { fontSize: theme.typography.fontSize.xs, padding: '4px 8px', cellPadding: '2px 4px', headerHeight: '32px', rowHeight: '24px' },
    sm: { fontSize: theme.typography.fontSize.sm, padding: '6px 12px', cellPadding: '4px 8px', headerHeight: '40px', rowHeight: '32px' },
    md: { fontSize: theme.typography.fontSize.base, padding: '8px 16px', cellPadding: '6px 12px', headerHeight: '48px', rowHeight: '40px' },
    lg: { fontSize: theme.typography.fontSize.lg, padding: '12px 20px', cellPadding: '8px 16px', headerHeight: '56px', rowHeight: '48px' },
    xl: { fontSize: theme.typography.fontSize.xl, padding: '16px 24px', cellPadding: '10px 20px', headerHeight: '64px', rowHeight: '56px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      header: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      sortIcon: theme.colors.text.secondary
    },
    primary: {
      background: theme.colors.brand[50],
      header: theme.colors.brand[100],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[200],
      selected: theme.colors.brand[300],
      selectedColor: theme.colors.brand[800],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      sortIcon: theme.colors.brand[500]
    },
    secondary: {
      background: theme.colors.background.secondary,
      header: theme.colors.semantic.success + '20',
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      selected: theme.colors.semantic.success + '30',
      selectedColor: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      sortIcon: theme.colors.semantic.success
    },
    outline: {
      background: 'transparent',
      header: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      sortIcon: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      header: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      sortIcon: theme.colors.text.secondary
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    background: ${colors.background};
    border: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
    border-radius: ${theme.radius.md};
    overflow: hidden;
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .table-container {
      display: flex;
      flex-direction: column;
      width: 100%;
      overflow-x: ${config.hasScroll ? 'auto' : 'visible'};
      overflow-y: ${config.hasScroll ? 'auto' : 'visible'};
    }
    
    .table {
      width: 100%;
      border-collapse: collapse;
      border-spacing: 0;
      font-size: ${size.fontSize};
      
      thead {
        background: ${colors.header};
        border-bottom: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
        
        th {
          padding: ${size.cellPadding};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          text-align: left;
          border-bottom: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
          position: relative;
          white-space: nowrap;
          
          &.sortable {
            cursor: pointer;
            user-select: none;
            
            &:hover {
              background: ${colors.hover};
            }
          }
          
          &.center {
            text-align: center;
          }
          
          &.right {
            text-align: right;
          }
        }
        
        .table-sort-icon {
          display: inline-flex;
          align-items: center;
          margin-left: ${theme.spacing.xs};
          color: ${colors.sortIcon};
          font-size: 12px;
          
          &.asc {
            transform: rotate(180deg);
          }
        }
      }
      
      tbody {
        tr {
          border-bottom: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
          transition: all 0.2s ease;
          
          ${config.striped && css`
            &:nth-child(even) {
              background: ${colors.background};
            }
            
            &:nth-child(odd) {
              background: ${colors.background};
            }
          `}
          
          ${config.hoverable && css`
            &:hover {
              background: ${colors.hover};
            }
          `}
          
          &.selected {
            background: ${colors.selected};
            color: ${colors.selectedColor};
          }
          
          &.disabled {
            opacity: 0.5;
            pointer-events: none;
          }
          
          td {
            padding: ${size.cellPadding};
            color: ${colors.text};
            border-bottom: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
            
            &.center {
              text-align: center;
            }
            
            &.right {
              text-align: right;
            }
          }
        }
      }
      
      tfoot {
        background: ${colors.header};
        border-top: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
        
        td {
          padding: ${size.cellPadding};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          border-top: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
        }
      }
    }
    
    .table-selection {
      display: flex;
      align-items: center;
      justify-content: center;
      
      input[type="checkbox"],
      input[type="radio"] {
        margin: 0;
        cursor: pointer;
      }
    }
    
    .table-expand-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      cursor: pointer;
      transition: transform 0.2s ease;
      
      &.expanded {
        transform: rotate(90deg);
      }
      
      &:hover {
        color: ${theme.colors.brand[500]};
      }
    }
    
    .table-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .table-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
    }
    
    .table-pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${size.padding};
      border-top: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
      background: ${colors.header};
      
      .pagination-info {
        color: ${colors.textSecondary};
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .pagination-controls {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        
        .pagination-button {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
            border-color: ${colors.border};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          &.active {
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border-color: ${theme.colors.brand[500]};
          }
        }
        
        .pagination-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          color: ${colors.text};
          
          &:focus {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 1px;
          }
        }
      }
    }
    
    .table-resize-handle {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 4px;
      cursor: col-resize;
      background: transparent;
      
      &:hover {
        background: ${theme.colors.brand[500]};
      }
    }
  `;
};

/**
 * Creates responsive styles for Table
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .table {
      font-size: ${theme.typography.fontSize.sm};
      
      thead th,
      tbody td,
      tfoot td {
        padding: 4px 8px;
      }
    }
    
    .table-pagination {
      flex-direction: column;
      gap: ${theme.spacing.sm};
      align-items: stretch;
      
      .pagination-controls {
        justify-content: center;
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .table {
      font-size: ${theme.typography.fontSize.xs};
      
      thead th,
      tbody td,
      tfoot td {
        padding: 2px 4px;
      }
    }
    
    .table-pagination {
      .pagination-controls {
        flex-wrap: wrap;
        gap: ${theme.spacing.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for table
 * @returns {string} CSS string for animations
 */
export const createTableAnimations = (): string => css`
  @keyframes table-row-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes table-row-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes table-row-highlight {
    0%, 100% {
      background: transparent;
    }
    50% {
      background: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes table-loading-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes table-sort-icon-rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(180deg);
    }
  }
`;
