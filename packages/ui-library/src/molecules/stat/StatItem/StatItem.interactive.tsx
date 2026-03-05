/**
 * Interactive Stat Item Component
 * 
 * Atomic component with single responsibility for interactive stat display.
 * Composes BaseStatItem with interaction features only.
 * Tree-shakable and performance-optimized for social interactions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Atomic Architecture with Generalized Interfaces
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import BaseStatItem, { type IBaseStatItemProps } from './StatItem.base';
import type {
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';

/**
 * Interactive Stat Item Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 */
export interface IInteractiveStatItemProps extends
    IBaseStatItemProps,
    IClickInteractionConfig,
    IEventHandlers {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL event handlers from generalized interfaces
    // NO redefinition of 15+ interaction properties

    // Component-specific extensions
    /** Hover state for visual feedback */
    isHovered?: boolean;

    /** Active/clicked state for visual feedback */
    isActive?: boolean;

    /** Interactive variant styling */
    interactiveVariant?: 'button' | 'link' | 'social';
}

/**
 * Interactive Stat Item Component
 * 
 * Atomic component composing BaseStatItem with interaction features.
 * Perfect for social media interactions, buttons, and clickable stats.
 * Tree-shakable import for optimal bundle size.
 */
export class InteractiveStatItem extends React.PureComponent<IInteractiveStatItemProps> {
    static displayName = 'InteractiveStatItem';

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IInteractiveStatItemProps> = {
        ...BaseStatItem.defaultProps,
        interactiveVariant: 'button',
        isHovered: false,
        isActive: false
    };

    /**
     * Handle click events with proper accessibility
     */
    private handleClick = (event: React.MouseEvent): void => {
        const { onClick } = this.props;

        if (onClick) {
            event.preventDefault();
            onClick();
        }
    };

    /**
     * Handle keyboard events for accessibility
     */
    private handleKeyDown = (event: React.KeyboardEvent): void => {
        const { onClick } = this.props;

        if (onClick && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            onClick();
        }
    };

    /**
     * Create interactive styles based on variant and state
     */
    private createInteractiveStyles = (theme: ThemeTokens): React.CSSProperties => {
        const { interactiveVariant = 'button', isHovered = false, isActive = false } = this.props;

        const baseInteractiveStyles: React.CSSProperties = {
            cursor: 'pointer',
            userSelect: 'none' as const,
            transition: 'all 0.15s ease-in-out',
            position: 'relative' as const
        };

        const variantStyles = {
            button: {
                padding: `${theme.spacing.sm} ${theme.spacing.md}`,
                borderRadius: theme.radius.md,
                backgroundColor: theme.colors.background.secondary,
                border: `1px solid ${theme.colors.border.light}`,
                justifyContent: 'center',
                minWidth: '80px'
            },
            link: {
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                borderRadius: theme.radius.sm,
                backgroundColor: 'transparent',
                border: 'none',
                textDecoration: 'underline',
                color: theme.colors.brand?.['600'] || '#3b82f6'
            },
            social: {
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                borderRadius: theme.radius.md,
                backgroundColor: theme.colors.background.secondary,
                border: `1px solid ${theme.colors.border.light}`,
                justifyContent: 'center',
                minWidth: '60px',
                fontSize: theme.typography.fontSize.sm
            }
        };

        const stateStyles = {
            hover: isHovered ? {
                backgroundColor: theme.colors.background.tertiary,
                borderColor: theme.colors.border.medium,
                transform: 'translateY(-1px)',
                boxShadow: theme.shadows?.md || '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            } : {},
            active: isActive ? {
                backgroundColor: theme.colors.brand?.['100'] || '#dbeafe',
                borderColor: theme.colors.brand?.['300'] || '#93c5fd',
                transform: 'translateY(0)'
            } : {}
        };

        return {
            ...baseInteractiveStyles,
            ...variantStyles[interactiveVariant as keyof typeof variantStyles],
            ...stateStyles.hover,
            ...stateStyles.active
        };
    };

    /**
     * Render icon with interactive styling
     */
    private renderIcon = (): ReactNode => {
        const { icon, interactiveVariant = 'button' } = this.props;

        if (!icon) {
            return null;
        }

        const iconStyles = {
            fontSize: interactiveVariant === 'social' ? '14px' : '16px',
            marginRight: interactiveVariant === 'social' ? '4px' : '6px'
        };

        if (typeof icon === 'string') {
            return <span className="stat-icon" style={iconStyles}>{icon}</span>;
        }

        // Type-safe icon cloning
        const iconElement = icon as React.ReactElement<any>;
        return React.cloneElement(iconElement, {
            style: { ...iconStyles, ...(iconElement.props?.style || {}) }
        });
    };

    /**
     * Render stat content
     */
    private renderStatContent = (): ReactNode => {
        const { value, label, variant, showZeros, formatValue } = this.props;

        // Don't render if value is zero and showZeros is false
        if (value === 0 && !showZeros) {
            return null;
        }

        // Format value
        let formattedValue: string;
        if (formatValue) {
            formattedValue = formatValue(value);
        } else if (typeof value === 'number') {
            formattedValue = value.toLocaleString();
        } else {
            formattedValue = String(value);
        }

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
     * Main render method with interaction features
     */
    public render(): ReactNode {
        const {
            theme,
            onClick,
            testId,
            ariaLabel,
            className = '',
            interactiveVariant = 'button',
            value,
            label,
            icon,
            variant = 'default'
        } = this.props;

        // Validate required props
        if (!theme || value === undefined || value === null || !label) {
            return null;
        }

        const interactiveStyles = this.createInteractiveStyles(theme);

        const containerClasses = [
            'interactive-stat-item',
            `interactive-stat-item-${interactiveVariant}`,
            className
        ].filter(Boolean).join(' ');

        return (
            <div
                className={containerClasses}
                style={interactiveStyles}
                onClick={this.handleClick}
                onKeyDown={this.handleKeyDown}
                data-testid={testId || 'interactive-stat-item'}
                role={onClick ? 'button' : 'region'}
                aria-label={ariaLabel || `${label}: ${value}`}
                tabIndex={onClick ? 0 : -1}
            >
                {this.renderIcon()}
                {this.renderStatContent()}
            </div>
        );
    }
}

export default InteractiveStatItem;
