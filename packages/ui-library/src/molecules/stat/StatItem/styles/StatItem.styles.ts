/**
 * Stat Item Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for the StatItem molecule.
 * Provides consistent styling across all stat display patterns
 * with theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { StatItemVariant } from '../interfaces';

/**
 * Create stat item styles based on theme and variant
 */
export const createStatItemStyles = (theme: ThemeTokens, variant: StatItemVariant = 'default') => {
    const baseStyles = css`
        display: flex;
        align-items: center;
        gap: ${theme.spacing?.xs || '4px'};
        padding: ${theme.spacing?.sm || '8px'};
        border-radius: 6px;
        background-color: ${theme.colors?.background?.secondary || '#f8f9fa'};
        border: 1px solid ${theme.colors?.border?.light || '#e9ecef'};
        transition: all 0.2s ease-in-out;
        cursor: default;
        
        &:hover {
            background-color: ${theme.colors?.background?.tertiary || '#e9ecef'};
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 3px rgba(0, 0, 0, 0.1)'};
        }
        
        &:active {
            transform: translateY(0);
            box-shadow: none;
        }
    `;

    const variantStyles = {
        default: css`
            min-width: 80px;
        `,

        compact: css`
            padding: ${theme.spacing?.xs || '4px'} ${theme.spacing?.sm || '8px'};
            min-width: 60px;
            gap: ${theme.spacing?.xs || '4px'};
        `,

        large: css`
            padding: ${theme.spacing?.md || '16px'};
            min-width: 120px;
            gap: ${theme.spacing?.sm || '8px'};
            
            .stat-value {
                font-size: ${theme.typography?.fontSize?.lg || '18px'};
                font-weight: ${theme.typography?.fontWeight?.bold || '700'};
            }
        `,

        unread: css`
            background-color: ${theme.colors?.brand?.['50'] || '#e3f2fd'};
            border-color: ${theme.colors?.brand?.['200'] || '#90caf9'};
            
            .stat-value {
                color: ${theme.colors?.brand?.['600'] || '#1976d2'};
                font-weight: ${theme.typography?.fontWeight?.bold || '700'};
            }
            
            .stat-label {
                color: ${theme.colors?.brand?.['700'] || '#1565c0'};
            }
        `,

        count: css`
            justify-content: center;
            min-width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: ${theme.colors?.brand?.['500'] || '#2196f3'};
            color: #ffffff;
            
            .stat-value {
                color: #ffffff;
                font-weight: ${theme.typography?.fontWeight?.bold || '700'};
            }
            
            .stat-label {
                display: none;
            }
        `,

        notification: css`
            background-color: ${theme.colors?.background?.primary || '#ffffff'};
            border-color: ${theme.colors?.border?.medium || '#dee2e6'};
            
            .stat-value {
                font-size: ${theme.typography?.fontSize?.base || '14px'};
                font-weight: ${theme.typography?.fontWeight?.semibold || '600'};
                color: ${theme.colors?.text?.primary || '#212529'};
            }
            
            .stat-label {
                font-size: ${theme.typography?.fontSize?.sm || '12px'};
                color: ${theme.colors?.text?.secondary || '#6c757d'};
            }
        `,

        profile: css`
            flex-direction: column;
            align-items: flex-start;
            padding: ${theme.spacing?.md || '16px'};
            min-width: 100px;
            
            .stat-value {
                font-size: ${theme.typography?.fontSize?.xl || '20px'};
                font-weight: ${theme.typography?.fontWeight?.bold || '700'};
                color: ${theme.colors?.text?.primary || '#212529'};
            }
            
            .stat-label {
                font-size: ${theme.typography?.fontSize?.sm || '12px'};
                color: ${theme.colors?.text?.secondary || '#6c757d'};
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
        `
    };

    return css`
        ${baseStyles}
        ${variantStyles[variant]}
    `;
};

/**
 * Stat value styles
 */
export const statValueStyles = css`
    font-size: 14px;
    font-weight: 600;
    color: #212529;
    line-height: 1;
    flex-shrink: 0;
`;

/**
 * Stat label styles
 */
export const statLabelStyles = css`
    font-size: 12px;
    color: #6c757d;
    line-height: 1;
    white-space: nowrap;
`;

/**
 * Stat icon styles
 */
export const statIconStyles = css`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: #6c757d;
`;

/**
 * Animation styles for stat items
 */
export const getStatItemAnimationStyles = () => css`
    @keyframes statItemPulse {
        0% { opacity: 1; }
        50% { opacity: 0.7; }
        100% { opacity: 1; }
    }
    
    .stat-item.highlighted {
        animation: statItemPulse 2s ease-in-out infinite;
    }
`;
