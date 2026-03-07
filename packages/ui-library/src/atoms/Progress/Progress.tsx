
/**
 * Unified Progress Component
 * 
 * Revolutionary atomic component with complete progress functionality.
 * Combines BaseProgress and InteractiveProgress for unified interface.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent } from '../../shared/base/BaseClassComponent';
import type { IProgressProps } from './interfaces/IProgress';
import { BaseProgress } from './Progress.base';
import { InteractiveProgress } from './Progress.interactive';

/**
 * Unified Progress Component State
 * Combines display and interaction state management
 */
interface IProgressState {
    /** Current progress percentage */
    percent?: number;

    /** Whether progress is active/running */
    active?: boolean;

    /** Whether progress is paused */
    paused?: boolean;

    /** Whether progress is completed */
    completed?: boolean;

    /** Whether progress has error */
    hasError?: boolean;

    /** Error object if progress has error */
    error?: Error | null;
}

/**
 * Unified Progress Component - Complete Progress Functionality
 * 
 * REVOLUTIONARY: Combines BaseProgress and InteractiveProgress functionality
 * - Inherits all display functionality from BaseProgress
 * - Inherits all interaction functionality from InteractiveProgress
 * - Provides unified interface for complete progress functionality
 * 
 * PERFECT: Single component with complete functionality while maintaining atomic separation
 */
export class Progress extends BaseClassComponent<IProgressProps, IProgressState> {
    static displayName = 'Progress';

    /**
     * Initial state for unified progress component
     */
    public state: IProgressState = {
        percent: 0,
        active: false,
        paused: false,
        completed: false,
        hasError: false,
        error: null
    };

    /**
     * Handle progress change
     */
    private handleProgressChange = (newPercent: number): void => {
        const { onProgressChange } = this.props;

        this.safeSetState({ percent: newPercent });

        if (onProgressChange) {
            onProgressChange(newPercent);
        }
    };

    /**
     * Handle progress completion
     */
    private handleProgressComplete = (): void => {
        const { onComplete } = this.props;

        this.safeSetState({
            completed: true,
            active: false
        });

        if (onComplete) {
            onComplete();
        }
    };

    /**
     * Handle progress error
     */
    private handleProgressError = (error: Error): void => {
        const { onError } = this.props;

        this.safeSetState({
            hasError: true,
            error,
            active: false
        });

        if (onError) {
            onError(error);
        }
    };

    /**
     * Calculate progress percentage
     */
    private getPercentage = (): number => {
        const { value = 0, max = 100 } = this.props;
        return Math.max(0, Math.min(100, (value / max) * 100));
    };

    /**
     * Get progress CSS classes
     */
    private getProgressClasses = (): string => {
        const { theme, variant = 'default', size = 'md', className } = this.props;

        const baseClasses = [
            'progress',
            `progress-${variant}`,
            `progress-${size}`,
            className
        ].filter(Boolean);

        return baseClasses.join(' ');
    };

    /**
     * Get bar CSS classes
     */
    private getBarClasses = (): string => {
        const { striped = false, animated = false, indeterminate = false } = this.props;

        return [
            'progress-bar',
            striped && 'progress-striped',
            animated && 'progress-animated',
            indeterminate && 'progress-indeterminate'
        ].filter(Boolean).join(' ');
    };

    /**
     * Create progress container styles
     */
    private createProgressContainerStyles = (theme: any, variant: string, size: string, className?: string) => {
        return {
            position: 'relative' as const,
            overflow: 'hidden' as const,
            background: theme.colors.neutral[200],
            borderRadius: theme.radius.md,
            height: (() => {
                switch (size) {
                    case 'xs': return theme.spacing.xs;
                    case 'sm': return theme.spacing.sm;
                    case 'lg': return theme.spacing.lg;
                    case 'xl': return theme.spacing.xl;
                    default: return theme.spacing.md;
                }
            })(),
        };
    };

