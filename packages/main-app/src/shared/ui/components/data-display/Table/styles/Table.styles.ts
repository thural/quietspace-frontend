/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

/**
 * Create table container styles
 */
export const createTableContainerStyles = (
    size: 'small' | 'middle' | 'large' = 'middle',
    bordered: boolean = false,
    className: string = ''
) => {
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
 * Create table styles
 */
export const createTableStyles = (
    tableLayout: 'auto' | 'fixed' = 'auto',
    size: 'small' | 'middle' | 'large' = 'middle'
) => {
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
 * Create cell styles
 */
export const createCellStyles = (
    align: 'left' | 'center' | 'right' = 'left',
    width?: string | number
) => {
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
 * Create selection column styles
 */
export const createSelectionColumnStyles = () => css`
    width: 3rem;
    text-align: center;
    
    .selection-checkbox {
        cursor: pointer;
    }
`;

/**
 * Create resize handle styles
 */
export const createResizeHandleStyles = () => css`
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
 * Create pagination styles
 */
export const createPaginationStyles = (
    size: 'small' | 'middle' | 'large' = 'middle'
) => {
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
 * Create loading overlay styles
 */
export const createLoadingOverlayStyles = () => css`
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
 * Create empty state styles
 */
export const createEmptyStateStyles = () => css`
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
 * Create expanded row styles
 */
export const createExpandedRowStyles = () => css`
    background-color: #fefce8;
    border-bottom: 1px solid #e5e7eb;
    
    .expanded-content {
        padding: 1rem;
    }
`;

/**
 * Create fixed column styles
 */
export const createFixedColumnStyles = (
    position: 'left' | 'right',
    width: number,
    zIndex: number = 1
) => {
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
 * Create scroll styles
 */
export const createScrollStyles = (
    scrollX?: number | string,
    scrollY?: number | string
) => css`
    ${scrollX && css`
        overflow-x: auto;
        max-width: ${typeof scrollX === 'number' ? `${scrollX}px` : scrollX};
    `}
    
    ${scrollY && css`
        overflow-y: auto;
        max-height: ${typeof scrollY === 'number' ? `${scrollY}px` : scrollY};
    `}
`;
