/**
 * Switch Component
 * 
 * A toggle switch component with theme integration and separated concerns.
 * Uses proper theme prop pattern and comprehensive styling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { PureComponent, ReactNode, ChangeEvent } from 'react';
import { ISwitchProps } from './interfaces';
import {
    createSwitchInputStyles,
    createSwitchTrackStyles,
    createSwitchThumbStyles,
    createSwitchContainerStyles,
    createSwitchLabelStyles
} from './styles';

class Switch extends PureComponent<ISwitchProps> {
    /**
     * Handle switch change event
     */
    private handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { onChange } = this.props;
        if (onChange) {
            onChange(e.target.checked);
        }
    };

    /**
     * Render switch content
     */
    private renderSwitchContent = (): ReactNode => {
        const { checked = false, disabled = false, size = 'md', theme } = this.props;

        if (!theme) {
            throw new Error('Switch component requires a theme prop');
        }

        const inputStyles = createSwitchInputStyles();
        const trackStyles = createSwitchTrackStyles(theme, { checked, size });
        const thumbStyles = createSwitchThumbStyles(theme, { checked, size });

        return (
            <div css={trackStyles}>
                <input
                    css={inputStyles}
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={this.handleChange}
                />
                <div css={thumbStyles} />
            </div>
        );
    };

    /**
     * Render switch with label
     */
    private renderSwitchWithLabel = (): ReactNode => {
        const { label, labelPosition = 'right', theme, size, disabled } = this.props;

        if (!theme) {
            throw new Error('Switch component requires a theme prop');
        }

        const containerStyles = createSwitchContainerStyles(theme, { size, disabled });
        const labelStyles = createSwitchLabelStyles(theme, { size });

        const switchContent = this.renderSwitchContent();
        const labelElement = label ? <span css={labelStyles}>{label}</span> : null;

        return (
            <div css={containerStyles}>
                {labelPosition === 'left' && labelElement}
                {switchContent}
                {labelPosition === 'right' && labelElement}
            </div>
        );
    };

    override render(): ReactNode {
        const { label } = this.props;

        if (label) {
            return this.renderSwitchWithLabel();
        }

        return this.renderSwitchContent();
    }
}

export default Switch;
