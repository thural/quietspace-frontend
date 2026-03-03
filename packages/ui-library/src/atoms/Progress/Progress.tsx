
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
 * Enhanced Progress Props Interface
 * Extends the original interface with additional features
 */
interface IEnhancedProgressProps extends IProgressProps {
  /** Label format options */
  labelFormat?: 'percentage' | 'fraction' | 'value' | 'custom';
  
  /** Custom label formatter */
  labelFormatter?: (value: number, max: number, percentage: number) => string;
  
  /** Position relative to container */
  position?: 'static' | 'absolute' | 'fixed';
  
  /** Custom border radius */
  borderRadius?: string;
  
  /** Accessibility label */
  ariaLabel?: string;
}

/**
 * Enhanced Progress Atom Component
 * 
 * Enterprise-grade progress component with atomic composition
 * following class-based architecture patterns.
 * Enhanced with additional features for better flexibility.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class Progress extends PureComponent<IEnhancedProgressProps> {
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
     * Render enhanced progress label
     */
    private renderLabel = (): ReactNode => {
        const { 
            theme, 
            showLabel = true, 
            value = 0, 
            max = 100,
            labelFormat = 'percentage',
            labelFormatter,
            ariaLabel
        } = this.props;

        if (!showLabel) return null;

        const percentage = this.getPercentage();
        let labelText: string;

        switch (labelFormat) {
            case 'percentage':
                labelText = `${Math.round(percentage)}%`;
                break;
            case 'fraction':
                labelText = `${value} / ${max}`;
                break;
            case 'value':
                labelText = value.toString();
                break;
            case 'custom':
                labelText = labelFormatter ? labelFormatter(value, max, percentage) : '';
                break;
            default:
                labelText = `${Math.round(percentage)}%`;
        }

        const labelStyles = createProgressLabelStyles(theme);

        return (
            <div 
                className={labelStyles}
                role="status"
                aria-label={ariaLabel || `Progress: ${labelText}`}
            >
                {labelText}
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
            position = 'static',
            borderRadius,
            ariaLabel,
            ...rest
        } = this.props;

        const percentage = this.getPercentage();
        const finalBorderRadius = borderRadius || theme.radius.md;

        const positionStyles = {
            static: css`position: relative;`,
            absolute: css`position: absolute; bottom: 0; left: 0; right: 0;`,
            fixed: css`position: fixed; bottom: 0; left: 0; right: 0;`
        };

        return (
            <div
                test-id={testId}
                className={`${this.getProgressClasses()} ${positionStyles[position]} ${className || ''}`}
                id={id?.toString()}
                style={style}
                {...rest}
            >
                <div
                    role="progressbar"
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={max}
                    aria-label={ariaLabel || `Progress: ${Math.round(percentage)}%`}
                    className={css`
            position: relative;
            overflow: hidden;
            background: ${theme.colors.neutral[200]};
            border-radius: ${finalBorderRadius};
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
                            transition: animated ? `width ${theme.animation.duration.normal} ${theme.animation.easing.easeOut}` : 'none',
                            borderRadius: finalBorderRadius
                        }}
                    />
                </div>

                {this.renderLabel()}
            </div>
        );
    }
}

export default Progress;
