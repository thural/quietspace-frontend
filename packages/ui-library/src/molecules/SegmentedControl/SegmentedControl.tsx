
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { ISegmentedControlProps, ISegmentedControlItem, ISegmentedControlState } from './interfaces/ISegmentedControl';
import {
  createSegmentedContainerStyles,
  createSegmentedButtonStyles,
  createSegmentedResponsiveStyles
} from './styles/SegmentedControl.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * SegmentedControl Molecule Component
 * 
 * Enterprise-grade segmented control component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class SegmentedControl extends PureComponent<ISegmentedControlProps, ISegmentedControlState> {
  constructor(props: ISegmentedControlProps) {
    super(props);
    this.state = {
      internalValue: props.defaultValue || props.data[0]?.value || '',
      mounted: false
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
      this.setState({ internalValue: newValue });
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

  /**
   * Get segmented control CSS classes
   */
  private getSegmentedControlClasses = (): string => {
    const { theme, size = 'md', fullWidth = false, className } = this.props;

    const baseStyles = createSegmentedContainerStyles(theme);
    const responsiveStyles = createSegmentedResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${fullWidth && css`
        width: 100%;
      `}
      ${className || ''}
    `;
  };

  /**
   * Get button CSS classes
   */
  private getButtonClasses = (item: ISegmentedControlItem): string => {
    const { theme, size = 'md', color } = this.props;
    const activeValue = this.getActiveValue();

    return createSegmentedButtonStyles(theme, item.value === activeValue, color as ComponentSize, size as ComponentSize);
  };

  render(): ReactNode {
    const {
      theme,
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
      children,
      onChange,
      value,
      defaultValue,
      ...rest
    } = this.props;

    const activeValue = this.getActiveValue();

    return (
      <div
        test-id={testId}
        className={this.getSegmentedControlClasses()}
        role="radiogroup"
        id={id?.toString()}
        onClick={onClick}
        style={style}
        {...rest}
      >
        {data.map((item: ISegmentedControlItem) => (
          <Button
            key={item.value}
            variant="ghost"
            size="sm"
            theme={theme}
            className={this.getButtonClasses(item)}
            disabled={disabled || item.disabled}
            onClick={() => this.handleValueChange(item.value)}
            role="radio"
            aria-checked={item.value === activeValue}
            aria-label={item.label}
          >
            <Text variant="body2">{item.label}</Text>
          </Button>
        ))}
        {children}
      </div>
    );
  }
}

export default SegmentedControl;
