/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ILoaderProps } from './interfaces';
import {
    createLoaderContainerStyles,
    createSpinnerStyles,
    getSize,
    getSpinnerColor,
    getBorderWidthUtil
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
            size,
            color,
            variant = 'md',
            borderWidth,
            className,
            testId,
            theme,
            ...props
        } = this.props;

        // Use variant prop first, then size prop, then default
        const finalSize = getSize(theme, variant);
        const finalColor = getSpinnerColor(theme, color);
        const finalBorderWidth = getBorderWidthUtil(theme, borderWidth || 'normal');

        return (
            <div
                css={createLoaderContainerStyles()}
                className={className}
                data-testid={testId}
                {...props}
            >
                <div
                    css={createSpinnerStyles(theme, finalSize, finalColor, finalBorderWidth)}
                />
            </div>
        );
    }
}
