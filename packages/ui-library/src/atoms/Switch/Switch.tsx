
import { ReactNode, ChangeEvent } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ISwitchProps } from './interfaces';
import { createSwitchContainerStyles } from './styles';

/**
 * Switch Component State
 */
interface ISwitchState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * Switch Component
 * 
 * A toggle switch component with smooth animations.
 * Provides accessible toggle functionality with theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Switch extends BaseClassComponent<ISwitchProps, ISwitchState> {
    static displayName = 'Switch';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<ISwitchState> {
        return {};
    }

    /**
     * Handle switch change event
     */
    private handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { onChange, disabled } = this.props;

        if (!disabled && onChange) {
            onChange(e.target.checked);
        }
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            checked = false,
            onChange,
            label,
            labelPosition = 'right',
            disabled = false,
            size = 'md',
            theme,
            className,
            testId,
            ...props
        } = this.props;

        const containerStyles = createSwitchContainerStyles(theme, size);

        return (
            <div className={cx(createSwitchContainerStyles(theme, size), className)} data-testid={testId} {...props}>
                {label && labelPosition === 'left' && (
                    <label className="switch-label">{label}</label>
                )}

                <label className="switch-input">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={this.handleChange}
                        disabled={disabled}
                    />
                    <span className="switch-slider" />
                </label>

                {label && labelPosition === 'right' && (
                    <label className="switch-label">{label}</label>
                )}
            </div>
        );
    }
}

export default Switch;
