/**
 * Stat Group Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for the StatGroup molecule.
 * Provides consistent styling for stat group layouts
 * with theme integration and layout support.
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
        gap: ${theme.spacing?.sm || '8px'};
        padding: ${theme.spacing?.md || '16px'};
        border-radius: 8px;
        background-color: ${theme.colors?.background?.secondary || '#f8f9fa'};
        border: 1px solid ${theme.colors?.border?.light || '#e9ecef'};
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
            gap: ${theme.spacing?.md || '16px'};
            padding: ${theme.spacing?.lg || '24px'};
        `,

        flex: css`
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
        `
    };

    const spacingStyles = {
        xs: css`gap: ${theme.spacing?.xs || '4px'};`,
        sm: css`gap: ${theme.spacing?.sm || '8px'};`,
        md: css`gap: ${theme.spacing?.md || '16px'};`,
        lg: css`gap: ${theme.spacing?.lg || '24px'};`,
        xl: css`gap: ${theme.spacing?.xl || '32px'};`
    };

    return css`
        ${baseStyles}
        ${layoutStyles[layout]}
        ${spacingStyles.md}
    `;
};

/**
 * Stat group container styles with borders
 */
export const createStatGroupBorderedStyles = (theme: ThemeTokens, layout: StatGroupLayout = 'horizontal') => css`
    ${createStatGroupStyles(theme, layout)}
    
    .stat-item {
        border: 1px solid ${theme.colors?.border?.medium || '#dee2e6'};
        border-radius: 4px;
        background-color: ${theme.colors?.background?.primary || '#ffffff'};
        
        &:hover {
            border-color: ${theme.colors?.brand?.['300'] || '#64b5f6'};
            box-shadow: ${theme.shadows?.sm || '0 1px 3px rgba(0, 0, 0, 0.1)'};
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
