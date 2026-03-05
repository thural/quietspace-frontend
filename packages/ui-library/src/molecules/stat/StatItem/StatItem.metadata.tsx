/**
 * Metadata Stat Item Component
 * 
 * Atomic component with single responsibility for metadata display.
 * Composes BaseStatItem with metadata features only.
 * Tree-shakable and performance-optimized for search results and listings.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import BaseStatItem, { type IBaseStatItemProps } from './StatItem.base';

/**
 * Metadata Stat Item Props - Single Responsibility: Metadata Display
 */
export interface IMetadataStatItemProps extends IBaseStatItemProps {
    /** Metadata variant styling */
    metadataVariant?: 'inline' | 'compact' | 'minimal';

    /** Show separator before metadata */
    showSeparator?: boolean;

    /** Separator character */
    separator?: string;
}

/**
 * Metadata Stat Item Component
 * 
 * Atomic component composing BaseStatItem with metadata features.
 * Perfect for search results, file metadata, and non-interactive displays.
 * Tree-shakable import for optimal bundle size.
 */
export class MetadataStatItem extends React.PureComponent<IMetadataStatItemProps> {
    static displayName = 'MetadataStatItem';

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IMetadataStatItemProps> = {
        ...BaseStatItem.defaultProps,
        metadataVariant: 'inline',
        showSeparator: false,
        separator: '•'
    };

    /**
     * Create metadata styles based on variant
     */
    private createMetadataStyles = (theme: ThemeTokens): React.CSSProperties => {
        const { metadataVariant = 'inline' } = this.props;

        const baseMetadataStyles: React.CSSProperties = {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            cursor: 'default',
            userSelect: 'none' as const,
            transition: 'all 0.15s ease-in-out'
        };

        const variantStyles: Record<string, React.CSSProperties> = {
            inline: {
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary
            },
            compact: {
                padding: `${theme.spacing.xs}`,
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: theme.typography.fontSize.xs,
                gap: theme.spacing.xs,
                color: theme.colors.text.secondary,
                opacity: 0.8
            },
            minimal: {
                padding: '0',
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: theme.typography.fontSize.xs,
                gap: theme.spacing.xs,
                color: theme.colors.text.secondary,
                opacity: 0.7
            }
        };

        const combinedStyles = {
            ...baseMetadataStyles,
            ...variantStyles[metadataVariant]
        };

        // Add hover effect for inline variant
        if (metadataVariant === 'inline') {
            return {
                ...combinedStyles,
                ':hover': {
                    backgroundColor: theme.colors.background.secondary,
                    borderRadius: theme.radius.sm
                }
            } as React.CSSProperties;
        }

        return combinedStyles;
    };

    /**
     * Render separator if needed
     */
    private renderSeparator = (): ReactNode => {
        const { showSeparator = false, separator = '•' } = this.props;

        if (!showSeparator) {
            return null;
        }

        const theme = this.props.theme;
        const separatorStyles: React.CSSProperties = {
            margin: `0 ${theme.spacing.xs}`,
            color: theme.colors.text.tertiary || '#9ca3af',
            fontSize: '12px'
        };

        return (
            <span className="metadata-separator" style={separatorStyles}>
                {separator}
            </span>
        );
    };

    /**
     * Render icon with metadata-specific styling
     */
    private renderIcon = (): ReactNode => {
        const { icon, metadataVariant = 'inline' } = this.props;

        if (!icon) {
            return null;
        }

        const iconStyles: React.CSSProperties = {
            fontSize: metadataVariant === 'minimal' ? '10px' : '12px',
            marginRight: metadataVariant === 'minimal' ? '2px' : '4px',
            opacity: 0.7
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
     * Render stat content with metadata styling
     */
    private renderStatContent = (): ReactNode => {
        const { value, label, variant, showZeros, formatValue, metadataVariant = 'inline' } = this.props;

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

        const theme = this.props.theme;

        const valueStyles: React.CSSProperties = {
            fontSize: metadataVariant === 'minimal' ? theme.typography.fontSize.xs : 
                     metadataVariant === 'compact' ? theme.typography.fontSize.xs : 
                     theme.typography.fontSize.sm,
            fontWeight: theme.typography.fontWeight.medium,
            color: theme.colors.text.secondary
        };

        const labelStyles: React.CSSProperties = {
            fontSize: metadataVariant === 'minimal' ? theme.typography.fontSize.xs : 
                     metadataVariant === 'compact' ? theme.typography.fontSize.xs : 
                     theme.typography.fontSize.xs,
            color: theme.colors.text.secondary,
            opacity: metadataVariant === 'minimal' ? 0.8 : 0.9,
            marginLeft: metadataVariant === 'minimal' ? '2px' : '4px'
        };

        return (
            <>
                {this.renderSeparator()}
                <span className="stat-value" style={valueStyles}>
                    {formattedValue}
                </span>
                {variant !== 'count' && (
                    <span className="stat-label" style={labelStyles}>
                        {label}
                    </span>
                )}
            </>
        );
    };

    /**
     * Main render method with metadata features
     */
    public render(): ReactNode {
        const {
            theme,
            testId,
            ariaLabel,
            className = '',
            metadataVariant = 'inline',
            value,
            label,
            icon,
            variant = 'default'
        } = this.props;

        // Validate required props
        if (!theme || value === undefined || value === null || !label) {
            return null;
        }

        const metadataStyles = this.createMetadataStyles(theme);

        const containerClasses = [
            'metadata-stat-item',
            `metadata-stat-item-${metadataVariant}`,
            className
        ].filter(Boolean).join(' ');

        return (
            <div
                className={containerClasses}
                style={metadataStyles}
                data-testid={testId || 'metadata-stat-item'}
                role="region"
                aria-label={ariaLabel || `${label}: ${value}`}
            >
                {this.renderIcon()}
                {this.renderStatContent()}
            </div>
        );
    }
}

export default MetadataStatItem;
