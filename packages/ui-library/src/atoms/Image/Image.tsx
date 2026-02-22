
import { IImageProps } from './interfaces';
import { createImageStyles } from './styles';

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
    theme,
    ...props
}) => {
    if (!theme) {
        throw new Error('Image component requires a theme prop');
    }

    const imageStyles = createImageStyles(theme, 'default', fit);

    return (
        <img
            css={imageStyles}
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={className}
            data-testid={testId}
            {...props}
        />
    );
};

Image.displayName = 'Image';
