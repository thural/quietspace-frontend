
import React, { PureComponent } from 'react';
import { cx } from '@emotion/css';
import { ILoaderProps } from './interfaces';
import {
    createLoaderContainerStyles,
    createSpinnerStyles,
    getSize,
    getSpinnerColor,
    getBorderWidthUtil
} from './styles';

/**
 * Loader Component
 * 
 * A versatile loading spinner component that supports different sizes,
 * colors, and border widths. Built using enterprise PureComponent
 * pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Loader extends PureComponent<ILoaderProps> {
    static displayName = 'Loader';

    /**
     * Main render method
     */
    render(): React.ReactNode {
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

        if (!theme) {
            throw new Error('Loader requires a theme prop');
        }

        // Use variant prop first, then size prop, then default
        const finalSize = getSize(theme, variant);
        const finalColor = getSpinnerColor(theme, color);
        const finalBorderWidth = getBorderWidthUtil(theme, borderWidth || 'normal');

        return (
            <div
                className={cx(createLoaderContainerStyles(theme), className)}
                data-testid={testId}
                {...props}
            >
                <div
                    className={createSpinnerStyles(theme, {
                        size: finalSize,
                        color: finalColor,
                        borderWidth: finalBorderWidth
                    })}
                />
            </div>
        );
    }
}
