
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ISegmentedControlProps, ISegmentedControlItem } from './interfaces';
import {
  segmentedContainerStyles,
  segmentedButtonStyles,
  segmentedSizeStyles,
  segmentedFullWidthStyles,
  segmentedResponsiveStyles
} from './styles';

/**
 * SegmentedControl Component - Pure Presentational Implementation
 * 
 * Pure presentational component that renders segmented control content.
 * This component only handles UI rendering based on props passed from container.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 * 
 * @param {ISegmentedControlProps} props - Component props
 * @param {ISegmentedControlItem[]} props.data - Array of segment options
 * @param {string} props.value - Current selected value (controlled mode)
 * @param {string} props.activeValue - Currently active value (from container)
 * @param {ThemeTokens} props.theme - Theme tokens for styling
 * @returns {JSX.Element} - Segmented control component
 */
class SegmentedControl extends PureComponent<ISegmentedControlProps & { theme: ThemeTokens; activeValue: string }> {
  static displayName = 'SegmentedControl';

  /**
   * Creates a new SegmentedControl instance.
   * 
   * @param {ISegmentedControlProps & { theme: ThemeTokens; activeValue: string }} props - Component props
   */
  constructor(props: ISegmentedControlProps & { theme: ThemeTokens; activeValue: string }) {
    super(props);
  }

  /**
   * Main render method - pure presentational rendering
   * 
   * @returns {ReactNode} Rendered component
   */
  override render(): ReactNode {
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
      activeValue,
      onChange
    } = this.props;

    if (!theme) {
      throw new Error('SegmentedControl component requires a theme prop');
    }

    const containerStyles = segmentedContainerStyles(theme);
    const responsiveStyles = segmentedResponsiveStyles(theme);
    const fullWidthStyles = fullWidth ? segmentedFullWidthStyles(theme) : '';

    return (
      <div
        className={`${containerStyles} ${responsiveStyles} ${fullWidthStyles} ${className || ''}`}
        data-testid={testId}
        id={id?.toString()}
        onClick={onClick}
        style={style}
        role="tablist"
        aria-label="Segmented control"
      >
        {data.map((item: ISegmentedControlItem, index: number) => {
          const buttonStyles = segmentedButtonStyles(theme, item.value === activeValue, color);
          const sizeStyles = segmentedSizeStyles(theme, size);

          return (
            <button
              key={item.value}
              className={`${buttonStyles} ${sizeStyles}`}
              disabled={disabled || item.disabled}
              onClick={() => onChange?.(item.value)}
              role="tab"
              aria-selected={item.value === activeValue}
              aria-controls={`segment-${item.value}`}
              tabIndex={item.value === activeValue ? 0 : -1}
              type="button"
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }
}

export default SegmentedControl;
