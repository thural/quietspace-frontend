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
interface IImageProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'theme'> {
    src?: string;
    alt?: string;
    width?: string | number;
    height?: string | number;
    radius?: string;
    fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
    /** Theme object (required) */
    theme: ThemeTokens;
    ref?: RefObject<HTMLImageElement>;
    id?: string;
    /** Error callback for image loading failures */
    onError?: (error: Error) => void;
    /** Load callback for successful image loading */
    onLoad?: () => void;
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
            onError,
            onLoad,
            ...props
        } = this.props;

        // Theme validation
        if (!theme) {
            throw new Error('Image component requires a theme prop');
        }

        const imageStyles = [
            createImageStyles(theme, radius),
            createImageFitStyles(theme, fit)
        ].join(' ');

        const handleError = (event: React.SyntheticEvent<HTMLImageElement>) => {
            if (onError) {
                onError(new Error(`Failed to load image: ${src}`));
            }
        };

        const handleLoad = () => {
            if (onLoad) {
                onLoad();
            }
        };

        return (
            <img
                className={`${imageStyles} ${className || ''}`}
                src={src}
                alt={alt}
                width={width}
                height={height}
                onError={handleError}
                onLoad={handleLoad}
                data-testid={testId}
                {...props}
            />
        );
    }
}

// Set display name for debugging
(Image as any).displayName = 'Image';

export default Image;
