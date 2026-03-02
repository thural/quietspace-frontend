
/**
 * Unified Avatar Component
 * 
 * Consolidates features from all avatar implementations to provide
 * enterprise-grade functionality with class-based architecture.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import * as React from 'react';
import type { ReactNode } from 'react';
import type { IAvatarProps, IAvatarState, User, AvatarStatus } from './interfaces/Avatar';
import {
    createAvatarContainerWithStatusStyles,
    createAvatarImageStyles,
    createAvatarPlaceholderStyles,
    createAvatarLoadingStyles,
    createAvatarErrorStyles,
    createAvatarResponsiveStyles,
    getAvatarSize,
    getAvatarRadius
} from './styles/index';

/**
 * Unified Avatar Component
 * 
 * Enterprise-grade avatar component that consolidates all features
 * from atoms/Avatar, components/Avatar, and components/display/Avatar
 * implementations.
 */
export class Avatar extends React.PureComponent<IAvatarProps, IAvatarState> {
    constructor(props: IAvatarProps) {
        super(props);
        this.state = {
            hasError: false,
            isLoading: false,
            error: null
        };
    }

    /**
     * Validates theme prop presence
     * @throws {Error} If theme is not provided
     */
    private validateTheme = (): void => {
        if (!this.props.theme) {
            throw new Error('Avatar component requires a theme prop');
        }
    };

    /**
     * Gets the theme for styling
     * @returns {ThemeTokens} Theme tokens object
     */
    private getTheme = (): ThemeTokens => {
        this.validateTheme();
        return this.props.theme!;
    };

    /**
     * Gets initials from user entity or alt text with configurable maximum
     * @param {User} user - User entity
     * @param {string} alt - Alternative text
     * @returns {string} Initials string
     */
    private getInitials = (user?: User, alt?: string): string => {
        const { maxInitials = 2, initials } = this.props;

        // Use custom initials if provided
        if (initials) return initials.slice(0, maxInitials);

        // Try user entity first
        if (user) {
            const { firstName, lastName, username } = user;

            if (firstName && lastName) {
                return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase().slice(0, maxInitials);
            }

            if (firstName) {
                return firstName.charAt(0).toUpperCase().slice(0, maxInitials);
            }

            if (lastName) {
                return lastName.charAt(0).toUpperCase().slice(0, maxInitials);
            }

            if (username) {
                return username.charAt(0).toUpperCase().slice(0, maxInitials);
            }
        }

        // Fallback to alt text
        if (!alt) return '';

        const words = alt.trim().split(/\s+/);
        if (words.length === 1) {
            return words[0]?.charAt(0).toUpperCase().slice(0, maxInitials) || '';
        }

        return words
            .slice(0, maxInitials)
            .map(word => word?.charAt(0).toUpperCase() || '')
            .join('');
    };

    /**
     * Determines avatar status from user entity or props
     * @returns {AvatarStatus} Avatar status
     */
    private getAvatarStatus = (): AvatarStatus => {
        const { status, user } = this.props;

        // Use explicit status if provided
        if (status) return status;

        // Determine from user entity
        if (user) {
            if (user.isOnline) return 'online';
            if (user.isAway) return 'away';
            return 'offline';
        }

        return 'offline';
    };

    /**
     * Gets effective source URL from user entity or props
     * @returns {string | undefined} Source URL
     */
    private getEffectiveSrc = (): string | undefined => {
        const { src, user } = this.props;

        // Use explicit src if provided
        if (src) return src;

        // Use user avatar
        return user?.avatar;
    };

    /**
     * Gets effective alt text from user entity or props
     * @returns {string} Alt text
     */
    private getEffectiveAlt = (): string => {
        const { alt, user } = this.props;

        // Use explicit alt if provided
        if (alt) return alt;

        // Generate from user entity
        if (user) {
            const { firstName, lastName, username } = user;
            if (firstName && lastName) {
                return `${firstName} ${lastName}`;
            }
            if (firstName) return firstName;
            if (lastName) return lastName;
            if (username) return username;
        }

        return '';
    };

    /**
     * Gets effective background color from user entity or props
     * @returns {string | undefined} Background color
     */
    private getEffectiveColor = (): string | undefined => {
        const { color, user } = this.props;

        // Use explicit color if provided
        if (color) return color;

        // Use user avatar background color
        return user?.avatarBackgroundColor;
    };

