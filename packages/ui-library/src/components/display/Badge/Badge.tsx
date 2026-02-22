/**
 * Badge Component
 * 
 * A flexible badge component with variants, sizes, and theme integration.
 * Uses proper theme prop pattern and separated concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { PureComponent, ReactNode } from 'react';
import { IBadgeProps } from './interfaces';
import { createBadgeStyles, getBadgeColor } from './styles';

class Badge extends PureComponent<IBadgeProps> {
    static defaultProps: Partial<IBadgeProps> = {
        variant: 'filled',
        size: 'md'
    };

    override render(): ReactNode {
        const {
            children,
            variant = 'filled',
            color,
            size = 'md',
            leftSection,
            rightSection,
            className,
            testId,
            theme
        } = this.props;

        if (!theme) {
            throw new Error('Badge component requires a theme prop');
        }

        const badgeColor = getBadgeColor(theme, color);

        const badgeStyles = createBadgeStyles(theme, {
            variant,
            size,
            color,
            badgeColor
        });

        return (
            <span
                className={`${badgeStyles} ${className || ''}`}
                data-testid={testId}
            >
                {leftSection}
                {children}
                {rightSection}
            </span>
        );
    }
}

export default Badge;
