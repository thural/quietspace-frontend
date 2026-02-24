
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getBorderWidth } from '../../../utils';
import { getShadowValue, getTransitionValue } from '../../../utils';

/**
 * Creates data grid container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'middle' | 'large'} size - Grid size
 * @param {boolean} bordered - Whether grid has border
 * @param {string} className - Additional CSS class name
 * @returns {string} CSS string for data grid container styling
 */
export const createDataGridContainerStyles = (
    theme: ThemeTokens,
    size: 'small' | 'middle' | 'large' = 'middle',
    bordered: boolean = false,
    className: string = ''
): string => {
    const sizeStyles = {
        small: css`
            font-size: ${getTypography(theme, 'fontSize.sm')};
        `,
        middle: css`
            font-size: ${getTypography(theme, 'fontSize.md')};
        `,
        large: css`
            font-size: ${getTypography(theme, 'fontSize.lg')};
        `,
    };

    return css`
        position: relative;
        background-color: ${getColor(theme, 'background.primary')};
        border-radius: ${getRadius(theme, 'md')};
        overflow: hidden;
        
        ${sizeStyles[size]}
        
        ${bordered && css`
            border: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
        `}
        
        ${className}
    `;
};

/**
 * Creates table styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'auto' | 'fixed'} tableLayout - Table layout type
 * @param {boolean} virtual - Whether table is virtualized
 * @returns {string} CSS string for table styling
 */
export const createTableStyles = (
    theme: ThemeTokens,
    tableLayout: 'auto' | 'fixed' = 'auto',
    virtual: boolean = false
): string => css`
    width: 100%;
    border-collapse: collapse;
    table-layout: ${tableLayout};
    
    ${virtual && css`
        display: block;
        overflow-y: auto;
        max-height: 400px;
    `}
`;

/**
 * Creates table header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'middle' | 'large'} size - Header size
 * @returns {string} CSS string for table header styling
 */
export const createTableHeaderStyles = (
    theme: ThemeTokens,
    size: 'small' | 'middle' | 'large' = 'middle'
): string => {
    const paddingStyles = {
        small: `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}`,
        middle: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
        large: `${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')}`
    };

    return css`
        background-color: ${getColor(theme, 'background.secondary')};
        border-bottom: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
        
        th {
            padding: ${paddingStyles[size]};
            font-weight: ${getTypography(theme, 'fontWeight.semibold')};
            color: ${getColor(theme, 'text.primary')};
            text-align: left;
            border-right: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
            
            &:last-child {
                border-right: none;
            }
            
            &.sortable {
                cursor: pointer;
                user-select: none;
                
                &:hover {
                    background-color: ${getColor(theme, 'background.tertiary')};
                }
            }
            
            &.sorted-asc::after {
                content: ' ↑';
                color: ${getColor(theme, 'brand.primary')};
            }
            
            &.sorted-desc::after {
                content: ' ↓';
                color: ${getColor(theme, 'brand.primary')};
            }
        }
    `;
};

/**
 * Creates table body styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for table body styling
 */
export const createTableBodyStyles = (theme: ThemeTokens): string => css`
    tr {
        border-bottom: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.secondary')};
        transition: background-color 0.2s ease;
        
        &:hover {
            background-color: ${getColor(theme, 'background.tertiary')};
        }
        
        &.selected {
            background-color: ${getColor(theme, 'brand.light')};
        }
        
        &.expanded {
            background-color: ${getColor(theme, 'warning.light')};
        }
    }
    
    td {
        padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
        color: ${getColor(theme, 'text.primary')};
        border-right: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.secondary')};
        
        &:last-child {
            border-right: none;
        }
    }
`;

/**
 * Creates cell styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'left' | 'center' | 'right'} align - Cell alignment
 * @param {boolean} editable - Whether cell is editable
 * @returns {string} CSS string for cell styling
 */
export const createCellStyles = (
    theme: ThemeTokens,
    align: 'left' | 'center' | 'right' = 'left',
    editable: boolean = false
): string => {
    const alignStyles = {
        left: css`text-align: left;`,
        center: css`text-align: center;`,
        right: css`text-align: right;`
    };

    return css`
        ${alignStyles[align]}
        
        ${editable && css`
            cursor: pointer;
            
            &:hover {
                background-color: ${getColor(theme, 'background.tertiary')};
            }
        `}
    `;
};

/**
 * Creates pagination styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'middle' | 'large'} size - Pagination size
 * @returns {string} CSS string for pagination styling
 */
