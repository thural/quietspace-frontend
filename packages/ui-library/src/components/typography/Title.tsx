/**
 * Enterprise Title Component
 * 
 * A title component that replaces the original Title component
 * with enhanced theme integration and enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ITitleProps } from './Title/interfaces/ITitle';
import { IBaseComponentState } from '../base/BaseClassComponent';
import { titleStyles } from './Title/styles/Title.styles';

/**
 * Title Component State
 */
interface ITitleState extends IBaseComponentState {
    // No additional state needed
}

/**
 * Title Component
 * 
 * A specialized heading component for titles and headings
 * with consistent styling and theme integration.
 * 
 * Features:
 * - Theme integration with Emotion CSS
 * - Responsive design
 * - Accessibility support
 * - Enterprise BaseClassComponent pattern
 * - Bold font weight by default
 */
export class Title extends BaseClassComponent<ITitleProps, ITitleState> {
    static defaultProps: Partial<ITitleProps> = {
        size: 'lg',
        weight: 'bold',
        color: 'primary'
    };

    protected override getInitialState(): Partial<ITitleState> {
        return {
            mounted: false
        };
    }

    /**
     * Render main component
     */
    protected override renderContent(): ReactNode {
        const { children, className, testId, theme, ...typographyProps } = this.props;

        if (!theme) {
            throw new Error('Title component requires a theme prop');
        }

        return (
            <h1
                className={[
                    titleStyles(theme, typographyProps),
                    className || ''
                ].join(' ')}
                data-testid={testId || 'title'}
            >
                {children}
            </h1>
        );
    }
}

export default Title;
