/** @jsxImportSource @emotion/react */
import { PureComponent, ReactNode, ChangeEvent } from 'react';
import { css } from '@emotion/react';
import { BaseComponentProps } from '../types';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

interface ISwitchProps extends BaseComponentProps {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    labelPosition?: 'left' | 'right';
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    theme?: ThemeTokens;
}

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
        const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;

        const switchInputStyles = css`
            position: absolute;
            opacity: 0;
            cursor: pointer;
            
            &:disabled {
                cursor: not-allowed;
            }
        `;

        const switchTrackStyles = css`
            position: relative;
            width: ${size === 'sm' ? themeTyped.spacing.xxl : size === 'lg' ? themeTyped.spacing['3xl'] : themeTyped.spacing['5xl']};
            height: ${size === 'sm' ? themeTyped.spacing.lg : size === 'lg' ? themeTyped.spacing.xl : themeTyped.spacing.xxl};
            background-color: ${disabled
                ? themeTyped.colors.border.light
                : checked
                    ? themeTyped.colors.brand[500]
                    : themeTyped.colors.border.light
            };
            border-radius: ${size === 'sm' ? themeTyped.radius.sm : size === 'lg' ? themeTyped.radius.md : themeTyped.radius.sm};
            transition: all ${themeTyped.animation.duration.normal} ${themeTyped.animation.easing.ease};
        `;

        const switchThumbStyles = css`
            position: absolute;
            top: 50%;
            transform: translateY(-50%) translateX(${checked ?
                (size === 'sm' ? themeTyped.spacing.lg : size === 'lg' ? themeTyped.spacing.xl : themeTyped.spacing.xxl) : '0'
            });
            width: ${size === 'sm' ? themeTyped.spacing.sm : size === 'lg' ? themeTyped.spacing.md : themeTyped.spacing.sm};
            height: ${size === 'sm' ? themeTyped.spacing.sm : size === 'lg' ? themeTyped.spacing.md : themeTyped.spacing.sm};
            background-color: ${themeTyped.colors.text.inverse};
            border-radius: ${themeTyped.radius.full};
            transition: transform ${themeTyped.animation.duration.normal} ${themeTyped.animation.easing.ease};
            box-shadow: ${themeTyped.shadows.sm};
        `;

        return (
            <>
                <input
                    css={switchInputStyles}
                    type="checkbox"
                    checked={checked}
                    onChange={this.handleChange}
                    disabled={disabled}
                />
                <div css={switchTrackStyles}>
                    <div css={switchThumbStyles} />
                </div>
            </>
        );
    };

    override render(): ReactNode {
        const {
            label,
            labelPosition = 'right',
            disabled = false,
            size = 'md',
            className,
            style,
            testId,
            theme
        } = this.props;

        const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;

        const switchContainerStyles = css`
            display: inline-flex;
            align-items: center;
            gap: ${size === 'sm' ? themeTyped.spacing.xs : size === 'lg' ? themeTyped.spacing.sm : themeTyped.spacing.sm};
            cursor: ${disabled ? 'not-allowed' : 'pointer'};
            opacity: ${disabled ? 0.6 : 1};
        `;

        const switchLabelStyles = css`
            font-size: ${size === 'sm' ? themeTyped.typography.fontSize.xs : size === 'lg' ? themeTyped.typography.fontSize.base : themeTyped.typography.fontSize.sm};
            color: ${themeTyped.colors.text.primary};
            user-select: none;
        `;

        if (label) {
            return (
                <div
                    css={switchContainerStyles}
                    className={className}
                    style={style}
                    data-testid={testId}
                >
                    {labelPosition === 'left' && (
                        <span css={switchLabelStyles}>{label}</span>
                    )}
                    {this.renderSwitchContent()}
                    {labelPosition === 'right' && (
                        <span css={switchLabelStyles}>{label}</span>
                    )}
                </div>
            );
        }

        return (
            <div
                css={switchContainerStyles}
                className={className}
                style={style}
                data-testid={testId}
            >
                {this.renderSwitchContent()}
            </div>
        );
    }
}

export default Switch;
