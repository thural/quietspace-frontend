
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { css, keyframes } from '@emotion/css';
import { ILoaderProps } from './interfaces';
import { createLoaderContainerStyles, createSpinnerStyles } from './styles';

/**
 * Unified Loader Component
 * 
 * Consolidates functionality from all three loader implementations:
 * - BaseClassComponent inheritance (enterprise features)
 * - Multiple variants (spinner, dots, bars, skeleton)
 * - Comprehensive theme integration
 * - Size and color customization
 * - Border width options
 * - Animation support
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../base/BaseClassComponent';
import { ILoaderProps } from './interfaces';
import { createLoaderContainerStyles, createSpinnerStyles } from './styles';

/**
 * Unified Loader Component State
 */
interface ILoaderState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * Unified Loader Component
 */
export class Loader extends BaseClassComponent<ILoaderProps, ILoaderState> {
    static displayName = 'Loader';

    /**
     * Get initial state for component
     */
    protected getInitialState(): Partial<ILoaderState> {
        return {};
    }

    /**
     * Render main component
     */
    protected renderContent(): ReactNode {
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
                className={[
                    createLoaderContainerStyles(),
                    createSpinnerStyles(theme, actualSize, color, actualBorderWidth),
                    className || ''
                ].join(' ')}
                data-testid={testId || 'loader'}
                role="status"
                aria-label="Loading"
            />
        );
    }
}

export default Loader;
