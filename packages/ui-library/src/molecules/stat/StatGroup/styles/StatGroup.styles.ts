/**
 * Stat Group Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for StatGroup molecule.
 * Provides consistent styling for stat group layouts
 * with theme integration and layout support.
 * 
 * IMPORTANT: Theme objects are always guaranteed as a design principle,
 * so no fallback values should be used.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { StatGroupLayout, IStatGroupGridConfig } from '../interfaces';

/**
 * Create advanced grid styles based on configuration
 */
export const createAdvancedGridStyles = (theme: ThemeTokens, gridConfig?: IStatGroupGridConfig): string => {
    if (!gridConfig) {
        return '';
    }

    const {
        columns = 'repeat(auto-fit, minmax(120px, 1fr))',
        minColumnWidth = 120,
        maxColumns = 4,
        gap = 'md',
        autoFit = true,
        templateAreas,
        responsive
    } = gridConfig;

    const gapValue = (theme.spacing as Record<string, string>)[gap] || theme.spacing.md;

    let gridTemplate = '';
    if (typeof columns === 'number') {
        gridTemplate = `repeat(${Math.min(columns, maxColumns)}, 1fr)`;
    } else if (autoFit && minColumnWidth) {
        gridTemplate = `repeat(auto-fit, minmax(${minColumnWidth}px, 1fr))`;
    } else {
        gridTemplate = columns;
    }

    const baseGridStyles = `
        display: grid;
        grid-template-columns: ${gridTemplate};
        gap: ${gapValue};
        align-items: start;
    `;

    const templateAreasStyles = templateAreas ? `
        grid-template-areas: ${templateAreas.map((area: string) => `"${area}"`).join(' ')};
    ` : '';

    // Responsive styles
    const responsiveStyles = responsive ? `
        @media (max-width: 768px) {
            ${responsive.sm ? createAdvancedGridStyles(theme, { ...gridConfig, ...responsive.sm }) : ''}
        }
        @media (min-width: 769px) and (max-width: 1024px) {
            ${responsive.md ? createAdvancedGridStyles(theme, { ...gridConfig, ...responsive.md }) : ''}
        }
        @media (min-width: 1025px) and (max-width: 1440px) {
            ${responsive.lg ? createAdvancedGridStyles(theme, { ...gridConfig, ...responsive.lg }) : ''}
        }
        @media (min-width: 1441px) {
            ${responsive.xl ? createAdvancedGridStyles(theme, { ...gridConfig, ...responsive.xl }) : ''}
        }
    ` : '';

    return `
        ${baseGridStyles}
        ${templateAreasStyles}
        ${responsiveStyles}
    `;
};

/**
 * Create stat group styles based on theme and layout
 */
export const createStatGroupStyles = (theme: ThemeTokens, layout: StatGroupLayout = 'horizontal') => {
    const baseStyles = css`
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        padding: ${theme.spacing.md};
        border-radius: 8px;
        background-color: ${theme.colors.background.secondary};
        border: 1px solid ${theme.colors.border.light};
        transition: all 0.2s ease-in-out;
    `;

    const layoutStyles = {
        horizontal: css`
            flex-direction: row;
            justify-content: flex-start;
            flex-wrap: wrap;
        `,

        vertical: css`
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
        `,

        grid: css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.lg};
        `,

        'grid-2x2': css`
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.lg};
        `,

        'grid-3x3': css`
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.lg};
        `,

        'grid-responsive': css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.lg};
            
            @media (max-width: 768px) {
                grid-template-columns: 1fr;
            }
            
            @media (min-width: 769px) and (max-width: 1024px) {
                grid-template-columns: repeat(2, 1fr);
            }
            
            @media (min-width: 1025px) {
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            }
        `,

        'masonry': css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.lg};
            
            .stat-item {
                align-self: start;
            }
        `,

        flex: css`
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
        `
    };

    return css`
        ${baseStyles}
        ${layoutStyles[layout]}
    `;
};

/**
 * Stat group container styles with borders
 */
export const createStatGroupBorderedStyles = (theme: ThemeTokens, layout: StatGroupLayout = 'horizontal') => css`
    ${createStatGroupStyles(theme, layout)}
    
    .stat-item {
        border: 1px solid ${theme.colors.border.medium};
        border-radius: 4px;
        background-color: ${theme.colors.background.primary};
        
        &:hover {
            border-color: ${theme.colors.brand['300']};
            box-shadow: ${theme.shadows.sm};
        }
    }
`;

/**
 * Stat group highlighted styles
 */
export const getStatGroupHighlightedStyles = () => css`
    .stat-group.highlighted {
        background-color: #fff3cd;
        border-color: #ffeaa7;
        
        .stat-item {
            background-color: #fff8e1;
            border-color: #ffc107;
        }
    }
`;

/**
 * Responsive styles for stat groups
 */
export const getStatGroupResponsiveStyles = () => css`
    @media (max-width: 768px) {
        .stat-group {
            flex-direction: column;
            gap: 12px;
            padding: 12px;
        }
        
        .stat-group.grid {
            grid-template-columns: 1fr;
            gap: 12px;
        }
    }
    
    @media (max-width: 480px) {
        .stat-group {
            padding: 8px;
            gap: 8px;
        }
        
        .stat-item {
            min-width: 60px;
            padding: 6px;
        }
    }
`;
