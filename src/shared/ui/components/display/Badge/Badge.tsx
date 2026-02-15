/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { BaseClassComponent } from '../../../../../shared/components/base/BaseClassComponent';
import { IBadgeProps } from './interfaces';
import {
    createBadgeStyles
} from './styles';

/**
 * Badge Component State
 */
interface IBadgeState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
    isMounted?: boolean;
}

/**
 * Badge Component
 * 
 * A versatile badge component that supports different variants, sizes,
 * and optional left/right sections. Built using enterprise class-based
 * pattern with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Badge extends BaseClassComponent<IBadgeProps, IBadgeState> {
    static displayName = 'Badge';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IBadgeState> {
        return {};
    }

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            children,
            variant = 'filled',
            color,
            size = 'md',
            leftSection,
            rightSection,
            className,
            testId,
            theme,
            style
        } = this.props;

        const badgeStyles = createBadgeStyles(theme, variant, color || 'brand.500', size);

        return (
            <span
                css={badgeStyles}
                className={className}
                style={style}
                data-testid={testId}
            >
                {leftSection}
                {children}
                {rightSection}
            </span>
        );
    }
}
