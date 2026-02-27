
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
import React, { PureComponent, type ReactNode } from 'react';
import type { IAvatarProps, IAvatarState } from './interfaces/Avatar';
import { createAvatarStyles, getAvatarRadius } from './styles/index';

/**
 * Unified Avatar Component
 * 
 * Enterprise-grade avatar component that consolidates all features
 * from atoms/Avatar, components/Avatar, and components/display/Avatar
 * implementations.
 */
export class Avatar extends PureComponent<IAvatarProps, IAvatarState> {
    static defaultProps: Partial<IAvatarProps> = {
        variant: 'circle',
        size: 'md',
        showInitials: true,
        maxInitials: 2,
        clickable: false,
        disabled: false,
        className: '',
        testId: 'avatar'
    };

    constructor(props: IAvatarProps) {
        super(props);
        this.state = {
            hasError: false,
            isLoading: false,
            error: null
        };
    }

    /**
     * Gets a fallback theme if none is provided
     * @returns {ThemeTokens} Theme tokens object
     */
    private getTheme = (): ThemeTokens => {
        if (this.props.theme) {
            return this.props.theme;
        }

        // Fallback theme for development/testing
        return {
            colors: {
                brand: {
                    50: '#eff6ff',
                    300: '#93c5fd',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8'
                },
                text: {
                    primary: '#1e293b',
                    inverse: '#ffffff'
                },
                background: {
                    secondary: '#f8fafc',
                    tertiary: '#f1f5f9'
                },
                border: {
                    light: '#e2e8f0',
                    medium: '#cbd5e1',
                    dark: '#94a3b8'
                },
                semantic: {
                    success: '#10b981',
                    warning: '#f59e0b',
                    error: '#ef4444',
                    info: '#06b6d4'
                },
                neutral: {
                    800: '#343a40',
                    900: '#212529'
                }
            },
            spacing: {
                xs: '0.25rem',
                sm: '0.5rem',
                md: '1rem',
                lg: '1.5rem',
                xl: '2rem',
                xxl: '3rem'
            },
            typography: {
                fontSize: {
                    xs: '0.75rem',
                    sm: '0.875rem',
                    base: '1rem',
                    lg: '1.125rem',
                    xl: '1.25rem'
                },
                fontWeight: {
                    medium: '500'
                },
                fontFamily: {
                    sans: ['system-ui', 'sans-serif']
                }
            },
            radius: {
                sm: '0.25rem',
                md: '0.375rem',
                lg: '0.5rem',
                round: '50%'
            },
            shadows: {
                sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                md: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            },
            animation: {
                duration: {
                    fast: '150ms'
                },
                easing: {
                    ease: 'cubic-bezier(0.4, 0, 0.2, 1)'
                }
            },
            breakpoints: {
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px'
            }
        } as ThemeTokens;
    };

    /**
     * Gets initials from text with configurable maximum
     * @param {string} text - Text to extract initials from
     * @returns {string} Initials string
     */
    private getInitials = (text?: string): string => {
        if (!text) return '';

        const { maxInitials = 2, initials } = this.props;

        // Use custom initials if provided
        if (initials) return initials.slice(0, maxInitials);

        const words = text.trim().split(/\s+/);
        if (words.length === 1) {
            return words[0]?.charAt(0).toUpperCase() || '';
        }

        return words
            .slice(0, maxInitials)
            .map(word => word?.charAt(0).toUpperCase() || '')
            .join('');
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
     * @param {ThemeTokens} theme - Theme tokens
     * @param {string} color - Custom color
     * @param {ReactNode} children - Custom content
     * @returns {React.ReactNode} Placeholder element
     */
    private renderPlaceholder = (theme: ThemeTokens, color?: string, children?: ReactNode): React.ReactNode => {
        const { showInitials } = this.props;
        const placeholderContent = children || (showInitials ? this.getInitials(this.props.alt) : '?');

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
            ...rest
        } = this.props;

        const { hasError: stateHasError, isLoading } = this.state;
        const hasError = propHasError || stateHasError;

        // Get theme (with fallback)
        const avatarTheme = this.getTheme();

        // Generate styles
        const avatarStyles = createAvatarStyles(
            avatarTheme,
            size,
            variant,
            radius,
            color,
            styleConfig
        );

        // Determine what to render
        const shouldShowImage = src && !hasError;
        const shouldShowPlaceholder = !src || hasError;
        const shouldShowLoading = isLoading;
        const shouldShowError = hasError && !children;

        // Generate accessibility attributes
        const accessibilityProps = {
            'aria-label': ariaLabel || (alt ? `Avatar for ${alt}` : 'User avatar'),
            'aria-disabled': disabled,
            role: clickable ? 'button' : 'img',
            tabIndex: clickable && !disabled ? 0 : undefined
        };

        // Combine class names
        const combinedClassName = [
            avatarStyles,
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
                    this.renderImage(src, alt || '', getAvatarRadius(avatarTheme, variant, radius), avatarTheme)
                ) : (
                    this.renderPlaceholder(avatarTheme, color, children)
                )}
            </div>
        );
    }
}

export default Avatar;
