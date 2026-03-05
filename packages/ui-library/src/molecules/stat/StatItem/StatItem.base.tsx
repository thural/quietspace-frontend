/**
 * Base Stat Item Component
 * 
 * Atomic base component with single responsibility for stat display.
 * Follows SOLID principles with minimal bundle footprint.
 * Tree-shakable and performance-optimized.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Atomic Architecture with Generalized Interfaces
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../shared/base/BaseClassComponent';
import type {
    IThemedComponentProps,
    IDisplayConfig,
    IIconConfig,
    ComponentVariant,
    ComponentSize
} from '../../../shared/interfaces/component-patterns';
import type { StatItemVariant, ITrendConfig } from './interfaces';

/**
 * Base Stat Item Props - Single Responsibility: Display Only
 * Extends generalized interfaces with component-specific properties
 */
export interface IBaseStatItemProps extends
    IThemedComponentProps,
    IDisplayConfig,
    IIconConfig {
    /** Display variant for different contexts */
    variant?: StatItemVariant;

    /** Whether to show zero values */
    showZeros?: boolean;

    /** Whether stat should be highlighted */
    highlighted?: boolean;

    /** Trend configuration for trend variant */
    trendConfig?: ITrendConfig;

    // Component-specific extensions
    /** Custom CSS class name */
    className?: string;

    /** Test ID for testing */
    testId?: string;

    /** Accessibility label */
    ariaLabel?: string;

    // Override theme type for proper typing
    theme: ThemeTokens;
}

/**
 * Base Stat Item Component State
 */
interface IBaseStatItemState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
}

/**
 * Base Stat Item Component
 * 
 * Atomic component with single responsibility for stat display.
 * No interaction logic, no trend logic, minimal bundle footprint.
 * Perfect tree-shaking and optimal performance.
 */
export class BaseStatItem extends BaseClassComponent<IBaseStatItemProps, IBaseStatItemState> {
    static displayName = 'BaseStatItem';

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IBaseStatItemProps> = {
        variant: 'default',
        showZeros: true,
        className: '',
        testId: 'base-stat-item'
    };

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IBaseStatItemState> {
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
     * Validate props for enterprise reliability
     */
    private validateProps = (props: IBaseStatItemProps): boolean => {
        if (!props.theme) {
            console.error('BaseStatItem: Theme is required');
            return false;
        }

        if (props.value === undefined || props.value === null) {
            console.error('BaseStatItem: Value is required');
            return false;
        }

        if (!props.label) {
            console.error('BaseStatItem: Label is required');
            return false;
        }

        return true;
    };

    /**
     * Format value with custom formatter or default
     */
    private formatValue = (value: number | string): string => {
        const { formatValue } = this.props;

        if (formatValue) {
            return formatValue(value);
        }

        // Default formatting
        if (typeof value === 'number') {
            return value.toLocaleString();
        }

        return String(value);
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
     * Main render method - Single Responsibility: Display Only
     */
    protected override renderContent(): ReactNode {
        const {
            variant = 'default',
            value,
            label,
            icon,
            className = '',
            testId,
            ariaLabel
        } = this.props;

        // Validate props
        if (!this.validateProps(this.props)) {
            return null;
        }

        const theme = this.props.theme;
        const styles = this.createBaseStyles(theme, variant);

        const containerClasses = [
            'base-stat-item',
            `base-stat-item-${variant}`,
            className
        ].filter(Boolean).join(' ');

        return (
            <div
                className={containerClasses}
                data-testid={testId}
                role="region"
                aria-label={ariaLabel || `${label}: ${value}`}
            >
                {this.renderIcon()}
                {this.renderStatContent()}
            </div>
        );
    }

    /**
     * Create base styles for the component
     */
    private createBaseStyles = (theme: ThemeTokens, variant: string) => {
        const baseStyles = {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            padding: theme.spacing.sm,
            borderRadius: theme.radius.sm,
            backgroundColor: theme.colors.background.secondary,
            border: `1px solid ${theme.colors.border.light}`,
            transition: 'all 0.2s ease-in-out',
            cursor: 'default'
        };

        const variantStyles = {
            default: {
                minWidth: '80px'
            },
            compact: {
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                minWidth: '60px',
                gap: theme.spacing.xs
            },
            large: {
                padding: theme.spacing.md,
                minWidth: '120px',
                gap: theme.spacing.sm,
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.bold
            },
            count: {
                justifyContent: 'center',
                minWidth: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
                color: '#ffffff'
            }
        };

        return { ...baseStyles, ...variantStyles[variant as keyof typeof variantStyles] };
    };
}

export default BaseStatItem;
