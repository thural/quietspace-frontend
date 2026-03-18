/**
 * Card RSD Implementation
 *
 * RSD version of the Card component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Card for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseCardProps } from './interfaces/ICard.base';
import type { IInteractiveCardProps } from './interfaces/ICard.interactive';
import { createRsdStyles, createRsdDynamicStyles } from './Card.rsd.styles';

/**
 * RSD Card Component Props - Same as unified for compatibility
 * Combines Base + Interactive features for RSD platform
 */
export interface ICardProps extends
    IBaseCardProps,
    IInteractiveCardProps {
    // Inherits ALL functionality from base interfaces
    // Additional RSD-specific props
    hoverable?: boolean;
    clickable?: boolean;
    selected?: boolean;
    disabled?: boolean;
    loading?: boolean;
    image?: string;
    imageAlt?: string;
    imagePosition?: 'top' | 'bottom' | 'left' | 'right' | 'background';
    radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
    shadow?: boolean;
    border?: boolean;
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    backgroundColor?: string;
    textColor?: string;
    width?: string | number;
    height?: string | number;
    minHeight?: string | number;
    maxHeight?: string | number;
    tooltip?: string;
    ariaLabel?: string;
    ariaDescribedBy?: string;
    autoFocus?: boolean;
    tabIndex?: number;
    role?: string;
}

/**
 * RSD Card Component State
 */
export interface ICardState extends IBaseComponentState {
    /** Whether card is currently hovered */
    isHovered?: boolean;

    /** Whether card is currently active (pressed) */
    isActive?: boolean;

    /** Whether card was recently clicked */
    isClicked?: boolean;
}

