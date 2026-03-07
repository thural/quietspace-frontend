/**
 * Unified Avatar Component
 * 
 * Revolutionary unified component with most commonly used features
 * for optimal bundle size and developer experience.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseAvatarProps } from './interfaces/IAvatar.base';
import type { IInteractiveAvatarProps } from './interfaces/IAvatar.interactive';

/**
 * Unified Avatar Component Props - Most Common Features Only
 * Combines Base + Interactive features for optimal bundle size
 * 
 * STRATEGY: Includes 80-90% of commonly needed functionality
 * - IBaseAvatarProps: Core display functionality
 * - IInteractiveAvatarProps: Most common interaction features
 * - EXCLUDED: Data features (specialized use cases)
 */
export interface IAvatarProps extends
    IBaseAvatarProps,
    IInteractiveAvatarProps {
    // Inherits ALL display functionality from IBaseAvatarProps
    // Inherits ALL interaction functionality from IInteractiveAvatarProps
    // No additional props - keeps bundle optimal
}

/**
 * Unified Avatar Component State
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

    /** Whether avatar is disabled */
    isDisabled?: boolean;

    /** Whether avatar is loading */
    isLoading?: boolean;

    /** Image loading error state */
    imageError?: boolean;

    /** Image loading state */
    imageLoading?: boolean;
}

/**
 * Unified Avatar Component - Most Common Features
 * 
 * STRATEGY: Composition-based for production performance
 * - Direct implementation for optimal bundle size
 * - Includes 80-90% of commonly needed features
 * - Zero inheritance overhead
 * - Maximum tree-shakability
 */
export class Avatar extends BaseClassComponent<IAvatarProps, IAvatarState> {
    static displayName = 'Avatar';

    /**
     * Initialize unified state
     */
    protected getInitialState(): Partial<IAvatarState> {
        return {
            isHovered: false,
            isActive: false,
            isFocused: false,
            isPressed: false,
            isDisabled: false,
            isLoading: false,
            imageError: false,
            imageLoading: false
        };
    }

    /**
     * Component did mount for image loading
     */
    public componentDidMount(): void {
        super.componentDidMount?.();

        // Handle initial image loading
        if (this.props.src) {
            this.setState({ imageLoading: true }); // ✅ Automatically typed!
        }
    }

    /**
     * Handle avatar click
     */
    protected handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const {
            onClick,
            clickable = true,
            clickAnimation = 'scale',
            preventDefault = false,
            stopPropagation = false,
            theme
        } = this.props;
        const { isDisabled, isLoading } = this.state;

        if (!clickable || isDisabled || isLoading) return;

        // ✅ GLOBAL ANIMATION CONTROL
        const animationsEnabled = (theme?.animation as { animationsEnabled?: boolean })?.animationsEnabled ?? true; // Default to enabled
        const shouldAnimate = animationsEnabled && clickAnimation !== 'none';

        // Handle event modifiers
        if (preventDefault) {
            event.preventDefault();
        }
        if (stopPropagation) {
            event.stopPropagation();
        }

        // Update active state
        if (shouldAnimate) {
            this.setState({ isActive: true }); // ✅ Automatically typed!
            setTimeout(() => {
                this.setState({ isActive: false });
            }, 200);
        }

