/**
 * Trend Stat Item Component
 * 
 * Atomic component with single responsibility for trend visualization.
 * Composes BaseStatItem with trend features only.
 * Tree-shakable and performance-optimized for dashboard displays.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import BaseStatItem, { type IBaseStatItemProps } from './StatItem.base';

/**
 * Trend Stat Item Props - Single Responsibility: Trend Display
 */
export interface ITrendStatItemProps extends IBaseStatItemProps {
    /** Trend direction */
    trend?: 'up' | 'down' | 'neutral';

    /** Trend change value */
    trendValue?: number;

    /** Trend percentage change */
    trendPercentage?: number;

    /** Trend variant styling */
    trendVariant?: 'card' | 'inline' | 'compact';
}

/**
 * Trend Stat Item Component
 * 
 * Atomic component composing BaseStatItem with trend features.
 * Perfect for dashboard metrics, analytics, and trend visualization.
 * Tree-shakable import for optimal bundle size.
 */
export class TrendStatItem extends React.PureComponent<ITrendStatItemProps> {
    static displayName = 'TrendStatItem';

    /**
     * Default props for the component
     */
    static defaultProps: Partial<ITrendStatItemProps> = {
        ...BaseStatItem.defaultProps,
        trend: 'neutral',
        trendVariant: 'card'
    };

    /**
     * Get trend icon based on direction
     */
    private getTrendIcon = (trend: 'up' | 'down' | 'neutral'): string => {
        switch (trend) {
            case 'up':
                return '↑';
            case 'down':
                return '↓';
            case 'neutral':
            default:
                return '→';
        }
    };

    /**
     * Get trend color based on direction
     */
    private getTrendColor = (theme: ThemeTokens, trend: 'up' | 'down' | 'neutral'): string => {
        switch (trend) {
            case 'up':
                return theme.colors.semantic?.success || '#10b981';
            case 'down':
                return theme.colors.semantic?.error || '#ef4444';
            case 'neutral':
            default:
                return theme.colors.text.secondary;
        }
    };

    /**
     * Format trend display text
     */
    private formatTrendText = (): string => {
        const { trendValue, trendPercentage } = this.props;

        const parts: string[] = [];

        if (trendValue !== undefined) {
            const sign = trendValue > 0 ? '+' : '';
            parts.push(`${sign}${trendValue}`);
        }

        if (trendPercentage !== undefined) {
            const sign = trendPercentage > 0 ? '+' : '';
            parts.push(`(${sign}${trendPercentage}%)`);
        }

        return parts.join(' ');
    };

    /**
     * Create trend styles based on variant
     */
    private createTrendStyles = (theme: ThemeTokens): React.CSSProperties => {
        const { trendVariant = 'card', trend = 'neutral' } = this.props;

        const baseTrendStyles: React.CSSProperties = {
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'flex-start' as const,
            padding: theme.spacing.md,
            backgroundColor: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.light}`,
            borderRadius: theme.radius.md,
            transition: 'all 0.2s ease-in-out'
        };

        const variantStyles: Record<string, React.CSSProperties> = {
            card: {
                minWidth: '120px',
                boxShadow: theme.shadows?.sm || '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
            },
            inline: {
                flexDirection: 'row' as const,
                alignItems: 'center' as const,
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                minWidth: 'auto',
                backgroundColor: 'transparent',
                border: 'none'
            },
            compact: {
                padding: theme.spacing.sm,
                minWidth: '100px',
                fontSize: theme.typography.fontSize.sm
            }
        };

        return {
            ...baseTrendStyles,
            ...variantStyles[trendVariant as keyof typeof variantStyles]
        };
    };

    /**
     * Render trend indicator
     */
    private renderTrendIndicator = (): ReactNode => {
        const { trend = 'neutral', trendVariant = 'card' } = this.props;

        if (!trend || trend === 'neutral') {
            return null;
        }

        const theme = this.props.theme;
        const trendIcon = this.getTrendIcon(trend);
        const trendColor = this.getTrendColor(theme, trend);
        const trendText = this.formatTrendText();

        if (!trendText) {
            return null;
        }

        const indicatorStyles: React.CSSProperties = {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            fontSize: trendVariant === 'compact' ? theme.typography.fontSize.xs : theme.typography.fontSize.sm,
            fontWeight: theme.typography.fontWeight.medium,
            color: trendColor,
            marginTop: trendVariant === 'card' ? theme.spacing.xs : '0'
        };

        return (
            <div className="trend-indicator" style={indicatorStyles}>
                <span>{trendIcon}</span>
                <span>{trendText}</span>
            </div>
        );
    };

    /**
     * Render main value with trend-specific styling
     */
    private renderValue = (): ReactNode => {
        const { value, formatValue, trendVariant = 'card' } = this.props;
        const theme = this.props.theme;

        // Format value
        let formattedValue: string;
        if (formatValue) {
            formattedValue = formatValue(value);
        } else if (typeof value === 'number') {
            formattedValue = value.toLocaleString();
        } else {
            formattedValue = String(value);
        }

        const valueStyles: React.CSSProperties = {
            fontSize: trendVariant === 'card' ? theme.typography.fontSize['2xl'] :
                trendVariant === 'compact' ? theme.typography.fontSize.lg :
                    theme.typography.fontSize.xl,
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.text.primary,
            lineHeight: 1
        };

        return (
            <span className="stat-value" style={valueStyles}>
                {formattedValue}
            </span>
        );
    };

    /**
     * Render label with trend-specific styling
     */
    private renderLabel = (): ReactNode => {
        const { label, trendVariant = 'card' } = this.props;
        const theme = this.props.theme;

        const labelStyles: React.CSSProperties = {
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
            marginBottom: trendVariant === 'card' ? theme.spacing.xs : '0',
            textTransform: trendVariant === 'card' ? 'uppercase' : 'none',
            letterSpacing: trendVariant === 'card' ? '0.5px' : '0'
        };

        return (
            <span className="stat-label" style={labelStyles}>
                {label}
            </span>
        );
    };

    /**
     * Main render method with trend features
     */
    public render(): ReactNode {
        const {
            theme,
            testId,
            ariaLabel,
            className = '',
            trendVariant = 'card',
            value,
            label,
            icon,
            trend = 'neutral'
        } = this.props;

        // Validate required props
        if (!theme || value === undefined || value === null || !label) {
            return null;
        }

        const trendStyles = this.createTrendStyles(theme);

        const containerClasses = [
            'trend-stat-item',
            `trend-stat-item-${trendVariant}`,
            className
        ].filter(Boolean).join(' ');

        return (
            <div
                className={containerClasses}
                style={trendStyles}
                data-testid={testId || 'trend-stat-item'}
                role="region"
                aria-label={ariaLabel || `${label}: ${value}${trend ? ` (${trend} trend)` : ''}`}
            >
                {this.renderLabel()}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {this.renderValue()}
                    {icon && (
                        <span className="stat-icon" style={{ fontSize: '14px', marginLeft: '4px' }}>
                            {icon}
                        </span>
                    )}
                </div>
                {this.renderTrendIndicator()}
            </div>
        );
    }
}

export default TrendStatItem;
