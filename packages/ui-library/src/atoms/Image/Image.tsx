
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { IImageProps } from './interfaces';
import { createImageStyles } from './styles';

/**
 * Image Component State
 */
interface IImageState {
    hasError?: boolean;
    error?: Error | null;
}

/**
 * Image Component
 * 
 * A versatile image component that supports different sizes,
 * border radius, and object-fit options. Built using enterprise
 * class-based pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Image extends PureComponent<IImageProps, IImageState> {
    static defaultProps: Partial<IImageProps> = {
        alt: '',
        radius: '0',
        fit: 'cover',
        className: '',
        testId: 'image'
    };

    constructor(props: IImageProps) {
        super(props);
        this.state = {
            hasError: false,
            error: null
        };
    }

    /**
     * Handles image load success
     * @param {React.SyntheticEvent<HTMLImageElement>} event - Load event
     */
    private handleLoad = (event: React.SyntheticEvent<HTMLImageElement>): void => {
        this.setState({ hasError: false, error: null });
        this.props.onLoad?.(event);
    };

    /**
     * Handles image load error
     * @param {React.SyntheticEvent<HTMLImageElement>} event - Error event
     */
    private handleError = (event: React.SyntheticEvent<HTMLImageElement>): void => {
        this.setState({ hasError: true, error: new Error('Failed to load image') });
        this.props.onError?.(event);
    };

    /**
     * Main render method
     * @returns {ReactNode} Rendered image element
     */
    render(): ReactNode {
        const {
            src,
            alt = '',
            width,
            height,
            radius = '0',
            fit = 'cover',
            className = '',
            testId = 'image',
            theme,
            onLoad,
            onError,
            ...rest
        } = this.props;

        // Generate styles using decoupled style function
        const imageStyles = theme ? createImageStyles(theme, 'default', fit) : '';

        // Combine class names
        const combinedClassName = [
            imageStyles,
            className
        ].filter(Boolean).join(' ');

        return (
            <img
                className={combinedClassName}
                src={src}
                alt={alt}
                width={width}
                height={height}
                data-testid={testId}
                onLoad={this.handleLoad}
                onError={this.handleError}
                {...rest}
            />
        );
    }
}

export default Image;
