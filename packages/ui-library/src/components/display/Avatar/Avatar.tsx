import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IAvatarProps } from './interfaces';
import {
    createAvatarContainerStyles,
    createAvatarImageStyles,
    createAvatarPlaceholderStyles,
    getAvatarRadius
} from './styles';

/**
 * Avatar Component
 * 
 * A versatile avatar component that supports images, placeholders with initials,
 * and custom fallback content. Built using enterprise PureComponent pattern
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Avatar extends PureComponent<IAvatarProps> {
    static displayName = 'Avatar';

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
     * Render image component
     */
    private renderImage = (src: string, alt: string, radius: string, theme: ThemeTokens): ReactNode => {
        const imageStyles = createAvatarImageStyles(radius, theme);

        return (
            <img
                className={imageStyles}
                src={src}
                alt={alt}
            />
        );
    };

    /**
     * Render placeholder component
     */
    private renderPlaceholder = (theme: ThemeTokens, color?: string, children?: ReactNode): ReactNode => {
        const placeholderStyles = createAvatarPlaceholderStyles(theme, color);

        return (
            <div className={placeholderStyles}>
                {children || '?'}
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            src,
            alt,
            size,
            variant,
            radius,
            color,
            children,
            className,
            testId,
            theme,
            ...props
        } = this.props;

        if (!theme) {
            throw new Error('Avatar requires a theme prop');
        }

        const finalRadius = getAvatarRadius(theme, variant, radius);
        const placeholderContent = children || this.getInitials(alt);

        const containerStyles = createAvatarContainerStyles(theme, size as any, variant, radius, color);

        return (
            <div
                className={cx(containerStyles, className)}
                data-testid={testId}
                {...props}
            >
                {src ?
                    this.renderImage(src, alt || '', finalRadius, theme) :
                    this.renderPlaceholder(theme, color, placeholderContent)
                }
            </div>
        );
    }
}
