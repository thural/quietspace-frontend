/**
 * Enterprise Image Component
 * 
 * A versatile image component that replaces the original Image component
 * with enhanced theme integration and enterprise patterns.
 */

import { PureComponent, ReactNode, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps } from '../types';

// Props interfaces
interface IImageProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    src?: string;
    alt?: string;
    width?: string | number;
    height?: string | number;
    radius?: string;
    fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
    theme?: ThemeTokens;
    ref?: RefObject<HTMLImageElement>;
    id?: string;
}

/**
 * Creates image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} radius - Border radius value
 * @returns {string} CSS string for styling
 */
const createImageStyles = (theme: ThemeTokens, radius?: string): string => css`
  max-width: 100%;
  height: auto;
  border-radius: ${radius || theme.radius.none};
  object-fit: cover;
  display: block;
`;

/**
 * Creates image fit styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} fit - Object fit value
 * @returns {string} CSS string for styling
 */
const createImageFitStyles = (theme: ThemeTokens, fit?: string): string => css`
  object-fit: ${fit || 'cover'};
`;

// Main Image component
class Image extends PureComponent<IImageProps> {
    static defaultProps: Partial<IImageProps> = {
        alt: '',
        radius: 'none',
        fit: 'cover'
    };

    override render(): ReactNode {
        const {
            src,
            alt,
            width,
            height,
            radius,
            fit,
            theme,
            className,
            testId,
            ...props
        } = this.props;

        const imageTheme = theme || {} as ThemeTokens;
        const imageStyles = [
            createImageStyles(imageTheme, radius),
            createImageFitStyles(imageTheme, fit)
        ].join(' ');

        return (
            <img
                className={`${imageStyles} ${className || ''}`}
                src={src}
                alt={alt}
                width={width}
                height={height}
                data-testid={testId}
                {...props}
            />
        );
    }
}

// Set display name for debugging
(Image as any).displayName = 'Image';

export default Image;
