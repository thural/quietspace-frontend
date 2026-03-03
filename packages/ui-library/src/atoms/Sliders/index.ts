/**
 * Sliders & Range Inputs - Atom Components
 * 
 * Enterprise-grade slider and range input components
 * with volume, price, and custom range controls.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main slider component
export { default as Slider } from './Slider';

// Specialized slider components
export { default as VolumeSlider } from './VolumeSlider';
export { default as PriceSlider } from './PriceSlider';
export { default as EnhancedRangeInput } from './EnhancedRangeInput';

// Type exports
export type {
  ISliderProps,
  ISliderState,
  SliderType,
  SliderOrientation,
  SliderSize,
  SliderVariant,
  SliderHandleType,
  SliderMarkType,
  SliderMark,
  RangeValue,
  SliderConfig,
  VolumeSliderConfig,
  PriceSliderConfig,
  CustomRangeConfig,
  IVolumeSliderProps,
  IPriceSliderProps,
  ICustomRangeSliderProps,
  ISliderComponentProps
} from './interfaces/Sliders.types';

// Style exports
export {
  createSliderStyles,
  createSliderTrackStyles,
  createSliderHandleStyles,
  createSliderMarksStyles,
  createSliderValueStyles,
  createRangeSliderStyles
} from './styles/Sliders.styles';
