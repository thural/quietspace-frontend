/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentState } from '../../base/BaseClassComponent';
import { IImageProps } from './interfaces';
import { createImageStyles } from './styles';

/**
 * Image Component State
 */
interface IImageState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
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
     * Main render method
     */
    protected override renderContent(): React.ReactNode {
        const {
            src,
            alt = '',
            width,
            height,
            radius = '0',
            fit = 'cover',
            className,
            testId,
            ...props
        } = this.props;

        const imageStyles = createImageStyles(this.props.theme || undefined, radius);

        return (
            <img
                css={imageStyles}
                src={src}
                alt={alt}
                style={{
                    objectFit: fit,
                    width,
                    height,
                    ...this.props.style
                }}
                className={className}
                data-testid={testId}
                {...props}
            />
        );
    }
}
