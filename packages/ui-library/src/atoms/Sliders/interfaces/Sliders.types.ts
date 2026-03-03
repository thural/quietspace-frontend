/**
 * Sliders & Range Inputs Interfaces
 * 
 * TypeScript interfaces for slider and range input components
 * with volume, price, and custom range controls.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Slider types
 */
export type SliderType = 'single' | 'range' | 'multi';

/**
 * Slider orientation
 */
export type SliderOrientation = 'horizontal' | 'vertical';

/**
 * Slider size variants
 */
export type SliderSize = 'sm' | 'md' | 'lg';

/**
 * Slider variant
 */
export type SliderVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

/**
 * Slider handle types
 */
export type SliderHandleType = 'default' | 'thumb' | 'dot' | 'line';

/**
 * Slider mark types
 */
export type SliderMarkType = 'tick' | 'dot' | 'line';

/**
 * Range value interface
 */
export interface RangeValue {
  /** Minimum value */
  min: number;
  /** Maximum value */
  max: number;
  /** Current values */
  values: number[];
}

/**
 * Slider mark interface
 */
export interface SliderMark {
  /** Mark value */
  value: number;
  /** Mark label */
  label?: string;
  /** Mark type */
  type?: SliderMarkType;
}

/**
 * Slider configuration
 */
export interface SliderConfig {
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Number of decimal places */
  precision?: number;
  /** Show value label */
  showValue?: boolean;
  /** Show value tooltip */
  showTooltip?: boolean;
  /** Show track */
  showTrack?: boolean;
  /** Show marks */
  showMarks?: boolean;
  /** Custom marks */
  marks?: SliderMark[];
  /** Disabled state */
  disabled?: boolean;
  /** Read-only state */
  readonly?: boolean;
  /** Animation duration */
  animationDuration?: number;
  /** Debounce time in ms */
  debounceTime?: number;
}

/**
 * Volume slider configuration
 */
export interface VolumeSliderConfig extends SliderConfig {
  /** Show volume icon */
  showIcon?: boolean;
  /** Mute on zero value */
  muteOnZero?: boolean;
  /** Volume levels */
  volumeLevels?: number[];
  /** Show percentage */
  showPercentage?: boolean;
}

/**
 * Price slider configuration
 */
export interface PriceSliderConfig extends SliderConfig {
  /** Currency symbol */
  currency?: string;
  /** Price format */
  priceFormat?: 'compact' | 'full' | 'symbol';
  /** Show price range */
  showRange?: boolean;
  /** Custom formatter */
  formatter?: (value: number) => string;
}

/**
 * Custom range slider configuration
 */
export interface CustomRangeConfig extends SliderConfig {
  /** Custom labels */
  labels?: {
    min?: string;
    max?: string;
    current?: string;
  };
  /** Custom colors */
  colors?: {
    track?: string;
    handle?: string;
    active?: string;
  };
  /** Custom icons */
  icons?: {
    min?: ReactNode;
    max?: ReactNode;
    handle?: ReactNode;
  };
}

/**
 * Slider props interface
 */
export interface ISliderProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Slider type */
  type?: SliderType;
  
  /** Slider orientation */
  orientation?: SliderOrientation;
  
  /** Slider variant */
  variant?: SliderVariant;
  
  /** Slider size */
  size?: SliderSize;
  
  /** Handle type */
  handleType?: SliderHandleType;
  
  /** Current value(s) */
  value?: number | number[] | RangeValue;
  
  /** Default value(s) */
  defaultValue?: number | number[] | RangeValue;
  
  /** Slider configuration */
  config?: SliderConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Value change handler */
  onChange?: (value: number | number[] | RangeValue) => void;
  
  /** Value change start handler */
  onChangeStart?: (value: number | number[] | RangeValue) => void;
  
  /** Value change end handler */
  onChangeEnd?: (value: number | number[] | RangeValue) => void;
  
  /** Custom value formatter */
  formatter?: (value: number | number[] | RangeValue) => string;
}

