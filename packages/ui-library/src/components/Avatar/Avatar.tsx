/** @jsxImportSource @emotion/react */
import { THEME_DEFAULTS, ThemeTokens } from '@quiet-space/core-theming';
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../base/BaseClassComponent';
import { IAvatarProps } from '.';
import { createAvatarContainerStyles, createAvatarImageStyles, createAvatarPlaceholderStyles } from '.';

/**
 * Unified Avatar Component State
 */
interface IAvatarState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * Unified Avatar Component
 * 
 * Consolidates functionality from both BaseClassComponent and PureComponent
 * implementations to provide a single, comprehensive Avatar component.
 * 
 * Features:
 * - Enterprise BaseClassComponent inheritance
 * - Comprehensive theme integration
 * - Multiple size and variant options
 * - Image and placeholder support
 * - Initials generation
 * - Hover effects and transitions
 * - Accessibility support
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Avatar extends BaseClassComponent<IAvatarProps, IAvatarState> {
    static displayName = 'Avatar';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IAvatarState> {
        return {};
    }

    /**
     * Size mapping using theme tokens
     */
    private readonly sizeMap: Record<string, string> = {
        xs: '24px',
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '64px'
    };

    /**
     * Get size in pixels from theme or direct value
     */
    private getSize = (theme: ThemeTokens, size?: string | number): string => {
        if (typeof size === 'number') return `${size}px`;
        if (typeof size === 'string') {
            return this.sizeMap[size] || this.sizeMap.md;
        }
        return theme.spacing.md;
    };

    /**
     * Get final radius based on variant and custom radius
     */
    private getFinalRadius = (theme: ThemeTokens, variant?: string, radius?: string): string => {
        if (radius) return theme.radius[radius as keyof typeof theme.radius] || theme.radius.md;

        const radiusMap: Record<string, keyof typeof theme.radius> = {
            circle: 'round',
            square: 'none',
            rounded: 'md'
        };
        return theme.radius[radiusMap[variant || 'circle']] || theme.radius.round;
    };

    /**
     * Get initials from text
     */
    private getInitials = (text?: string): string => {
        if (!text) return '';
        const words = text.trim().split(/\s+/);
        if (words.length === 1) {
            return words[0]?.charAt(0).toUpperCase() || '';
        }
        return words.slice(0, 2).map(word => word?.charAt(0).toUpperCase() || '').join('');
    };

    /**
     * Render image component with error handling
     */
    private renderImage = (src: string, alt: string, radius: string, theme: ThemeTokens): ReactNode => {
        const imageStyles = createAvatarImageStyles(radius, theme);

        return (
            <img
                css={imageStyles}
                src={src}
                alt={alt}
                onError={() => this.safeSetState({ hasError: true })}
            />
        );
    };

    /**
     * Render placeholder component with initials or custom content
     */
    private renderPlaceholder = (theme: ThemeTokens, color?: string, children?: ReactNode): ReactNode => {
        const placeholderStyles = createAvatarPlaceholderStyles(theme, color);

        return (
            <div css={placeholderStyles}>
                {children || '?'}
            </div>
        );
    };

    /**
     * Main render method using BaseClassComponent pattern
     */
    protected override renderContent(): ReactNode {
        const {
            src,
            alt,
            size,
            variant = 'circle',
            radius,
            color,
            children,
            className,
            testId,
            theme = THEME_DEFAULTS,
            ...props
        } = this.props;

        const themeTyped = theme as ThemeTokens;
        const finalSize = this.getSize(themeTyped, size);
        const finalRadius = this.getFinalRadius(themeTyped, variant, radius);
        const placeholderContent = children || this.getInitials(alt);

        const containerStyles = createAvatarContainerStyles(
            themeTyped,
            finalSize,
            variant,
            radius,
            color
        );

        return (
            <div
                css={containerStyles}
                className={className}
                data-testid={testId}
                {...props}
            >
                {src && !this.state.hasError ?
                    this.renderImage(src, alt || '', finalRadius, themeTyped) :
                    this.renderPlaceholder(themeTyped, color, placeholderContent)
                }
            </div>
        );
    }
}

export default Avatar;