        // Handle click
        if (onClick) {
            onClick(event);
        }
    };

    /**
     * Handle mouse enter
     */
    protected handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onMouseEnter, onHoverEnter, hoverable = true } = this.props;
        const { isDisabled } = this.state;

        if (!hoverable || isDisabled) return;

        this.setState({ isHovered: true }); // ✅ Automatically typed!

        if (onMouseEnter) {
            onMouseEnter(event);
        }

        if (onHoverEnter) {
            onHoverEnter();
        }
    };

    /**
     * Handle mouse leave
     */
    protected handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onMouseLeave, onHoverLeave } = this.props;
        const { isDisabled } = this.state;

        if (isDisabled) return;

        this.setState({
            isHovered: false,
            isActive: false,
            isPressed: false
        }); // ✅ Automatically typed!

        if (onMouseLeave) {
            onMouseLeave(event);
        }

        if (onHoverLeave) {
            onHoverLeave();
        }
    };

    /**
     * Handle double click
     */
    protected handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onDoubleClick, clickable = true } = this.props;

        if (!clickable) return;

        if (onDoubleClick) {
            onDoubleClick();
        }
    };

    /**
     * Handle right click
     */
    protected handleContextMenu = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onRightClick, clickable = true } = this.props;

        if (!clickable) return;

        if (onRightClick) {
            onRightClick(event.nativeEvent);
        }
    };

    /**
     * Handle focus
     */
    protected handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
        const { onFocus } = this.props;

        this.setState({ isFocused: true }); // ✅ Automatically typed!

        if (onFocus) {
            onFocus(event);
        }
    };

    /**
     * Handle blur
     */
    protected handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
        const { onBlur } = this.props;

        this.setState({ isFocused: false }); // ✅ Automatically typed!

        if (onBlur) {
            onBlur(event);
        }
    };

    /**
     * Handle key down
     */
    protected handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
        const { onKeyDown, clickable = true } = this.props;

        if (!clickable) return;

        if (onKeyDown) {
            onKeyDown(event);
        }

        // Handle Enter/Space as click
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.handleClick(event as any);
        }
    };

    /**
     * Handle key up
     */
    protected handleKeyUp = (event: React.KeyboardEvent<HTMLDivElement>): void => {
        const { onKeyUp } = this.props;

        if (onKeyUp) {
            onKeyUp(event);
        }
    };

    /**
     * Handle touch start
     */
    protected handleTouchStart = (event: React.TouchEvent<HTMLDivElement>): void => {
        const { onTouchStart, clickable = true } = this.props;

        if (clickable) {
            this.setState({ isPressed: true }); // ✅ Automatically typed!
        }

        if (onTouchStart) {
            onTouchStart(event);
        }
    };

    /**
     * Handle touch end
     */
    protected handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>): void => {
        const { onTouchEnd } = this.props;

        this.setState({ isPressed: false }); // ✅ Automatically typed!

        if (onTouchEnd) {
            onTouchEnd(event);
        }
    };

    /**
     * Handle image load success
     */
    protected handleImageLoad = (): void => {
        this.setState({
            imageLoading: false,
            imageError: false
        }); // ✅ Automatically typed!
    };

    /**
     * Handle image load error
     */
    protected handleImageError = (): void => {
        this.setState({
            imageLoading: false,
            imageError: true
        }); // ✅ Automatically typed!
    };

    /**
     * Get initials from text for fallback
     */
    private getInitials = (text: string): string => {
        if (!text) return '';

        const words = text.trim().split(' ');
        if (words.length >= 2) {
            return words[0][0] + words[words.length - 1][0];
        }

        return words[0].substring(0, 2).toUpperCase();
    };

    /**
     * Generate background color based on text
     */
    private generateBackgroundColor = (text: string): string => {
        if (!text) return '#6b7280';

        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            hash = text.charCodeAt(i) + ((hash << 5) - hash);
        }

        const colors = [
            '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
            '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
            '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
            '#ec4899', '#f43f5e'
        ];

        return colors[Math.abs(hash) % colors.length];
    };

    /**
     * Get CSS classes
     */
    protected getClasses = (): string => {
        const {
            avatarVariant = 'circle',
            avatarSize = 'md',
            showStatus = false,
            className = '',
            clickable = true,
            hoverable = true,
            selectable = false,
            selected = false,
            clickAnimation = 'scale',
            theme
        } = this.props;

        const {
            isHovered,
            isActive,
            isDisabled,
            isLoading,
            imageError,
            isPressed,
            isFocused
        } = this.state;

        // ✅ GLOBAL ANIMATION CONTROL
        const animationsEnabled = (theme?.animation as { animationsEnabled?: boolean })?.animationsEnabled ?? true; // Default to enabled
        const shouldApplyAnimationClasses = animationsEnabled && clickAnimation !== 'none';

        const classes = [
            'avatar',
            'avatar-unified',
            `avatar-${avatarVariant}`,
            `avatar-${avatarSize}`,
            showStatus && 'avatar-with-status',
            isDisabled && 'avatar-disabled',
            isHovered && 'avatar-hovered',
            isActive && 'avatar-active',
            isPressed && 'avatar-pressed',
            isFocused && 'avatar-focused',
            isLoading && 'avatar-loading',
            imageError && 'avatar-error',
            clickable && 'avatar-clickable',
            hoverable && 'avatar-hoverable',
            selectable && 'avatar-selectable',
            selected && 'avatar-selected',
            // ✅ Only apply animation classes if globally enabled
            shouldApplyAnimationClasses && (clickAnimation as any) !== 'none' && `avatar-animation-${clickAnimation}`,
            className
        ].filter(Boolean).join(' ');

        return classes;
    };

    /**
     * Get ARIA props
     */
    protected getAriaProps = (): Record<string, any> => {
        const {
            'aria-label': ariaLabel,
            role
        } = this.props;

        const { isDisabled, isLoading } = this.state;

        return {
            'aria-label': ariaLabel || this.props.alt || 'Avatar',
            'aria-disabled': isDisabled,
            'aria-busy': isLoading,
            role: role || 'img',
            tabIndex: isDisabled ? -1 : 0
        };
    };

    /**
     * Render avatar image
     */
    private renderImage = (): ReactNode => {
        const { src, alt } = this.props;
        const { imageError, imageLoading } = this.state;

        if (!src || imageError) return null;

        return (
            <img
                className="avatar-image"
                src={src}
                alt={alt || 'Avatar'}
                onLoad={this.handleImageLoad}
                onError={this.handleImageError}
                style={{ display: imageLoading ? 'none' : 'block' }}
            />
        );
    };

    /**
     * Render avatar fallback
     */
    private renderFallback = (): ReactNode => {
        const {
            fallback = 'initials',
            fallbackText,
            backgroundColor,
            textColor
        } = this.props;
        const { imageError } = this.state;

        if (!imageError && this.props.src && !this.state.imageError) return null;

        const bgColor = backgroundColor || this.generateBackgroundColor(fallbackText || '');
        const txtColor = textColor || '#ffffff';

        switch (fallback) {
            case 'initials':
                const initials = this.getInitials(fallbackText || '');
                return (
                    <div
                        className="avatar-fallback avatar-initials"
                        style={{ backgroundColor: bgColor, color: txtColor }}
                    >
                        {initials}
                    </div>
                );

            case 'icon':
                return (
                    <div
                        className="avatar-fallback avatar-icon"
                        style={{ backgroundColor: bgColor, color: txtColor }}
                    >
                        👤
                    </div>
                );

            case 'placeholder':
            default:
                return (
                    <div
                        className="avatar-fallback avatar-placeholder"
                        style={{ backgroundColor: bgColor, color: txtColor }}
                    >
                        <div className="avatar-placeholder-icon">👤</div>
                    </div>
                );
        }
    };

    /**
     * Render status indicator
     */
    private renderStatus = (): ReactNode => {
        const {
            showStatus = false,
            statusColor = '#10b981',
            statusPosition = 'bottom-right'
        } = this.props;

        if (!showStatus) return null;

        const statusClasses = [
            'avatar-status',
            `avatar-status-${statusPosition}`
        ].filter(Boolean).join(' ');

        return (
            <div
                className={statusClasses}
                style={{ backgroundColor: statusColor }}
            />
        );
    };

    /**
     * Render loading indicator
     */
    private renderLoading = (): ReactNode => {
        const { isLoading } = this.state;

        if (!isLoading) return null;

        return (
            <div className="avatar-loading">
                <div className="avatar-loading-spinner">⟳</div>
            </div>
        );
    };

    /**
     * Render unified avatar content
     */
    protected renderContent(): ReactNode {
        const { style, testId } = this.props;

        const avatarClasses = this.getClasses();
        const ariaProps = this.getAriaProps();

        return (
            <div
                className={avatarClasses}
                style={style}
                data-testid={testId || 'unified-avatar'}
                onClick={this.handleClick}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onDoubleClick={this.handleDoubleClick}
                onContextMenu={this.handleContextMenu}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
                onKeyDown={this.handleKeyDown}
                onKeyUp={this.handleKeyUp}
                onTouchStart={this.handleTouchStart}
                onTouchEnd={this.handleTouchEnd}
                {...ariaProps}
            >
                {this.renderImage()}
                {this.renderFallback()}
                {this.renderStatus()}
                {this.renderLoading()}
            </div>
        );
    }
}

export default Avatar;
