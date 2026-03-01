
/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IProgressProps } from './interfaces/IProgress';
import {
    createProgressContainerStyles,
    createProgressBarStyles,
    createProgressLabelStyles
} from './styles/Progress.styles';

/**
 * Progress Atom Component
 * 
 * Enterprise-grade progress component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Progress extends PureComponent<IProgressProps> {
    /**
     * Calculate percentage
     */
    private getPercentage = (): number => {
        const { value = 0, max = 100 } = this.props;
        return Math.min(Math.max((value / max) * 100, 0), 100);
    };

    /**
     * Get progress CSS classes
     */
    private getProgressClasses = (): string => {
        const { theme, variant = 'default', size = 'md', className } = this.props;

        return createProgressContainerStyles(theme, variant, size, className);
    };

    /**
     * Get bar CSS classes
     */
    private getBarClasses = (): string => {
        const { theme, color, striped = false, animated = false } = this.props;
        const percentage = this.getPercentage();

        return createProgressBarStyles(theme, percentage, color, striped, animated);
    };

    /**
     * Render progress label
     */
    private renderLabel = (): ReactNode => {
        const { theme, showLabel = true, value = 0, max = 100 } = this.props;

        if (!showLabel) return null;

        const percentage = this.getPercentage();
        const labelStyles = createProgressLabelStyles(theme);

        return (
            <div className={labelStyles}>
                {value} / {max} ({Math.round(percentage)}%)
            </div>
        );
    };

    render(): ReactNode {
        const {
            theme,
            value = 0,
            max = 100,
            color,
            striped = false,
            animated = false,
            showLabel = true,
            className,
            testId,
            id,
            style,
            ...rest
        } = this.props;

        const percentage = this.getPercentage();

        return (
            <div
                test-id={testId}
                className={this.getProgressClasses()}
                id={id?.toString()}
                style={style}
                {...rest}
            >
                <div
                    role="progressbar"
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={max}
                    className={css`
            position: relative;
            overflow: hidden;
            background: ${theme.colors.neutral[200]};
            border-radius: ${theme.radius.md};
            height: ${(() => {
                            switch (this.props.size || 'md') {
                                case 'sm': return theme.spacing.sm;
                                case 'lg': return theme.spacing.lg;
                                case 'xl': return theme.spacing.xl;
                                default: return theme.spacing.md;
                            }
                        })()};
          `}
                >
                    <div
                        className={this.getBarClasses()}
                        style={{
                            width: `${percentage}%`,
                            backgroundColor: color || theme.colors.brand[500],
                            transition: animated ? `width ${theme.animation.duration.normal} ${theme.animation.easing.easeOut}` : 'none'
                        }}
                    />
                </div>

                {this.renderLabel()}
            </div>
        );
    }
}

export default Progress;
