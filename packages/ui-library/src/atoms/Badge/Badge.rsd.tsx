/**
 * Badge RSD Implementation
 *
 * RSD version of the Badge component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Badge for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseBadgeProps } from './interfaces/IBadge.base';
import type { IInteractiveBadgeProps } from './interfaces/IBadge.interactive';
import { createRsdStyles, createRsdDynamicStyles } from './Badge.rsd.styles';

/**
 * RSD Badge Component Props - Same as unified for compatibility
 * Combines Base + Interactive features for RSD platform
 */
export interface IBadgeProps extends
    IBaseBadgeProps,
    IInteractiveBadgeProps {
    // Inherits ALL functionality from base interfaces
    // Additional RSD-specific props
    variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    shape?: 'pill' | 'square' | 'rounded';
    dot?: boolean;
    count?: number;
    positioned?: boolean;
    clickable?: boolean;
    outline?: boolean;
    ghost?: boolean;
    loading?: boolean;
    disabled?: boolean;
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
 * RSD Badge Component State
 */
export interface IBadgeState extends IBaseComponentState {
    /** Whether badge is currently hovered */
    isHovered?: boolean;

    /** Whether badge is currently active (pressed) */
    isActive?: boolean;

    /** Whether badge is currently focused */
    isFocused?: boolean;

    /** Whether badge is currently pressed */
    isPressed?: boolean;
}

/**
 * RSD Badge Component
 * 
 * Multiplatform badge component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Badge extends BaseClassComponent<IBadgeProps, IBadgeState> {
    static displayName = 'Badge';

    // RSD styles created at module level for static analysis
    private styles = createRsdStyles();
    private dynamicStyles = createRsdDynamicStyles();

    protected getInitialState(): Partial<IBadgeState> {
        return {
            isHovered: false,
            isActive: false,
            isFocused: false,
            isPressed: false,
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
     * Get badge container styles
     */
    private getBadgeStyles(): any {
        const {
            variant = 'default',
            size = 'md',
            shape = 'pill',
            dot,
            count,
            positioned,
            clickable,
            outline,
            ghost,
            loading,
            disabled,
            responsive,
            style
        } = this.props;

        const { isHovered, isActive, isFocused } = this.state;

        const styles = [
            this.styles.base,
            this.styles[variant],
            this.styles[size],
        ];

        // Apply shape styles
        if (shape) {
            styles.push(this.styles[shape]);
        }

        // Apply special styles
        if (dot) {
            styles.push(this.styles.dot);
        }

        if (count !== undefined) {
            styles.push(this.styles.count);
        }

        if (positioned) {
            styles.push(this.styles.positioned);
        }

        // Apply interaction styles
        if (clickable || this.props.onClick) {
            styles.push(this.styles.clickable);
        }

        // Apply state styles
        if (loading) {
            styles.push(this.styles.loading);
            styles.push(this.styles.loadingPulse);
        }

        if (disabled) {
            styles.push(this.styles.disabled);
        }

        // Apply variant modifiers
        if (outline) {
            styles.push(this.styles.outline);
            if (variant !== 'default') {
                styles.push(this.styles[`outline${variant.charAt(0).toUpperCase() + variant.slice(1)}`]);
            }
        }

        if (ghost) {
            styles.push(this.styles.ghost);
            if (variant !== 'default') {
                styles.push(this.styles[`ghost${variant.charAt(0).toUpperCase() + variant.slice(1)}`]);
            }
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
     * Get badge content
     */
    private getBadgeContent(): React.ReactNode {
        const { children, count, dot } = this.props;

        if (dot) {
            return null; // Dot badge doesn't show content
        }

        if (count !== undefined) {
            return count > 99 ? '99+' : count.toString();
        }

        if (children) {
            return children;
        }

        return null;
    }

    /**
     * Render badge content
     */
    protected renderContent(): React.ReactNode {
        const {
            children,
            count,
            dot,
            positioned,
            clickable,
            outline,
            ghost,
            loading,
            disabled,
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
            shape,
            ...restProps
        } = this.props;

        const content = this.getBadgeContent();

        // Don't render if no content and not a dot badge
        if (!content && !dot) return null;

        return (
            <div
                className={className}
                data-testid={testId}
                id={id}
                style={this.getBadgeStyles()}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onMouseDown={this.handleMouseDown}
                onMouseUp={this.handleMouseUp}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
                onClick={this.handleClick}
                tabIndex={clickable || onClick ? 0 : undefined}
                role="status"
                aria-label={typeof content === 'string' ? content : 'Badge'}
                {...restProps}
            >
                {content}
            </div>
        );
    }
}
