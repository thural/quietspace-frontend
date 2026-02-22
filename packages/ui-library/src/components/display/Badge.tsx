/**
 * Badge Component
 * 
 * Enterprise-grade badge component with theme integration,
 * responsive design, and comprehensive styling options.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import { IBadgeProps } from './Badge/interfaces/IBadge';
import { IBaseComponentState } from '../base/BaseClassComponent';
import { createBadgeStyles } from './Badge/styles/Badge.styles';

/**
 * Badge Component State
 */
interface IBadgeState extends IBaseComponentState {
    // No additional state needed
}

/**
 * Badge Component
 * 
 * A versatile badge component for displaying status indicators,
 * counts, and labels with consistent styling and theme integration.
 * 
 * Features:
 * - Multiple variants (filled, outline, light)
 * - Various sizes and colors
 * - Left and right sections
 * - Theme integration with Emotion CSS
 * - Enterprise BaseClassComponent pattern
 */
export class Badge extends BaseClassComponent<IBadgeProps, IBadgeState> {
    static defaultProps: Partial<IBadgeProps> = {
        variant: 'filled',
        size: 'md',
        color: 'primary'
    };

    protected override getInitialState(): Partial<IBadgeState> {
        return {
            mounted: false
        };
    }

    /**
     * Render main component
     */
    protected override renderContent(): ReactNode {
        const {
            children,
            variant = 'filled',
            color = 'primary',
            size = 'md',
            leftSection,
            rightSection,
            theme,
            className,
            testId
        } = this.props;

        if (!theme) {
            throw new Error('Badge component requires a theme prop');
        }

        const hasLeftSection = !!leftSection;
        const hasRightSection = !!rightSection;

        return (
            <span
                className={[
                    createBadgeStyles(
                        theme,
                        variant,
                        color as any,
                        size,
                        hasLeftSection,
                        hasRightSection
                    ),
                    className || ''
                ].join(' ')}
                data-testid={testId || 'badge'}
            >
                {leftSection}
                {children}
                {rightSection}
            </span>
        );
    }
}

export default Badge;
