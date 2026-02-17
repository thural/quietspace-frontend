/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { IImageProps } from './interfaces';
import { createImageStyles } from './styles';

/**
 * Image Component State
 */
interface IImageState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
    isMounted?: boolean;
}

/**
 * Image Component
 * 
 * A versatile image component that supports different sizes,
 * border radius, and object-fit options. Built using enterprise
 * class-based pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Image extends BaseClassComponent<IImageProps, IImageState> {
    static displayName = 'Image';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IImageState> {
        return {};
    }

    /**
     * Handle image load error
     */
    private handleError = (event: React.SyntheticEvent<HTMLImageElement>) => {
        console.warn('Image failed to load:', this.props.src);
        // Could implement fallback logic here
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            src,
            alt = '',
            width,
            height,
            radius = '0',
            fit = 'cover',
            className,
            testId,
            style,
            theme,
            ...props
        } = this.props;

        const imageStyles = createImageStyles(radius, theme);

        return (
            <img
                css={imageStyles}
                src={src}
                alt={alt}
                width={width}
                height={height}
                style={{
                    objectFit: fit,
                    width,
                    height,
                    ...style
                }}
                className={className}
                data-testid={testId}
                onError={this.handleError}
                {...props}
            />
        );
    }
}
