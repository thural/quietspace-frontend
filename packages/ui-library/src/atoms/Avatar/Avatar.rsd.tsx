/**
 * Avatar RSD Implementation
 *
 * RSD version of the Avatar component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Avatar for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseAvatarProps } from './interfaces/IAvatar.base';
import type { IInteractiveAvatarProps } from './interfaces/IAvatar.interactive';
import { createRsdStyles, createRsdDynamicStyles } from './Avatar.rsd.styles';

/**
 * RSD Avatar Component Props - Same as unified for compatibility
 * Combines Base + Interactive features for RSD platform
 */
export interface IAvatarProps extends
    IBaseAvatarProps,
    IInteractiveAvatarProps {
    // Inherits ALL functionality from base interfaces
    // Additional RSD-specific props
    src?: string;
    alt?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    variant?: 'circle' | 'square' | 'rounded' | 'hexagon';
    fallback?: React.ReactNode;
    status?: 'online' | 'offline' | 'away' | 'busy';
    badge?: React.ReactNode;
    badgeCount?: number;
    loading?: boolean;
    disabled?: boolean;
    clickable?: boolean;
    bordered?: boolean;
    shadowed?: boolean;
    gradient?: boolean;
    placeholder?: boolean;
    borderWidth?: 'thin' | 'medium' | 'thick';
    responsive?: boolean;
    className?: string;
    testId?: string;
    id?: string;
    style?: any;
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    onMouseEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;
    onMouseLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
}

/**
 * RSD Avatar Component State
 */
export interface IAvatarState extends IBaseComponentState {
    /** Whether avatar is currently hovered */
    isHovered?: boolean;

    /** Whether avatar is currently active (pressed) */
    isActive?: boolean;

    /** Whether avatar is currently focused */
    isFocused?: boolean;

    /** Whether avatar is currently pressed */
    isPressed?: boolean;

    /** Whether avatar image has loaded */
    imageLoaded?: boolean;

    /** Whether avatar image has failed to load */
    imageError?: boolean;
}