    /**
     * Handles image load success
     * @param {React.SyntheticEvent<HTMLImageElement>} event - Load event
     */
    private handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>): void => {
        this.setState({ hasError: false, isLoading: false });
        this.props.onLoad?.(event);
    };

    /**
     * Handles image load error
     * @param {React.SyntheticEvent<HTMLImageElement>} event - Error event
     */
    private handleImageError = (event: React.SyntheticEvent<HTMLImageElement>): void => {
        this.setState({ hasError: true, isLoading: false, error: new Error('Failed to load image') });
        this.props.onError?.(event);
    };

    /**
     * Handles click events
     * @param {React.MouseEvent<HTMLDivElement>} event - Click event
     */
    private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { disabled, clickable, onClick } = this.props;

        if (disabled || !clickable) {
            event.preventDefault();
            return;
        }

        onClick?.(event);
    };

    /**
     * Handles focus events
     * @param {React.FocusEvent<HTMLDivElement>} event - Focus event
     */
    private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
        this.props.onFocus?.(event);
    };

    /**
     * Handles blur events
     * @param {React.FocusEvent<HTMLDivElement>} event - Blur event
     */
    private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
        this.props.onBlur?.(event);
    };

    /**
     * Handles keyboard events
     * @param {React.KeyboardEvent<HTMLDivElement>} event - Keyboard event
     */
    private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
        const { clickable, onClick } = this.props;

        if (clickable && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            onClick?.(event as any);
        }

        this.props.onKeyDown?.(event);
    };

    /**
     * Renders image component with error handling
     * @param {string} src - Image source
     * @param {string} alt - Alt text
     * @param {string} radius - Border radius
     * @param {ThemeTokens} theme - Theme tokens
     * @returns {React.ReactNode} Image element
     */
    private renderImage = (src: string, alt: string, radius: string, theme: ThemeTokens): React.ReactNode => {
        return (
            <img
                className="avatar-image"
                src={src}
                alt={alt}
                onLoad={this.handleImageLoad}
                onError={this.handleImageError}
            />
        );
    };

    /**
     * Renders placeholder component with initials or custom content
     * @param {ThemeTokens} theme - Theme tokens object
     * @param {string} color - Custom color
     * @param {ReactNode} children - Custom content
     * @returns {React.ReactNode} Placeholder element
     */
    private renderPlaceholder = (theme: ThemeTokens, color?: string, children?: ReactNode): React.ReactNode => {
        const { showInitials, user } = this.props;
        const effectiveAlt = this.getEffectiveAlt();
        const placeholderContent = children || (showInitials ? this.getInitials(user, effectiveAlt) : '?');

        return (
            <div className="avatar-placeholder">
                {placeholderContent}
            </div>
        );
    };

    /**
     * Renders loading state
     * @returns {React.ReactNode} Loading indicator
     */
    private renderLoading = (): React.ReactNode => {
        return (
            <div className="avatar-loading" aria-label="Loading avatar">
                <span className="sr-only">Loading...</span>
            </div>
        );
    };

    /**
     * Renders error state
     * @returns {React.ReactNode} Error indicator
     */
    private renderError = (): React.ReactNode => {
        return (
            <div className="avatar-error" aria-label="Avatar failed to load">
                <span className="sr-only">Error</span>
            </div>
        );
    };

    /**
     * Main render method
     * @returns {React.ReactNode} Rendered avatar element
     */
    render(): React.ReactNode {
        const {
            src,
            alt,
            size = 'md',
            variant = 'circle',
            radius,
            color,
            children,
            className = '',
            testId = 'avatar',
            clickable = false,
            disabled = false,
            hasError: propHasError = false,
            styleConfig,
            showInitials = true,
            ariaLabel,
            onClick,
            onFocus,
            onBlur,
            onKeyDown,
            theme,
            user,
            status,
            showStatus = true,
            responsive = false,
            mounted = true,
            imageLoading = false,
            imageError = false,
            ...rest
        } = this.props;

        const { hasError: stateHasError, isLoading } = this.state;
        const hasError = propHasError || stateHasError || imageError;

        // Handle mounted state (from UserAvatar)
        if (!mounted) {
            return (
                <div className={`user-avatar-loading ${className}`} data-testid={testId}>
                    <div className="loading-placeholder">...</div>
                </div>
            );
        }

        // Handle error state
        if (!user && !src && hasError) {
            return (
                <div className={`user-avatar-error ${className}`} data-testid={testId}>
                    <div className="error-placeholder">!</div>
                </div>
            );
        }

        // Get theme (with fallback)
        const avatarTheme = this.getTheme();

        // Get effective values from user entity or props
        const effectiveSrc = this.getEffectiveSrc();
        const effectiveAlt = this.getEffectiveAlt();
        const effectiveColor = this.getEffectiveColor();
        const avatarStatus = this.getAvatarStatus();

        // Generate styles
        const avatarStyles = createAvatarContainerWithStatusStyles(
            avatarTheme,
            size,
            variant,
            radius,
            effectiveColor,
            styleConfig,
            avatarStatus,
            showStatus
        );

        const responsiveStyles = responsive ? createAvatarResponsiveStyles(avatarTheme, size) : '';

        // Determine what to render
        const shouldShowImage = effectiveSrc && !hasError;
        const shouldShowPlaceholder = !effectiveSrc || hasError;
        const shouldShowLoading = isLoading || imageLoading;
        const shouldShowError = hasError && !children;

        // Generate accessibility attributes
        const accessibilityProps = {
            'aria-label': ariaLabel || (effectiveAlt ? `Avatar for ${effectiveAlt}` : 'User avatar'),
            'aria-disabled': disabled,
            role: clickable ? 'button' : 'img',
            tabIndex: clickable && !disabled ? 0 : undefined
        };

        // Combine class names
        const combinedClassName = [
            avatarStyles,
            responsiveStyles,
            className,
            shouldShowLoading && 'avatar-loading',
            shouldShowError && 'avatar-error'
        ].filter(Boolean).join(' ');

        return (
            <div
                className={combinedClassName}
                data-testid={testId}
                onClick={this.handleClick}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
                onKeyDown={this.handleKeyDown}
                {...accessibilityProps}
                {...rest}
            >
                {shouldShowLoading ? (
                    this.renderLoading()
                ) : shouldShowError ? (
                    this.renderError()
                ) : shouldShowImage ? (
                    this.renderImage(effectiveSrc, effectiveAlt, getAvatarRadius(avatarTheme, variant, radius), avatarTheme)
                ) : (
                    this.renderPlaceholder(avatarTheme, effectiveColor, children)
                )}

                {/* Status indicator */}
                {showStatus && avatarStatus !== 'offline' && (
                    <div className="avatar-status-indicator" />
                )}

                {/* Children */}
                {children && (
                    <div className="avatar-children">
                        {children}
                    </div>
                )}
            </div>
        );
    }
}

export default Avatar;