/**
 * Volume slider props interface
 */
export interface IVolumeSliderProps extends Omit<ISliderProps, 'config'> {
  /** Volume slider configuration */
  config?: VolumeSliderConfig;
  
  /** Volume change handler */
  onVolumeChange?: (volume: number, muted: boolean) => void;
  
  /** Mute toggle handler */
  onMuteToggle?: (muted: boolean) => void;
}

/**
 * Price slider props interface
 */
export interface IPriceSliderProps extends Omit<ISliderProps, 'config'> {
  /** Price slider configuration */
  config?: PriceSliderConfig;
  
  /** Price change handler */
  onPriceChange?: (price: number | RangeValue) => void;
  
  /** Currency change handler */
  onCurrencyChange?: (currency: string) => void;
}

/**
 * Custom range slider props interface
 */
export interface ICustomRangeSliderProps extends Omit<ISliderProps, 'config'> {
  /** Custom range configuration */
  config?: CustomRangeConfig;
  
  /** Range change handler */
  onRangeChange?: (range: RangeValue) => void;
}

/**
 * Slider state interface
 */
export interface ISliderState {
  /** Current value(s) */
  value: number | number[] | RangeValue;
  /** Is dragging */
  isDragging: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is hovered */
  isHovered: boolean;
  /** Drag start value */
  dragStartValue: number | number[] | RangeValue;
  /** Current percentage */
  percentage: number | number[];
  /** Handle position */
  handlePosition: { x: number; y: number };
  /** Track bounds */
  trackBounds: { left: number; top: number; width: number; height: number };
  /** Is muted (volume slider) */
  isMuted: boolean;
}

/**
 * Slider component props
 */
export interface ISliderComponentProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Slider orientation */
  orientation: SliderOrientation;
  
  /** Slider size */
  size: SliderSize;
  
  /** Slider variant */
  variant: SliderVariant;
  
  /** Handle type */
  handleType: SliderHandleType;
  
  /** Current value */
  value: number;
  
  /** Minimum value */
  min: number;
  
  /** Maximum value */
  max: number;
  
  /** Step increment */
  step: number;
  
  /** Number of decimal places */
  precision: number;
  
  /** Show value label */
  showValue: boolean;
  
  /** Show tooltip */
  showTooltip: boolean;
  
  /** Show track */
  showTrack: boolean;
  
  /** Show marks */
  showMarks: boolean;
  
  /** Slider marks */
  marks?: SliderMark[];
  
  /** Disabled state */
  disabled: boolean;
  
  /** Read-only state */
  readonly: boolean;
  
  /** Is dragging */
  isDragging: boolean;
  
  /** Is focused */
  isFocused: boolean;
  
  /** Is hovered */
  isHovered: boolean;
  
  /** Handle position */
  handlePosition: { x: number; y: number };
  
  /** Track bounds */
  trackBounds: { left: number; top: number; width: number; height: number };
  
  /** Current percentage */
  percentage: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Value change handler */
  onChange: (value: number) => void;
  
  /** Focus handler */
  onFocus: () => void;
  
  /** Blur handler */
  onBlur: () => void;
  
  /** Key down handler */
  onKeyDown: (event: KeyboardEvent) => void;
  
  /** Key up handler */
  onKeyUp: (event: KeyboardEvent) => void;
  
  /** Mouse down handler */
  onMouseDown: (event: React.MouseEvent) => void;
  
  /** Mouse move handler */
  onMouseMove: (event: React.MouseEvent) => void;
  
  /** Mouse up handler */
  onMouseUp: (event: React.MouseEvent) => void;
  
  /** Touch start handler */
  onTouchStart: (event: React.TouchEvent) => void;
  
  /** Touch move handler */
  onTouchMove: (event: React.TouchEvent) => void;
  
  /** Touch end handler */
  onTouchEnd: (event: React.TouchEvent) => void;
}
