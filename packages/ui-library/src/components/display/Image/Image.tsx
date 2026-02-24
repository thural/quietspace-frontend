
import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { IImageProps } from './interfaces';
import { createImageStyles } from './styles';

/**
 * Image Component
 * 
 * A versatile image component that supports different sizes,
 * border radius, and object-fit options. Built using enterprise
 * pure component pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */
export class Image extends PureComponent<IImageProps> {
    static displayName = 'Image';

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            src,
            alt = '',
            width,
            height,
            radius = '0',
            fit = 'cover',
            className,
            testId,
            theme,
            onError,
            onLoad,
            ...props
        } = this.props;

        if (!theme) {
            throw new Error('Image component requires a theme prop');
        }

        const imageStyles = createImageStyles(theme, {
            radius,
            objectFit: fit,
            width: width?.toString(),
            height: height?.toString(),
            hover: false
        });

        return (
            <img
                className={cx(imageStyles, className)}
                src={src}
                alt={alt}
                onError={onError}
                onLoad={onLoad}
                style={{
                    objectFit: fit,
                    width,
                    height,
                    ...this.props.style
                }}
                data-testid={testId}
                {...props}
            />
        );
    }
}
