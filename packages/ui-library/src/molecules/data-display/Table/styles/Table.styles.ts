
import { css } from '@emotion/css';

/**
 * Creates table container styles using theme tokens
 * @param {'small' | 'middle' | 'large'} size - Table size
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming'
 * @param {boolean} bordered - Whether table has border
 * @param {string} className - Additional CSS class name
 * @returns {string} CSS string for table container styling
 */
export const createTableContainerStyles = (
    size: 'small' | 'middle' | 'large' = 'middle',
    bordered: boolean = false,
    className: string = ''
): string => {
    const sizeStyles = {
        small: css`
            font-size: 0.875rem;
        `,
        middle: css`
            font-size: 1rem;
        `,
        large: css`
            font-size: 1.125rem;
        `
    };

    return css`
        position: relative;
        background-color: #ffffff;
        border-radius: 0.5rem;
        overflow: hidden;
        
        ${sizeStyles[size]}
        
        ${bordered && css`
            border: 1px solid #e5e7eb;
        `}
        
        ${className}
    `;
};

/**
 * Creates table styles using theme tokens
 * @param {'auto' | 'fixed'} tableLayout - Table layout type
 * @param {'small' | 'middle' | 'large'} size - Table size
 * @returns {string} CSS string for table styling
 */
export const createTableStyles = (
    tableLayout: 'auto' | 'fixed' = 'auto',
    size: 'small' | 'middle' | 'large' = 'middle'
): string => {
    const paddingStyles = {
        small: '0.5rem 0.75rem',
        middle: '0.75rem 1rem',
        large: '1rem 1.25rem'
    };

    return css`
        width: 100%;
        border-collapse: collapse;
        table-layout: ${tableLayout};
        
        thead {
            background-color: #f9fafb;
            border-bottom: 1px solid #e5e7eb;
            
            th {
                padding: ${paddingStyles[size]};
                font-weight: 600;
                color: #374151;
                text-align: left;
                border-right: 1px solid #e5e7eb;
                position: relative;
                
                &:last-child {
                    border-right: none;
                }
                
                &.sortable {
                    cursor: pointer;
                    user-select: none;
                    transition: background-color 0.2s ease;
                    
                    &:hover {
                        background-color: #f3f4f6;
                    }
                }
                
                &.sorted-asc::after {
                    content: ' ↑';
                    color: #3b82f6;
                    margin-left: 0.5rem;
                }
                
                &.sorted-desc::after {
                    content: ' ↓';
                    color: #3b82f6;
                    margin-left: 0.5rem;
                }
                
                &.resizable {
                    padding-right: 1rem;
                }
            }
        }
        
        tbody {
            tr {
                border-bottom: 1px solid #f3f4f6;
                transition: background-color 0.2s ease;
                
                &:hover {
                    background-color: #f9fafb;
                }
                
                &.selected {
                    background-color: #eff6ff;
                }
                
                &.expanded {
                    background-color: #fefce8;
                }
            }
            
            td {
                padding: ${paddingStyles[size]};
                color: #374151;
                border-right: 1px solid #f3f4f6;
                
                &:last-child {
                    border-right: none;
                }
            }
        }
        
        tfoot {
            background-color: #f9fafb;
            border-top: 1px solid #e5e7eb;
            
            td {
                padding: ${paddingStyles[size]};
                color: #6b7280;
                font-weight: 500;
            }
        }
    `;
};

/**
 * Creates cell styles using theme tokens
 * @param {'left' | 'center' | 'right'} align - Cell alignment
 * @param {string | number} width - Cell width
 * @returns {string} CSS string for cell styling
 */
export const createCellStyles = (
    align: 'left' | 'center' | 'right' = 'left',
    width?: string | number
): string => {
    const alignStyles = {
        left: css`text-align: left;`,
        center: css`text-align: center;`,
        right: css`text-align: right;`
    };

    return css`
        ${alignStyles[align]}
        ${width && css`width: ${typeof width === 'number' ? `${width}px` : width};`}
    `;
};

