/**
 * Stat Item Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for StatItem molecule.
 * Provides consistent styling across all stat display patterns
 * with theme integration and variant support.
 * 
 * IMPORTANT: Theme objects are always guaranteed as a design principle,
 * so no fallback values should be used.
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
        gap: ${theme.spacing.xs};
        padding: ${theme.spacing.sm};
        border-radius: 6px;
        background-color: ${theme.colors.background.secondary};
        border: 1px solid ${theme.colors.border.light};
        transition: all 0.2s ease-in-out;
        cursor: default;
        
        &:hover {
            background-color: ${theme.colors.background.tertiary};
            transform: translateY(-1px);
            box-shadow: ${theme.shadows.sm};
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
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            min-width: 60px;
            gap: ${theme.spacing.xs};
        `,

        large: css`
            padding: ${theme.spacing.md};
            min-width: 120px;
            gap: ${theme.spacing.sm};
            
            .stat-value {
                font-size: ${theme.typography.fontSize.lg};
                font-weight: ${theme.typography.fontWeight.bold};
            }
        `,

        unread: css`
            background-color: ${theme.colors.brand['50']};
            border-color: ${theme.colors.brand['200']};
            
            .stat-value {
                color: ${theme.colors.brand['600']};
                font-weight: ${theme.typography.fontWeight.bold};
            }
            
            .stat-label {
                color: ${theme.colors.brand['700']};
            }
        `,

        count: css`
            justify-content: center;
            min-width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: ${theme.colors.brand['500']};
            color: #ffffff;
            
            .stat-value {
                color: #ffffff;
                font-weight: ${theme.typography.fontWeight.bold};
            }
            
            .stat-label {
                display: none;
            }
        `,

        notification: css`
            background-color: ${theme.colors.background.primary};
            border-color: ${theme.colors.border.medium};
            
            .stat-value {
                font-size: ${theme.typography.fontSize.base};
                font-weight: ${theme.typography.fontWeight.semibold};
                color: ${theme.colors.text.primary};
            }
            
            .stat-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${theme.colors.text.secondary};
            }
        `,

        profile: css`
            flex-direction: column;
            align-items: flex-start;
            padding: ${theme.spacing.md};
            min-width: 100px;
            
            .stat-value {
                font-size: ${theme.typography.fontSize.xl};
                font-weight: ${theme.typography.fontWeight.bold};
                color: ${theme.colors.text.primary};
            }
            
            .stat-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${theme.colors.text.secondary};
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
        `,

        // NEW: Interactive variant for clickable social actions
        interactive: css`
            cursor: pointer;
            user-select: none;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            min-width: 80px;
            justify-content: center;
            border-radius: ${theme.radius.md};
            background-color: ${theme.colors.background.secondary};
            border: 1px solid ${theme.colors.border.light};
            transition: all 0.15s ease-in-out;
            
            &:hover {
                background-color: ${theme.colors.background.tertiary};
                border-color: ${theme.colors.border.medium};
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:active {
                transform: translateY(0);
                box-shadow: ${theme.shadows.sm};
            }
            
            .stat-value {
                font-size: ${theme.typography.fontSize.sm};
                font-weight: ${theme.typography.fontWeight.medium};
                color: ${theme.colors.text.primary};
            }
            
            .stat-label {
                font-size: ${theme.typography.fontSize.xs};
                color: ${theme.colors.text.secondary};
                margin-left: ${theme.spacing.xs};
            }
            
            .stat-icon {
                font-size: ${theme.typography.fontSize.sm};
                margin-right: ${theme.spacing.xs};
            }
        `,

        // NEW: Metadata variant for non-interactive displays
        metadata: css`
            cursor: default;
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            min-width: 60px;
            gap: ${theme.spacing.xs};
            background-color: transparent;
            border: none;
            
            .stat-value {
                font-size: ${theme.typography.fontSize.sm};
                font-weight: ${theme.typography.fontWeight.medium};
                color: ${theme.colors.text.secondary};
            }
            
            .stat-label {
                font-size: ${theme.typography.fontSize.xs};
                color: ${theme.colors.text.secondary};
                opacity: 0.8;
            }
            
            &:hover {
                background-color: ${theme.colors.background.secondary};
            }
        `,

        // NEW: Trend variant for dashboard indicators
        trend: css`
            flex-direction: column;
            align-items: flex-start;
            padding: ${theme.spacing.md};
            min-width: 120px;
            background-color: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            
            .stat-value {
                font-size: ${theme.typography.fontSize['2xl']};
                font-weight: ${theme.typography.fontWeight.bold};
                color: ${theme.colors.text.primary};
                line-height: 1;
            }
            
            .stat-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${theme.colors.text.secondary};
                margin-bottom: ${theme.spacing.xs};
            }
            
            .trend-indicator {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.xs};
                font-size: ${theme.typography.fontSize.xs};
                font-weight: ${theme.typography.fontWeight.medium};
                
                &.trend-up {
                    color: ${theme.colors.semantic?.success || '#28a745'};
                }
                
                &.trend-down {
                    color: ${theme.colors.semantic?.error || '#dc3545'};
                }
                
                &.trend-neutral {
                    color: ${theme.colors.text.secondary};
                }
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
