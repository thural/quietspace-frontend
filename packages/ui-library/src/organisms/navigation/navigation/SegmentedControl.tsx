import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import { ISegmentedControlProps, ISegmentedControlState } from './interfaces/ISegmentedControl';
import { createSegmentedControlStyles } from './styles/SegmentedControl.styles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * SegmentedControl Component
 * 
 * Enterprise-grade segmented control component with theme integration,
 * accessibility features, and performance optimization.
 */
export class SegmentedControl extends BaseClassComponent<ISegmentedControlProps, ISegmentedControlState> {
    static defaultProps: Partial<ISegmentedControlProps> = {
        size: 'md',
        fullWidth: false,
        disabled: false
    };

    protected override getInitialState(): Partial<ISegmentedControlState> {
        const { defaultValue, data } = this.props;
        return {
            internalValue: defaultValue || data?.[0]?.value || ''
        };
    }

    /**
     * Handle value change
     */
    private handleValueChange = (newValue: string): void => {
        const { disabled, value: controlledValue, onChange } = this.props;
        const { internalValue } = this.state;
        const isControlled = controlledValue !== undefined;
        const activeValue = isControlled ? controlledValue : internalValue;

        if (disabled) return;

        if (isControlled && onChange) {
            onChange(newValue);
        } else if (!isControlled) {
            this.safeSetState({ internalValue: newValue });
        }
    };

    /**
     * Get active value
     */
    private getActiveValue = (): string => {
        const { value: controlledValue } = this.props;
        const { internalValue } = this.state;
        const isControlled = controlledValue !== undefined;
        return isControlled ? controlledValue : internalValue;
    };

    protected override renderContent(): ReactNode {
        const {
            data,
            size = 'md',
            fullWidth = false,
            disabled = false,
            color,
            className,
            testId,
            theme
        } = this.props;

        const activeValue = this.getActiveValue();

        if (!theme) {
            throw new Error('SegmentedControl component requires a theme prop');
        }

        return (
            <div
                className={createSegmentedControlStyles(theme, { fullWidth, disabled })}
                data-testid={testId}
            >
                {data.map((segment) => {
                    const isActive = segment.value === activeValue;
                    return (
                        <button
                            key={segment.value}
                            onClick={() => this.handleValueChange(segment.value)}
                            disabled={disabled}
                            className={createSegmentedButtonStyles(theme, {
                                active: isActive,
                                color,
                                size,
                                disabled
                            })}
                            aria-pressed={isActive}
                            aria-label={segment.label}
                        >
                            {segment.label}
                        </button>
                    );
                })}
            </div>
        );
    }
}

/**
 * Creates segmented button styles
 */
export const createSegmentedButtonStyles = (
    theme: ThemeTokens,
    options: {
        active: boolean;
        color?: string;
        size?: string;
        disabled?: boolean;
    }
): string => {
    const { active, color, size = 'md', disabled } = options;

    const sizeConfig = {
        xs: { padding: `${theme.spacing.xs} ${theme.spacing.sm}`, fontSize: theme.typography.fontSize.xs },
        sm: { padding: `${theme.spacing.sm} ${theme.spacing.md}`, fontSize: theme.typography.fontSize.sm },
        md: { padding: `${theme.spacing.sm} ${theme.spacing.lg}`, fontSize: theme.typography.fontSize.base },
        lg: { padding: `${theme.spacing.md} ${theme.spacing.xl}`, fontSize: theme.typography.fontSize.lg },
        xl: { padding: `${theme.spacing.md} ${theme.spacing.xxl}`, fontSize: theme.typography.fontSize.xl }
    };

    const currentSize = sizeConfig[size as keyof typeof sizeConfig] || sizeConfig.md;

    return `
        background: ${active && !disabled ?
            (color === 'primary' ? theme.colors.brand?.[500] : theme.colors.background.primary) :
            'transparent'};
        color: ${active && !disabled ?
            theme.colors.text.inverse :
            theme.colors.text.primary};
        border: none;
        padding: ${currentSize.padding};
        cursor: ${disabled ? 'not-allowed' : 'pointer'};
        font-size: ${currentSize.fontSize};
        border-radius: ${theme.radius.sm};
        transition: all 200ms ease;
        font-weight: ${theme.typography.fontWeight.medium};
        white-space: nowrap;
        opacity: ${disabled ? 0.6 : 1};

        &:hover {
            background: ${active && !disabled ?
            (color === 'primary' ? theme.colors.brand?.[500] : theme.colors.background.primary) :
            theme.colors.background.tertiary};
        }

        &:focus {
            outline: none;
            box-shadow: 0 0 0 2px ${theme.colors.brand?.[500] || '#007bff'};
        }

        &:disabled {
            cursor: not-allowed;
            opacity: 0.6;
        }
    `;
};

export default SegmentedControl;