/**
 * Creates selection column styles using theme tokens
 * @returns {string} CSS string for selection column styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    width: 3rem;
    text-align: center;
    
    .selection-checkbox {
        cursor: pointer;
    }
`;

/**
 * Creates resize handle styles using theme tokens
 * @returns {string} CSS string for resize handle styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 4px;
    background-color: transparent;
    cursor: col-resize;
    transition: background-color 0.2s ease;
    
    &:hover {
        background-color: #3b82f6;
    }
    
    &.resizing {
        background-color: #3b82f6;
    }
`;

/**
 * Creates pagination styles using theme tokens
 * @param {'small' | 'middle' | 'large'} size - Pagination size
 * @returns {string} CSS string for pagination styling
 */
export const createPaginationStyles = (
    size: 'small' | 'middle' | 'large' = 'middle'
): string => {
    const sizeStyles = {
        small: css`
            padding: 0.5rem;
            font-size: 0.75rem;
        `,
        middle: css`
            padding: 0.75rem;
            font-size: 0.875rem;
        `,
        large: css`
            padding: 1rem;
            font-size: 1rem;
        `
    };

    return css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.75rem 1rem;
        background-color: #ffffff;
        border-top: 1px solid #e5e7eb;
        
        ${sizeStyles[size]}
        
        .pagination-info {
            color: #6b7280;
        }
        
        .pagination-controls {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .pagination-button {
            padding: 0.25rem 0.5rem;
            border: 1px solid #d1d5db;
            background-color: #ffffff;
            color: #374151;
            border-radius: 0.25rem;
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
                background-color: #f9fafb;
                border-color: #9ca3af;
            }
            
            &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
            
            &.active {
                background-color: #3b82f6;
                color: #ffffff;
                border-color: #3b82f6;
            }
        }
        
        .page-size-selector {
            padding: 0.25rem 0.5rem;
            border: 1px solid #d1d5db;
            border-radius: 0.25rem;
            background-color: #ffffff;
            font-size: 0.875rem;
        }
        
        .page-jumper {
            display: flex;
            align-items: center;
            gap: 0.25rem;
            
            input {
                width: 3rem;
                padding: 0.25rem 0.5rem;
                border: 1px solid #d1d5db;
                border-radius: 0.25rem;
                font-size: 0.875rem;
                text-align: center;
                
                &:focus {
                    outline: none;
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 1px #3b82f6;
                }
            }
        }
    `;
};

/**
 * Creates loading overlay styles using theme tokens
 * @returns {string} CSS string for loading overlay styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    
    .spinner {
        width: 2rem;
        height: 2rem;
        border: 2px solid #e5e7eb;
        border-top: 2px solid #3b82f6;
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
 * @returns {string} CSS string for empty state styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    color: #6b7280;
    
    .empty-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    .empty-title {
        font-size: 1.125rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
    
    .empty-description {
        font-size: 0.875rem;
        text-align: center;
    }
`;

/**
 * Creates expanded row styles using theme tokens
 * @returns {string} CSS string for expanded row styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    background-color: #fefce8;
    border-bottom: 1px solid #e5e7eb;
    
    .expanded-content {
        padding: 1rem;
    }
`;

/**
 * Creates fixed column styles using theme tokens
 * @param {'left' | 'right'} position - Column position
 * @param {number} width - Column width
 * @param {number} zIndex - Z-index value
 * @returns {string} CSS string for fixed column styling
 */
export const createFixedColumnStyles = (
    position: 'left' | 'right',
    width: number,
    zIndex: number = 1
): string => {
    const positionStyles = {
        left: css`
            position: sticky;
            left: 0;
            z-index: ${zIndex};
            background-color: #f9fafb;
        `,
        right: css`
            position: sticky;
            right: 0;
            z-index: ${zIndex};
            background-color: #f9fafb;
        `
    };

    return css`
        ${positionStyles[position]}
        width: ${width}px;
        min-width: ${width}px;
    `;
};

/**
 * Creates scroll styles using theme tokens
 * @param {number | string} scrollX - Horizontal scroll value
 * @param {number | string} scrollY - Vertical scroll value
 * @returns {string} CSS string for scroll styling
 */
export const createScrollStyles = (
    scrollX?: number | string,
    scrollY?: number | string
): string => css`
    ${scrollX && css`
        overflow-x: auto;
        max-width: ${typeof scrollX === 'number' ? `${scrollX}px` : scrollX};
    `}
    
    ${scrollY && css`
        overflow-y: auto;
        max-height: ${typeof scrollY === 'number' ? `${scrollY}px` : scrollY};
    `}
`;
