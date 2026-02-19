/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { IImageProps } from './interfaces';
import { createImageStyles } from './styles';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Image Component
 * 
 * A versatile image component that supports different sizes,
 * border radius, and object-fit options. Built using enterprise
 * functional pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export const Image: React.FC<IImageProps> = ({
    src,
    alt = '',
    width,
    height,
    radius = '0',
    fit = 'cover',
    className,
    testId,
    style,
    theme = THEME_DEFAULTS,
    ...props
}) => {
    const imageStyles = createImageStyles(theme, radius);

    return (
        <img
            css={imageStyles}
            src={src}
            alt={alt}
            width={width}
            height={height}
            style={{
                objectFit: fit,
                ...style
            }}
            className={className}
            data-testid={testId}
            {...props}
        />
    );
};

Image.displayName = 'Image';