/**
 * RSD Card Component
 * 
 * Multiplatform card component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Card extends BaseClassComponent<ICardProps, ICardState> {
    static displayName = 'Card';

    // RSD styles created at module level for static analysis
    private styles = createRsdStyles();
    private dynamicStyles = createRsdDynamicStyles();

    protected getInitialState(): Partial<ICardState> {
        return {
            isHovered: false,
            isActive: false,
            isClicked: false,
        };
    }

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: true });

        if (this.props.onMouseEnter) {
            this.props.onMouseEnter(event);
        }
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: false, isActive: false });

        if (this.props.onMouseLeave) {
            this.props.onMouseLeave(event);
        }
    };

    /**
     * Handle mouse down
     */
    private handleMouseDown = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isActive: true });
    };

    /**
     * Handle mouse up
     */
    private handleMouseUp = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isActive: false });
    };

    /**
     * Handle click
     */
    private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isClicked: true });

        // Reset clicked state after animation
        setTimeout(() => {
            this.setState({ isClicked: false });
        }, 200);

        if (this.props.onClick) {
            this.props.onClick(event);
        }
    };

    /**
     * Get card element styles
     */
    private getCardStyles(): any {
        const { 
            variant = 'default', 
            size = 'md', 
            disabled, 
            selected, 
            loading, 
            clickable, 
            hoverable,
            radius,
            shadow,
            border,
            padding,
            backgroundColor,
            textColor,
            width,
            height,
            minHeight,
            maxHeight
        } = this.props;

        const { isHovered, isActive } = this.state;

        const styles = [
            this.styles.base,
            this.styles[variant],
            this.styles[size],
        ];

        // Apply state-based styles
        if (disabled) {
            styles.push(this.styles.disabled);
        }

        if (selected) {
            styles.push(this.styles.selected);
        }

        if (loading) {
            styles.push(this.styles.loading);
        }

        if (clickable) {
            styles.push(this.styles.clickable);
        }

        if (hoverable) {
            styles.push(this.styles.hoverable);
        }

        // Apply custom styles
        if (radius) {
            styles.push(this.styles[`radius${radius.charAt(0).toUpperCase() + radius.slice(1)}`]);
        }

        if (shadow) {
            styles.push(this.styles.shadowMd);
        }

        if (!border) {
            styles.push(this.styles.borderNone);
        }

        if (padding) {
            const paddingKey = `padding${padding.charAt(0).toUpperCase() + padding.slice(1)}`;
            styles.push(this.styles[paddingKey]);
        }

        // Apply dynamic styles
        if (backgroundColor) {
            styles.push(this.dynamicStyles.withBackgroundColor(backgroundColor));
        }

        if (textColor) {
            styles.push(this.dynamicStyles.withTextColor(textColor));
        }

        if (width) {
            styles.push(this.dynamicStyles.withWidth(width));
        }

        if (height) {
            styles.push(this.dynamicStyles.withHeight(height));
        }

        if (minHeight) {
            styles.push(this.dynamicStyles.withMinHeight(minHeight));
        }

        if (maxHeight) {
            styles.push(this.dynamicStyles.withMaxHeight(maxHeight));
        }

        return styles;
    }

    /**
     * Get image styles
     */
    private getImageStyles(): any {
        const { imagePosition } = this.props;

        const styles = [this.styles.image];

        if (imagePosition) {
            const positionKey = `image${imagePosition.charAt(0).toUpperCase() + imagePosition.slice(1)}`;
            styles.push(this.styles[positionKey]);
        }

        return styles;
    }

    /**
     * Render image if provided
     */
    private renderImage(): React.ReactNode {
        const { image, imageAlt, imagePosition } = this.props;

        if (!image) return null;

        const imageStyles = this.getImageStyles();
        const containerStyles = [
            this.styles.imageContainer,
            imagePosition === 'background' && this.styles.imageBackground,
        ];

        return (
            <div style={containerStyles}>
                <img
                    src={image}
                    alt={imageAlt || ''}
                    style={imageStyles}
                />
            </div>
        );
    }

    /**
     * Render header section
     */
    private renderHeader(): React.ReactNode {
        const { title, subtitle } = this.props;

        if (!title && !subtitle) return null;

        return (
            <div style={this.styles.header}>
                {title && (
                    <h3 style={this.styles.title}>
                        {title}
                    </h3>
                )}
                {subtitle && (
                    <p style={this.styles.subtitle}>
                        {subtitle}
                    </p>
                )}
            </div>
        );
    }

    /**
     * Render footer section
     */
    private renderFooter(): React.ReactNode {
        const { footer, actions } = this.props;

        if (!footer && !actions) return null;

        return (
            <div style={this.styles.footer}>
                {footer && (
                    <div>{footer}</div>
                )}
                {actions && (
                    <div style={this.styles.actions}>
                        {actions}
                    </div>
                )}
            </div>
        );
    }

    /**
     * Render badge if provided
     */
    private renderBadge(): React.ReactNode {
        const { badge } = this.props;

        if (!badge) return null;

        return (
            <div style={this.styles.badge}>
                {badge}
            </div>
        );
    }

    /**
     * Render overlay if provided
     */
    private renderOverlay(): React.ReactNode {
        const { overlay } = this.props;

        if (!overlay) return null;

        return (
            <div style={this.styles.overlay}>
                {overlay}
            </div>
        );
    }

    /**
     * Render card content
     */
    protected renderContent(): React.ReactNode {
        const {
            children,
            header,
            footer,
            title,
            subtitle,
            image,
            badge,
            overlay,
            actions,
            theme,
            className,
            testId,
            id,
            tooltip,
            ariaLabel,
            ariaDescribedBy,
            autoFocus,
            tabIndex,
            role,
            // Event handlers are handled separately
            onClick,
            onMouseEnter,
            onMouseLeave,
            // Style props are handled separately
            variant,
            size,
            disabled,
            selected,
            loading,
            clickable,
            hoverable,
            radius,
            shadow,
            border,
            padding,
            backgroundColor,
            textColor,
            width,
            height,
            minHeight,
            maxHeight,
            // Image props are handled separately
            imageAlt,
            imagePosition,
            ...restProps
        } = this.props;

        return (
            <div
                className={className}
                data-testid={testId}
                id={id}
                style={this.getCardStyles()}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onMouseDown={this.handleMouseDown}
                onMouseUp={this.handleMouseUp}
                onClick={this.handleClick}
                title={tooltip}
                aria-label={ariaLabel}
                aria-describedby={ariaDescribedBy}
                autoFocus={autoFocus}
                tabIndex={tabIndex}
                role={role}
                {...restProps}
            >
                {/* Background Image */}
                {image && imagePosition === 'background' && this.renderImage()}

                {/* Badge */}
                {this.renderBadge()}

                {/* Overlay */}
                {this.renderOverlay()}

                {/* Image (top/left/right) */}
                {image && imagePosition !== 'background' && this.renderImage()}

                {/* Header */}
                {this.renderHeader()}

                {/* Content */}
                {children && (
                    <div style={this.styles.content}>
                        {children}
                    </div>
                )}

                {/* Footer */}
                {this.renderFooter()}
            </div>
        );
    }
}
