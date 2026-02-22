
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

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
        `
    };

    return css`
        position: relative;
        background-color: ${getColor(theme, 'background.primary')};
        border-radius: ${getRadius(theme, 'md')};
        overflow: hidden;
        
        ${sizeStyles[size]}
        
        ${bordered && css`
            border: 1px solid ${getColor(theme, 'border.primary')};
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
        border-bottom: 1px solid ${getColor(theme, 'border.primary')};
        font-weight: ${getTypography(theme, 'fontWeight.semibold')};
        color: ${getColor(theme, 'text.primary')};
        padding: ${paddingStyles[size]};
        text-align: left;
    `;
};
background - color: #f9fafb;
border - bottom: 1px solid #e5e7eb;
        
        th {
    padding: ${ paddingStyles[size] };
    font - weight: 600;
    color: #374151;
    text - align: left;
    border - right: 1px solid #e5e7eb;
            
            &: last - child {
        border - right: none;
    }
            
            &.sortable {
        cursor: pointer;
        user - select: none;
                
                &:hover {
            background - color: #f3f4f6;
        }
    }
            
            &.sorted - asc::after {
        content: ' ↑';
        color: #3b82f6;
    }
            
            &.sorted - desc::after {
        content: ' ↓';
        color: #3b82f6;
    }
}
`;
};

/**
 * Creates table body styles using theme tokens
 * @returns {string} CSS string for table body styling
 */
export const createTableBodyStyles = (): string => css`
    tr {
    border - bottom: 1px solid #f3f4f6;
    transition: background - color 0.2s ease;
        
        &:hover {
        background - color: #f9fafb;
    }
        
        &.selected {
        background - color: #eff6ff;
    }
        
        &.expanded {
        background - color: #fefce8;
    }
}
    
    td {
    padding: 0.75rem 1rem;
    color: #374151;
    border - right: 1px solid #f3f4f6;
        
        &: last - child {
        border - right: none;
    }
}
`;

/**
 * Creates cell styles using theme tokens
 * @param {'left' | 'center' | 'right'} align - Cell alignment
 * @param {boolean} editable - Whether cell is editable
 * @returns {string} CSS string for cell styling
 */
export const createCellStyles = (
    align: 'left' | 'center' | 'right' = 'left',
    editable: boolean = false
): string => {
    const alignStyles = {
        left: css`text - align: left; `,
        center: css`text - align: center; `,
        right: css`text - align: right; `
    };

    return css`
        ${ alignStyles[align] }
        
        ${
    editable && css`
            cursor: pointer;
            
            &:hover {
                background-color: #f3f4f6;
            }
        `}
`;
};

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
font - size: 0.75rem;
`,
        middle: css`
padding: 0.75rem;
font - size: 0.875rem;
`,
        large: css`
padding: 1rem;
font - size: 1rem;
`
    };

    return css`
display: flex;
align - items: center;
justify - content: space - between;
padding: 0.75rem 1rem;
background - color: #ffffff;
border - top: 1px solid #e5e7eb;
        
        ${ sizeStyles[size] }
        
        .pagination - info {
    color: #6b7280;
}
        
        .pagination - controls {
    display: flex;
    align - items: center;
    gap: 0.5rem;
}
        
        .pagination - button {
    padding: 0.25rem 0.5rem;
    border: 1px solid #d1d5db;
    background - color: #ffffff;
    color: #374151;
    border - radius: 0.25rem;
    cursor: pointer;
            
            &: hover: not(: disabled) {
        background - color: #f9fafb;
    }
            
            &:disabled {
        opacity: 0.5;
        cursor: not - allowed;
    }
            
            &.active {
        background - color: #3b82f6;
        color: #ffffff;
        border - color: #3b82f6;
    }
}
        
        .page - size - selector {
    padding: 0.25rem 0.5rem;
    border: 1px solid #d1d5db;
    border - radius: 0.25rem;
    background - color: #ffffff;
}
`;
};

/**
 * Creates selection column styles using theme tokens
 * @returns {string} CSS string for selection column styling
 */
export const createSelectionColumnStyles = (): string => css`
width: 3rem;
text - align: center;
    
    .selection - checkbox {
    cursor: pointer;
}
`;

/**
 * Creates resize handle styles using theme tokens
 * @returns {string} CSS string for resize handle styling
 */
export const createResizeHandleStyles = (): string => css`
position: absolute;
top: 0;
right: 0;
bottom: 0;
width: 4px;
background - color: transparent;
cursor: col - resize;
    
    &:hover {
    background - color: #3b82f6;
}
    
    &.resizing {
    background - color: #3b82f6;
}
`;

/**
 * Creates filter dropdown styles using theme tokens
 * @returns {string} CSS string for filter dropdown styling
 */
export const createFilterDropdownStyles = (): string => css`
position: absolute;
top: 100 %;
left: 0;
z - index: 1000;
background - color: #ffffff;
border: 1px solid #e5e7eb;
border - radius: 0.375rem;
box - shadow: 0 10px 15px - 3px rgba(0, 0, 0, 0.1);
padding: 0.75rem;
min - width: 200px;
    
    .filter - input {
    width: 100 %;
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border - radius: 0.25rem;
    margin - bottom: 0.5rem;
        
        &:focus {
        outline: none;
        border - color: #3b82f6;
        box - shadow: 0 0 0 1px #3b82f6;
    }
}
    
    .filter - buttons {
    display: flex;
    gap: 0.5rem;
    justify - content: flex - end;
        
        button {
        padding: 0.25rem 0.75rem;
        border: 1px solid #d1d5db;
        border - radius: 0.25rem;
        background - color: #ffffff;
        cursor: pointer;
            
            &:hover {
            background - color: #f9fafb;
        }
            
            &.primary {
            background - color: #3b82f6;
            color: #ffffff;
            border - color: #3b82f6;
                
                &:hover {
                background - color: #2563eb;
            }
        }
    }
}
`;

/**
 * Creates loading overlay styles using theme tokens
 * @returns {string} CSS string for loading overlay styling
 */
export const createLoadingOverlayStyles = (): string => css`
position: absolute;
top: 0;
left: 0;
right: 0;
bottom: 0;
background - color: rgba(255, 255, 255, 0.8);
display: flex;
align - items: center;
justify - content: center;
z - index: 10;
    
    .spinner {
    width: 2rem;
    height: 2rem;
    border: 2px solid #e5e7eb;
    border - top: 2px solid #3b82f6;
    border - radius: 50 %;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0 % { transform: rotate(0deg); }
    100 % { transform: rotate(360deg); }
}
`;

/**
 * Creates empty state styles using theme tokens
 * @returns {string} CSS string for empty state styling
 */
export const createEmptyStateStyles = (): string => css`
display: flex;
flex - direction: column;
align - items: center;
justify - content: center;
padding: 3rem;
color: #6b7280;
    
    .empty - icon {
    font - size: 3rem;
    margin - bottom: 1rem;
    opacity: 0.5;
}
    
    .empty - title {
    font - size: 1.125rem;
    font - weight: 600;
    margin - bottom: 0.5rem;
}
    
    .empty - description {
    font - size: 0.875rem;
    text - align: center;
}
`;

/**
 * Creates expanded row styles using theme tokens
 * @returns {string} CSS string for expanded row styling
 */
export const createExpandedRowStyles = (): string => css`
background - color: #fefce8;
border - bottom: 1px solid #e5e7eb;
    
    .expanded - content {
    padding: 1rem;
}
`;
