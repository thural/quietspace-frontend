/**
 * ColorPicker Component Export - Enterprise Architecture
 * 
 * Clean barrel export for ColorPicker component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './ColorPicker';

// Interface exports
export type {
  IColorPickerProps,
  IColorPickerStyleConfig,
  IColorPickerState,
  IColorPickerInputProps,
  IColorPickerPaletteProps,
  IColorPickerSliderProps,
  IColorPickerWheelProps,
  ColorPickerVariant,
  ColorPickerFormat
} from './interfaces';

// Style exports
export {
  createColorPickerStyles,
  createResponsiveStyles,
  createColorPickerAnimations
} from './styles';