export const createPaginationStyles = (
    theme: ThemeTokens,
    size: 'small' | 'middle' | 'large' = 'middle'
): string => {
    const sizeStyles = {
        small: css`
            padding: ${getSpacing(theme, 'xs')};
            font-size: ${getTypography(theme, 'fontSize.xs')};
        `,
        middle: css`
            padding: ${getSpacing(theme, 'sm')};
            font-size: ${getTypography(theme, 'fontSize.sm')};
        `,
        large: css`
            padding: ${getSpacing(theme, 'md')};
            font-size: ${getTypography(theme, 'fontSize.md')};
        `
    };

    return css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
        background-color: ${getColor(theme, 'background.primary')};
        border-top: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
        
        ${sizeStyles[size]}
        
        .pagination-info {
            color: ${getColor(theme, 'text.secondary')};
        }
        
        .pagination-controls {
            display: flex;
            align-items: center;
            gap: ${getSpacing(theme, 'xs')};
        }
        
        .pagination-button {
            padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
            border: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
            background-color: ${getColor(theme, 'background.primary')};
            color: ${getColor(theme, 'text.primary')};
            border-radius: ${getRadius(theme, 'sm')};
            cursor: pointer;
            
            &:hover:not(:disabled) {
                background-color: ${getColor(theme, 'background.tertiary')};
            }
            
            &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
            
            &.active {
                background-color: ${getColor(theme, 'brand.primary')};
                color: ${getColor(theme, 'text.inverse')};
                border-color: ${getColor(theme, 'brand.primary')};
            }
        }
        
        .page-size-selector {
            padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
            border: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
            border-radius: ${getRadius(theme, 'sm')};
            background-color: ${getColor(theme, 'background.primary')};
        }
    `;
};

/**
 * Creates selection column styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for selection column styling
 */
export const createSelectionColumnStyles = (theme: ThemeTokens): string => css`
    width: ${getSpacing(theme, 'xl')};
    text-align: center;
    
    .selection-checkbox {
        cursor: pointer;
    }
`;

/**
 * Creates resize handle styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for resize handle styling
 */
export const createResizeHandleStyles = (theme: ThemeTokens): string => css`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 4px;
    background-color: transparent;
    cursor: col-resize;
    
    &:hover {
        background-color: ${getColor(theme, 'brand.primary')};
    }
    
    &.resizing {
        background-color: ${getColor(theme, 'brand.primary')};
    }
`;

/**
 * Creates filter dropdown styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for filter dropdown styling
 */
export const createFilterDropdownStyles = (theme: ThemeTokens): string => css`
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 1000;
    background-color: ${getColor(theme, 'background.primary')};
    border: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
    border-radius: ${getRadius(theme, 'md')};
    box-shadow: ${getShadowValue(theme, 'md')};
    padding: ${getSpacing(theme, 'sm')};
    min-width: 200px;
    
    .filter-input {
        width: 100%;
        padding: ${getSpacing(theme, 'sm')};
        border: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
        border-radius: ${getRadius(theme, 'sm')};
        margin-bottom: ${getSpacing(theme, 'xs')};
        
        &:focus {
            outline: none;
            border-color: ${getColor(theme, 'brand.primary')};
            box-shadow: 0 0 0 1px ${getColor(theme, 'brand.primary')};
        }
    }
    
    .filter-buttons {
        display: flex;
        gap: ${getSpacing(theme, 'xs')};
        justify-content: flex-end;
        
        button {
            padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
            border: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
            border-radius: ${getRadius(theme, 'sm')};
            background-color: ${getColor(theme, 'background.primary')};
            cursor: pointer;
            
            &:hover {
                background-color: ${getColor(theme, 'background.tertiary')};
            }
            
            &.primary {
                background-color: ${getColor(theme, 'brand.primary')};
                color: ${getColor(theme, 'text.inverse')};
                border-color: ${getColor(theme, 'brand.primary')};
                
                &:hover {
                    background-color: ${getColor(theme, 'brand.dark')};
                }
            }
        }
    }
`;

/**
 * Creates loading overlay styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading overlay styling
 */
export const createLoadingOverlayStyles = (theme: ThemeTokens): string => css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${getColor(theme, 'overlay.light')};
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    
    .spinner {
        width: ${getSpacing(theme, 'lg')};
        height: ${getSpacing(theme, 'lg')};
        border: ${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'border.primary')};
        border-top: ${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'brand.primary')};
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

/**
 * Creates empty state styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createEmptyStateStyles = (theme: ThemeTokens): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${getSpacing(theme, 'xl')};
    color: ${getColor(theme, 'text.secondary')};
    
    .empty-icon {
        font-size: ${getTypography(theme, 'fontSize.xl')};
        margin-bottom: ${getSpacing(theme, 'md')};
        opacity: 0.5;
    }
    
    .empty-title {
        font-size: ${getTypography(theme, 'fontSize.lg')};
        font-weight: ${getTypography(theme, 'fontWeight.semibold')};
        margin-bottom: ${getSpacing(theme, 'xs')};
    }
    
    .empty-description {
        font-size: ${getTypography(theme, 'fontSize.sm')};
        text-align: center;
    }
`;

/**
 * Creates expanded row styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for expanded row styling
 */
export const createExpandedRowStyles = (theme: ThemeTokens): string => css`
    background-color: ${getColor(theme, 'warning.light')};
    border-bottom: ${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')};
    
    .expanded-content {
        padding: ${getSpacing(theme, 'md')};
    }
`;
