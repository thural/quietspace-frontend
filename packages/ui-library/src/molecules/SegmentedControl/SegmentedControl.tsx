
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ISegmentedControlProps, ISegmentedControlItem, ISegmentedControlState } from './interfaces';
import {
  segmentedContainerStyles,
  segmentedButtonStyles,
  segmentedSizeStyles,
  segmentedFullWidthStyles,
  segmentedResponsiveStyles
} from './styles';
import { cx } from '@emotion/css';

/**
 * SegmentedControl Component
 * 
 * Enterprise-grade segmented control component with comprehensive theme integration,
 * animations, accessibility features, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class SegmentedControl extends BaseClassComponent<ISegmentedControlProps, ISegmentedControlState> {
  static displayName = 'SegmentedControl';

  static defaultProps: Partial<ISegmentedControlProps> = {
    size: 'md',
    fullWidth: false,
    disabled: false,
  };

  protected override getInitialState(): Partial<ISegmentedControlState> {
    const { defaultValue, data } = this.props;
    return {
      internalValue: defaultValue || data[0]?.value || ''
    };
  }

  /**
   * Handle value change
   */
  private handleValueChange = (newValue: string): void => {
    const { disabled, value: controlledValue, onChange } = this.props;
    const { internalValue } = this.state;
    const isControlled = controlledValue !== undefined;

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
      color,
      size = 'md',
      fullWidth = false,
      disabled = false,
      className,
      testId,
      id,
      onClick,
      style,
      theme,
      children,
      onChange,
      value,
      defaultValue,
      ...props
    } = this.props;

    const activeValue = this.getActiveValue();

    return (
      <div
        className={cx(
          'segmented-control',
          segmentedContainerStyles(theme),
          segmentedResponsiveStyles(theme),
          fullWidth && segmentedFullWidthStyles(theme),
          className
        )}
        data-testid={testId}
        id={id?.toString()}
        onClick={onClick}
        style={style}
        {...props}
      >
        {data.map((item: ISegmentedControlItem) => (
          <button
            key={item.value}
            className={cx(
              'segmented-button',
              segmentedButtonStyles(theme, item.value === activeValue, color as any),
              segmentedSizeStyles(theme, size)
            )}
            disabled={disabled || item.disabled}
            onClick={() => this.handleValueChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
    );
  }
}

export default SegmentedControl;
