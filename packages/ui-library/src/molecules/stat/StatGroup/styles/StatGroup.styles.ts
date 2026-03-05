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
import type { StatGroupLayout } from '../interfaces';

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
