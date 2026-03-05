/**
 * Stat Item Component
 * 
 * Enterprise-grade stat item molecule that provides consistent
 * stat display patterns across the UI library.
 * Eliminates duplicate stat rendering implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../shared/base/BaseClassComponent';
import type { IStatItemProps } from './interfaces';
import { createStatItemStyles, getStatItemAnimationStyles } from './styles';

/**
 * Stat Item Component State
 */
interface IStatItemState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
}

/**
 * Stat Item Component
 * 
 * A reusable stat item molecule that provides consistent
 * stat display across the UI library. Follows atomic
 * design principles as a molecule component.
 */
export class StatItem extends BaseClassComponent<IStatItemProps, IStatItemState> {
    static displayName = 'StatItem';

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IStatItemProps> = {
        variant: 'default',
        showZeros: true,
        className: '',
        testId: 'stat-item',
        highlighted: false
    };

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IStatItemState> {
        return {
            hasError: false,
            error: null,
            isMounted: false
        };
    }

    /**
     * Component did mount
     */
    public override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    /**
     * Component will unmount
     */
    public override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Format value for display
     */
    private formatValue = (value: number | string): string => {
        const { formatValue } = this.props;

        if (formatValue) {
            return formatValue(value);
        }

        if (typeof value === 'number') {
            return value.toLocaleString();
        }

        return String(value);
    };

    /**
     * Handle click event
     */
    private handleClick = (): void => {
        const { onClick } = this.props;

        if (onClick) {
            onClick();
        }
    };

    /**
     * Render icon element
     */
    private renderIcon = (): ReactNode => {
        const { icon } = this.props;

        if (!icon) {
            return null;
        }

        if (typeof icon === 'string') {
            return <span className="stat-icon">{icon}</span>;
        }

        return icon;
    };

    /**
     * Render stat content
     */
    private renderStatContent = (): ReactNode => {
        const { value, label, variant, showZeros } = this.props;
        const { isMounted } = this.state;

        // Don't render if value is zero and showZeros is false
        if (value === 0 && !showZeros && isMounted) {
            return null;
        }

        const formattedValue = this.formatValue(value);

        return (
            <>
                <span className="stat-value">{formattedValue}</span>
                {variant !== 'count' && (
                    <span className="stat-label">{label}</span>
                )}
            </>
        );
    };

    /**
     * Render trend indicator for trend variant
     */
    private renderTrendIndicator = (): ReactNode => {
        const { variant, trend, trendValue, trendPercentage } = this.props;

        if (variant !== 'trend' || !trend) {
            return null;
        }

        const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
        const trendText = trendValue !== undefined ? `${trendValue > 0 ? '+' : ''}${trendValue}` : '';
        const percentageText = trendPercentage !== undefined ? ` (${trendPercentage > 0 ? '+' : ''}${trendPercentage}%)` : '';

        return (
            <div className={`trend-indicator trend-${trend}`}>
                <span>{trendIcon}</span>
                <span>{trendText}{percentageText}</span>
            </div>
        );
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            variant = 'default',
            value,
            label,
            icon,
            className = '',
            testId,
            highlighted = false,
            ariaLabel,
            isHovered = false,
            isActive = false,
            trend,
            trendValue,
            trendPercentage
        } = this.props;

        const theme = this.props.theme;
        const styles = createStatItemStyles(theme, variant);
        const animationStyles = getStatItemAnimationStyles();

        const containerClasses = [
            'stat-item',
            `stat-item-${variant}`,
            className,
            highlighted ? 'highlighted' : '',
            isHovered ? 'hovered' : '',
            isActive ? 'active' : '',
            animationStyles
        ].filter(Boolean).join(' ');

        return (
            <div
                className={containerClasses}
                onClick={this.handleClick}
                data-testid={testId}
                role={this.props.onClick ? 'button' : 'region'}
                aria-label={ariaLabel || `${label}: ${value}`}
                tabIndex={this.props.onClick ? 0 : -1}
            >
                {this.renderIcon()}
                {this.renderStatContent()}
                {this.renderTrendIndicator()}
            </div>
        );
    }
}

export default StatItem;
