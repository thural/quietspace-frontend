/**
 * TimePicker Component Export - Enterprise Architecture
 * 
 * Clean barrel export for TimePicker component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './TimePicker';

// Interface exports
export type {
  ITimePickerProps,
  ITimePickerStyleConfig,
  ITimePickerState,
  ITimePickerInputProps,
  ITimePickerClockProps,
  TimePickerVariant,
  TimePickerFormat,
  TimePickerPeriod
} from './interfaces';

// Style exports
export {
  createTimePickerStyles,
  createResponsiveStyles,
  createTimePickerAnimations
} from './styles';
