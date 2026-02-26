import { PureComponent, ReactNode, RefObject } from 'react';
import { css } from '@emotion/css';
import { BaseComponentProps } from '../types';
import type { ThemeTokens } from '@quiet-space/core-theming';

interface IAvatarProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    src?: string;
    alt?: string;
    size?: string | number;
    radius?: string;
    color?: string;
    variant?: 'circle' | 'square' | 'rounded';
    children?: ReactNode;
    ref?: RefObject<HTMLDivElement>;
    id?: string;
    /** Theme object (required) */
    theme: ThemeTokens;
    /** Error callback for image loading failures */
    onError?: (error: Error) => void;
}

class Avatar extends PureComponent<IAvatarProps> {
    static defaultProps: Partial<IAvatarProps> = {
        alt: '',
        size: 'md',
        variant: 'circle',
    };

    private getSize = (theme: ThemeTokens, size: string | number | undefined): string => {
        if (typeof size === 'number') return `${size}px`;
        if (typeof size === 'string') {
            const sizeMap: Record<string, string> = {
                xs: '24px',
                sm: '32px',
                md: '40px',
                lg: '48px',
                xl: '64px'
            };
            return sizeMap[size] || sizeMap.md;
        }
        return theme.spacing.md;
    };

    private getFinalRadius = (theme: ThemeTokens, variant?: string, radius?: string): string => {
        if (radius) return theme.radius[radius as keyof typeof theme.radius] || theme.radius.md;
        const radiusMap: Record<string, keyof typeof theme.radius> = {
            circle: 'round',
            square: 'none',
            rounded: 'md'
        };
        return theme.radius[radiusMap[variant || 'circle']] || theme.radius.round;
    };

    private getInitials = (text?: string): string => {
        if (!text) return '';
        const words = text.trim().split(/\s+/);
        if (words.length === 1) {
            return words[0]?.charAt(0).toUpperCase() || '';
        }
        return words.slice(0, 2).map(word => word?.charAt(0).toUpperCase() || '').join('');
    };

    private renderImage = (src: string, alt: string, radius: string, theme: ThemeTokens, onError?: (error: Error) => void): ReactNode => {
        const imageStyles = css`
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: ${radius};
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        `;

        const handleImageError = () => {
            if (onError) {
                onError(new Error(`Failed to load image: ${src}`));
            }
        };

        return (
            <img
                className={imageStyles}
                src={src}
                alt={alt}
                onError={handleImageError}
            />
        );
    };

    private renderPlaceholder = (theme: ThemeTokens, color?: string, children?: ReactNode): ReactNode => {
        const placeholderColor = color || theme.colors.brand[500];
        const placeholderStyles = css`
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: ${placeholderColor};
            color: ${theme.colors.text.inverse};
            font-weight: ${theme.typography.fontWeight.medium};
            text-transform: uppercase;
            font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
        `;

        return (
            <div className={placeholderStyles}>
                {children || '?'}
            </div>
        );
    };

    override render(): ReactNode {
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
            onError,
            ...props
        } = this.props;

        // Theme validation
        if (!theme) {
            throw new Error('Avatar component requires a theme prop');
        }

        const themeTyped = theme as ThemeTokens;
        const finalSize = this.getSize(themeTyped, size);
        const finalRadius = this.getFinalRadius(themeTyped, variant, radius);
        const placeholderContent = children || this.getInitials(alt);

        const avatarContainerStyles = css`
            display: flex;
            align-items: center;
            justify-content: center;
            width: ${finalSize};
            height: ${finalSize};
            border-radius: ${finalRadius};
            background-color: ${color ? (themeTyped.colors as any)[color] || themeTyped.colors.brand[500] : themeTyped.colors.brand[500]};
            color: ${themeTyped.colors.text.inverse};
            font-weight: ${themeTyped.typography.fontWeight.medium};
            font-size: calc(${finalSize} * 0.4);
            font-family: ${(themeTyped.typography.fontFamily.sans as string[]).join(', ')};
            overflow: hidden;
            position: relative;
            transition: transform ${themeTyped.animation.duration.fast} ${themeTyped.animation.easing.ease};
            
            &:hover {
                transform: scale(1.05);
                box-shadow: ${themeTyped.shadows.md};
            }
        `;

        return (
            <div
                className={`${avatarContainerStyles} ${className || ''}`}
                data-testid={testId}
                {...props}
            >
                {src ?
                    this.renderImage(src, alt || '', finalRadius, themeTyped, onError) :
                    this.renderPlaceholder(themeTyped, color, placeholderContent)
                }
            </div>
        );
    }
}

(Avatar as any).displayName = 'Avatar';

export { Avatar };
export type { IAvatarProps };
export default Avatar;
