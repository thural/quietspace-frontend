/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { IProgressProps } from './interfaces';
import { progressStripes, createProgressContainerStyles, createProgressBarStyles } from './styles';

/**
 * Progress Component State
 */
interface IProgressState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * Progress Component
 * 
 * A progress bar component with animations and variants.
 * Supports striped patterns and customizable colors.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Progress extends BaseClassComponent<IProgressProps, IProgressState> {
    static displayName = 'Progress';

    static defaultProps: Partial<IProgressProps> = {
        value: 0,
        max: 100,
        size: 'md',
        striped: false,
        animated: false
    };

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IProgressState> {
        return {};
    }

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            value = 0,
            max = 100,
            size = 'md',
            color,
            striped = false,
            animated = false,
            theme,
            className,
            testId,
            ...props
        } = this.props;

        const containerStyles = createProgressContainerStyles(theme, size);
        const barStyles = createProgressBarStyles(theme, value, max, color, striped, animated);

        return (
            <div
                css={containerStyles}
                className={className}
                data-testid={testId}
                role="progressbar"
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={max}
                {...props}
            >
                <div css={barStyles} />
            </div>
        );
    }
}

export default Progress;
