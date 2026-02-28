import { ReactNode } from 'react';
import { css } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ILoaderProps } from './interfaces';
import type { ComponentSize, LoaderColor } from './interfaces';
import {
    createLoaderContainerStyles,
    createSpinnerStyles,
    createDotsLoaderStyles,
    createPulseLoaderStyles,
    createBarsLoaderStyles,
    createLoaderTextStyles
} from './styles';

/**
 * Loader Component State
 */
interface ILoaderState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
    isMounted?: boolean;
}

/**
 * Loader Component
 * 
 * A versatile loading spinner component that supports different sizes,
 * colors, and border widths. Built using enterprise class-based
 * pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Loader extends BaseClassComponent<ILoaderProps, ILoaderState> {
    static displayName = 'Loader';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<ILoaderState> {
        return {};
    }

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            size = 'md',
            color = 'primary',
            variant = 'spinner',
            className,
            testId,
            theme,
            ...props
        } = this.props;

        // Use variant prop first, then size prop, then default
        const finalSize = size as ComponentSize;
        const finalColor = color as LoaderColor;
        const finalBorderWidth = 'normal';

        return (
            <div
                className={`${createLoaderContainerStyles(theme, "md", true)} ${className || ''}`}
                data-testid={testId}
            >
                <div
                    className={createLoaderTextStyles(theme)}
                >
                    {variant === 'spinner' && (
                        <div className={createSpinnerStyles(theme, finalSize, finalColor)} />
                    )}
                    {variant === 'dots' && (
                        <div className={createDotsLoaderStyles(theme, finalSize, finalColor)} />
                    )}
                    {variant === 'pulse' && (
                        <div className={createPulseLoaderStyles(theme, finalSize, finalColor)} />
                    )}
                    {variant === 'bars' && (
                        <div className={createBarsLoaderStyles(theme, finalSize, finalColor)} />
                    )}
                </div>
            </div>
        );
    }
}
