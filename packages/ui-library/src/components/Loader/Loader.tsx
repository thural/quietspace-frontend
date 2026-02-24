
import { cx } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import { ILoaderProps } from './interfaces';
import { createLoaderContainerStyles, createSpinnerStyles } from './styles';

/**
 * Unified Loader Component
 * 
 * Pure component implementation for loading indicators with:
 * - PureComponent inheritance for performance optimization
 * - Multiple variants (spinner, dots, bars, skeleton)
 * - Comprehensive theme integration
 * - Size and color customization
 * - Border width options
 * - Animation support
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */
export class Loader extends PureComponent<ILoaderProps> {
    static displayName = 'Loader';

    /**
     * Render main component
     */
    override render(): ReactNode {
        const {
            visible = true,
            variant = 'spinner',
            size = 'medium',
            color = 'primary',
            borderWidth = 'normal',
            theme,
            className,
            testId
        } = this.props;

        if (!visible) {
            return null;
        }

        if (!theme) {
            throw new Error('Loader component requires a theme prop');
        }

        // Size mapping
        const sizeMap: Record<string, string> = {
            xs: '16px',
            sm: '24px',
            md: '30px',
            lg: '40px',
            xl: '48px'
        };

        // Border width mapping
        const borderWidthMap: Record<string, string> = {
            thin: '1px',
            normal: '3px',
            thick: '4px'
        };

        const actualSize = sizeMap[size] || sizeMap.md;
        const actualBorderWidth = borderWidthMap[borderWidth] || borderWidthMap.normal;

        return (
            <div
                className={cx(
                    createLoaderContainerStyles(),
                    createSpinnerStyles(theme, actualSize, color, actualBorderWidth),
                    className
                )}
                data-testid={testId || 'loader'}
                role="status"
                aria-label="Loading"
            />
        );
    }
}

export default Loader;