    /**
     * Create progress bar styles
     */
    private createProgressBarStyles = (theme: any, percentage: number, color?: string, striped?: boolean, animated?: boolean) => {
        const baseStyle: React.CSSProperties = {
            height: '100%',
            width: `${percentage}%`,
            background: color || theme.colors.brand[500],
            transition: animated ? `width ${theme.animation.duration.normal} ${theme.animation.easing.easeOut}` : 'none',
        };

        if (striped) {
            baseStyle.backgroundImage = `
                linear-gradient(
                    45deg,
                    rgba(255, 255, 255, 0.15) 25%,
                    transparent 25%,
                    transparent 50%,
                    rgba(255, 255, 255, 0.15) 50%,
                    rgba(255, 255, 255, 0.15) 75%,
                    transparent 75%,
                    transparent
                )`;
            baseStyle.backgroundSize = '1rem 1rem';
        }

        return baseStyle;
    };

    /**
     * Create progress label styles
     */
    private createProgressLabelStyles = (theme: any) => {
        return {
            display: 'flex' as const,
            alignItems: 'center' as const,
            justifyContent: 'center' as const,
            fontSize: theme.fontSizes.sm,
            fontWeight: theme.fontWeights.medium,
            color: theme.colors.neutral[700],
            marginTop: theme.spacing.xs,
        };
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

        const labelStyles = this.createProgressLabelStyles(theme);

        return (
            <div
                style={labelStyles}
                role="status"
                aria-label={ariaLabel || `Progress: ${labelText}`}
            >
                {labelText}
            </div>
        );
    };

    /**
     * Render progress content with enhanced features
     * Falls back to atomic components for basic functionality
     */
    protected renderContent(): ReactNode {
        const {
            onProgressChange,
            onComplete,
            onError,
            onStart,
            onPause,
            onResume,
            onReset,
            ...displayProps
        } = this.props;

        // Check if interaction is needed
        const hasInteractionHandlers = !!(
            onProgressChange ||
            onComplete ||
            onError ||
            onStart ||
            onPause ||
            onResume ||
            onReset
        );

        // For advanced features, use direct rendering
        const hasAdvancedFeatures = !!(
            this.props.position ||
            this.props.borderRadius ||
            this.props.labelFormat ||
            this.props.labelFormatter
        );

        if (hasAdvancedFeatures) {
            return this.renderDirectProgress();
        }

        if (hasInteractionHandlers) {
            // Use InteractiveProgress for interaction capabilities
            return (
                <InteractiveProgress
                    {...displayProps}
                    onProgressChange={this.handleProgressChange}
                    onComplete={this.handleProgressComplete}
                    onError={this.handleProgressError}
                    onStart={onStart}
                    onPause={onPause}
                    onResume={onResume}
                    onReset={onReset}
                />
            );
        }

        // Use BaseProgress for display-only functionality
        return <BaseProgress {...displayProps} />;
    }

    /**
     * Direct render implementation with enhanced features
     */
    private renderDirectProgress = (): ReactNode => {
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
            // Filter out conflicting props that don't match HTMLDivElement attributes
            popover,
            onError,
            onComplete,
            onProgressChange,
            onStart,
            onPause,
            onResume,
            onReset,
            onDragStart,
            onDragEnd,
            onDragChange,
            labelFormat,
            labelFormatter,
            onScroll,
            onResize,
            onRightClick,
            onLongPress,
            onDoubleClick,
            ...rest
        } = this.props;

        const percentage = this.getPercentage();
        const finalBorderRadius = borderRadius || theme.radius.md;

        const positionStyles: Record<string, React.CSSProperties> = {
            static: { position: 'relative' },
            absolute: { position: 'absolute', bottom: 0, left: 0, right: 0 },
            fixed: { position: 'fixed', bottom: 0, left: 0, right: 0 }
        };

        const containerStyles = this.createProgressContainerStyles(theme, this.props.variant || 'default', this.props.size || 'md');
        const barStyles = this.createProgressBarStyles(theme, percentage, color, striped, animated);

        return (
            <div
                data-testid={testId}
                className={`${this.getProgressClasses()} ${className || ''}`}
                id={id?.toString()}
                style={{ ...style, ...positionStyles[position] }}
                {...rest}
            >
                <div
                    role="progressbar"
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={max}
                    aria-label={ariaLabel || `Progress: ${Math.round(percentage)}%`}
                    style={{ ...containerStyles, borderRadius: finalBorderRadius }}
                >
                    <div
                        className={this.getBarClasses()}
                        style={barStyles}
                    />
                </div>

                {this.renderLabel()}
            </div>
        );
    };
}

export default Progress;
