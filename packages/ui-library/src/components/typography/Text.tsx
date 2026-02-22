/**
 * Enterprise Text Component
 * 
 * A versatile text component that replaces the original Text component
 * with enhanced theme integration and enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ITextProps } from './Text/interfaces/IText';
import { IBaseComponentState } from '../base/BaseClassComponent';
import { textStyles } from './Text/styles/Text.styles';

/**
 * Text Component State
 */
interface ITextState extends IBaseComponentState {
    // No additional state needed
}

/**
 * Text Component
 * 
 * A comprehensive text component that provides consistent typography
 * across the application with full theme integration.
 * 
 * Features:
 * - Theme integration with Emotion CSS
 * - Responsive design
 * - Accessibility support
 * - Enterprise BaseClassComponent pattern
 */
export class Text extends BaseClassComponent<ITextProps, ITextState> {
    static defaultProps: Partial<ITextProps> = {
        size: 'md',
        weight: 'normal',
        color: 'primary'
    };

    protected override getInitialState(): Partial<ITextState> {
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
            throw new Error('Text component requires a theme prop');
        }

        return (
            <span
                className={[
                    textStyles(theme, typographyProps),
                    className || ''
                ].join(' ')}
                data-testid={testId || 'text'}
            >
                {children}
            </span>
        );
    }
}

export default Text;