/**
 * RSD Avatar Component
 * 
 * Multiplatform avatar component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Avatar extends BaseClassComponent<IAvatarProps, IAvatarState> {
    static displayName = 'Avatar';

    // RSD styles created at module level for static analysis
    private styles = createRsdStyles();
    private dynamicStyles = createRsdDynamicStyles();

    protected getInitialState(): Partial<IAvatarState> {
        return {
            isHovered: false,
            isActive: false,
            isFocused: false,
            isPressed: false,
            imageLoaded: false,
            imageError: false,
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
     * Handle focus
     */
    private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
        this.setState({ isFocused: true });

        if (this.props.onFocus) {
            this.props.onFocus(event);
        }
    };

    /**
     * Handle blur
     */
    private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
        this.setState({ isFocused: false });

        if (this.props.onBlur) {
            this.props.onBlur(event);
        }
    };

    /**
     * Handle click
     */
    private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isPressed: true });

        // Reset pressed state after animation
        setTimeout(() => {
            this.setState({ isPressed: false });
        }, 200);

        if (this.props.onClick) {
            this.props.onClick(event);
        }
    };

    /**
     * Handle image load
     */
    private handleImageLoad = (): void => {
        this.setState({ imageLoaded: true, imageError: false });
    };

    /**
     * Handle image error
     */
    private handleImageError = (): void => {
        this.setState({ imageError: true, imageLoaded: false });
    };

    /**
     * Get avatar container styles
     */
    private getAvatarStyles(): any {
        const {
            variant = 'circle',
            size = 'md',
            loading,
            disabled,
            clickable,
            bordered,
            shadowed,
            gradient,
            placeholder,
            borderWidth = 'medium',
            responsive,
            style
        } = this.props;

        const { isHovered, isActive, isFocused } = this.state;

        const styles = [
            this.styles.base,
            this.styles[variant],
            this.styles[size],
        ];

        // Apply state styles
        if (loading) {
            styles.push(this.styles.loading);
        }

        if (disabled) {
            styles.push(this.styles.disabled);
        }

        if (clickable) {
            styles.push(this.styles.clickable);
        }

        if (bordered) {
            styles.push(this.styles.bordered);
            if (borderWidth) {
                styles.push(this.styles[`border${borderWidth.charAt(0).toUpperCase() + borderWidth.slice(1)}`]);
            }
        }

        if (shadowed) {
            styles.push(this.styles.shadowed);
        }

        if (gradient) {
            styles.push(this.styles.gradient);
        }

        if (placeholder) {
            styles.push(this.styles.placeholder);
        }

        if (responsive) {
            styles.push(this.styles.responsive);
        }

        if (clickable || this.props.onClick) {
            styles.push(this.styles.focusable);
        }

        // Apply custom styles
        if (style) {
            styles.push(style);
        }

        return styles;
    }

    /**
     * Get status indicator styles
     */
    private getStatusStyles(): any {
        const { status } = this.props;

        if (!status) return null;

        const styles = [this.styles.status];

        if (status) {
            styles.push(this.styles[`status${status.charAt(0).toUpperCase() + status.slice(1)}`]);
        }

        return styles;
    }

    /**
     * Get badge styles
     */
    private getBadgeStyles(): any {
        const { badge, badgeCount } = this.props;

        if (!badge && !badgeCount) return null;

        return this.styles.badge;
    }

    /**
     * Get fallback content
     */
    private getFallbackContent(): React.ReactNode {
        const { fallback, children } = this.props;
        const { imageError } = this.state;

        if (!imageError && this.props.src) return null;

        // Use custom fallback if provided
        if (fallback) return fallback;

        // Use children if provided
        if (children) return children;

        // Generate initials from alt text or default
        if (this.props.alt) {
            const initials = this.props.alt
                .split(' ')
                .map(word => word.charAt(0).toUpperCase())
                .slice(0, 2)
                .join('');
            return initials || '?';
        }

        return '?';
    }

    /**
     * Render status indicator
     */
    private renderStatus(): React.ReactNode {
        const styles = this.getStatusStyles();
        if (!styles) return null;

        return <div style={styles} />;
    }

    /**
     * Render badge
     */
    private renderBadge(): React.ReactNode {
        const { badge, badgeCount } = this.props;
        const styles = this.getBadgeStyles();
        if (!styles) return null;

        return (
            <div style={styles}>
                {badge || (badgeCount && badgeCount > 9 ? '9+' : badgeCount)}
            </div>
        );
    }

    /**
     * Render loading overlay
     */
    private renderLoadingOverlay(): React.ReactNode {
        if (!this.props.loading) return null;

        return (
            <div style={this.styles.loadingOverlay}>
                <div style={this.styles.iconPlaceholder}>...</div>
            </div>
        );
    }

    /**
     * Render avatar content
     */
    protected renderContent(): React.ReactNode {
        const {
            src,
            alt,
            children,
            fallback,
            badge,
            badgeCount,
            status,
            loading,
            disabled,
            clickable,
            bordered,
            shadowed,
            gradient,
            placeholder,
            borderWidth,
            responsive,
            className,
            testId,
            id,
            style,
            // Event handlers are handled separately
            onClick,
            onMouseEnter,
            onMouseLeave,
            onFocus,
            onBlur,
            // Style props are handled separately
            variant,
            size,
            ...restProps
        } = this.props;

        const { imageError } = this.state;

        return (
            <div
                className={className}
                data-testid={testId}
                id={id}
                style={this.getAvatarStyles()}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onMouseDown={this.handleMouseDown}
                onMouseUp={this.handleMouseUp}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
                onClick={this.handleClick}
                tabIndex={clickable || onClick ? 0 : undefined}
                role="img"
                aria-label={alt || 'Avatar'}
                {...restProps}
            >
                {/* Image */}
                {src && !imageError && (
                    <img
                        src={src}
                        alt={alt || ''}
                        style={this.styles.image}
                        onLoad={this.handleImageLoad}
                        onError={this.handleImageError}
                    />
                )}

                {/* Fallback content */}
                {(!src || imageError) && (
                    <div style={this.styles.fallback}>
                        {this.getFallbackContent()}
                    </div>
                )}

                {/* Status indicator */}
                {this.renderStatus()}

                {/* Badge */}
                {this.renderBadge()}

                {/* Loading overlay */}
                {this.renderLoadingOverlay()}
            </div>
        );
    }
}
