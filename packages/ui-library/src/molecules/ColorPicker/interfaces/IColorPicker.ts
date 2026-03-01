/**
 * ColorPicker Component Interface
 * 
 * Enterprise-grade interface for color picker component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * ColorPicker variant types
 */
export type ColorPickerVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * ColorPicker format types
 */
export type ColorPickerFormat = 'hex' | 'rgb' | 'rgba' | 'hsl' | 'hsla' | 'custom';

/**
 * ColorPicker component props interface
 */
export interface IColorPickerProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** ColorPicker variant for visual styling */
  variant?: ColorPickerVariant;
  /** ColorPicker size for responsive design */
  size?: ComponentSize;
  /** ColorPicker format */
  format?: ColorPickerFormat;
  /** ColorPicker is bordered */
  bordered?: boolean;
  /** ColorPicker is disabled */
  disabled?: boolean;
  /** ColorPicker is readonly */
  readonly?: boolean;
  /** ColorPicker is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show clear button */
  showClear?: boolean;
  /** Show preset colors */
  showPresets?: boolean;
  /** Show color preview */
  showPreview?: boolean;
  /** Show color input */
  showInput?: boolean;
  /** Show color slider */
  showSlider?: boolean;
  /** Show color wheel */
  showWheel?: boolean;
  /** Show alpha channel */
  showAlpha?: boolean;
  /** Show color icon */
  showIcon?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Current color */
  value?: string | null;
  /** Default color */
  defaultValue?: string | null;
  /** Preset colors */
  presetColors?: string[];
  /** Custom format function */
  formatFunction?: (color: string | null) => string;
  /** Custom parse function */
  parseFunction?: (value: string) => string | null;
  /** ColorPicker onChange handler */
  onChange?: (color: string | null) => void;
  /** ColorPicker onClear handler */
  onClear?: () => void;
  /** ColorPicker onOpen handler */
  onOpen?: () => void;
  /** ColorPicker onClose handler */
  onClose?: () => void;
  /** ColorPicker onFocus handler */
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** ColorPicker onBlur handler */
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input render */
  inputRender?: (props: IColorPickerInputProps) => ReactNode;
  /** Palette render */
  paletteRender?: (props: IColorPickerPaletteProps) => ReactNode;
  /** Slider render */
  sliderRender?: (props: IColorPickerSliderProps) => ReactNode;
  /** Wheel render */
  wheelRender?: (props: IColorPickerWheelProps) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom color picker ID */
  id?: string;
  /** ColorPicker aria label for accessibility */
  ariaLabel?: string;
  /** ColorPicker aria described by */
  ariaDescribedBy?: string;
  /** ColorPicker aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * ColorPicker input props interface
 */
export interface IColorPickerInputProps {
  /** Input value */
  value: string;
  /** Input placeholder */
  placeholder?: string;
  /** Input is disabled */
  disabled?: boolean;
  /** Input is readonly */
  readonly?: boolean;
  /** Input onChange handler */
  onChange: (value: string) => void;
  /** Input onFocus handler */
  onFocus: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input onBlur handler */
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input clear handler */
  onClear: () => void;
  /** Show clear button */
  showClear?: boolean;
  /** Show icon */
  showIcon?: boolean;
  /** Input className */
  className?: string;
}

/**
 * ColorPicker palette props interface
 */
export interface IColorPickerPaletteProps {
  /** Current color */
  value: string | null;
  /** Preset colors */
  presetColors?: string[];
  /** Palette onChange handler */
  onChange: (color: string | null) => void;
  /** Palette onClose handler */
  onClose: () => void;
  /** Palette className */
  className?: string;
}

/**
 * ColorPicker slider props interface
 */
export interface IColorPickerSliderProps {
  /** Current color */
  value: string | null;
  /** Show alpha channel */
  showAlpha?: boolean;
  /** Slider onChange handler */
  onChange: (color: string | null) => void;
  /** Slider onClose handler */
  onClose: () => void;
  /** Slider className */
  className?: string;
}

/**
 * ColorPicker wheel props interface
 */
export interface IColorPickerWheelProps {
  /** Current color */
  value: string | null;
  /** Show alpha channel */
  showAlpha?: boolean;
  /** Wheel onChange handler */
  onChange: (color: string | null) => void;
  /** Wheel onClose handler */
  onClose: () => void;
  /** Wheel className */
  className?: string;
}

/**
 * ColorPicker style configuration interface
 */
export interface IColorPickerStyleConfig {
  /** ColorPicker variant */
  variant?: ColorPickerVariant;
  /** ColorPicker size */
  size?: ComponentSize;
  /** ColorPicker format */
  format?: ColorPickerFormat;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show clear modifier */
  showClear?: boolean;
  /** Show presets modifier */
  showPresets?: boolean;
  /** Show preview modifier */
  showPreview?: boolean;
  /** Show input modifier */
  showInput?: boolean;
  /** Show slider modifier */
  showSlider?: boolean;
  /** Show wheel modifier */
  showWheel?: boolean;
  /** Show alpha modifier */
  showAlpha?: boolean;
  /** Show icon modifier */
  showIcon?: boolean;
  /** Is open modifier */
  isOpen?: boolean;
}

/**
 * ColorPicker component state interface
 */
export interface IColorPickerState {
  /** Whether color picker is mounted */
  isMounted: boolean;
  /** Current value */
  value: string | null;
  /** Input text value */
  inputValue: string;
  /** Is dropdown open */
  isOpen: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is loading */
  loading: boolean;
  /** Active tab */
  activeTab: 'palette' | 'slider' | 'wheel';
}

export default IColorPickerProps;
