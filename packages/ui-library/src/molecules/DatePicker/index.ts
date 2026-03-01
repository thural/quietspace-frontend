/**
 * DatePicker Component Export - Enterprise Architecture
 * 
 * Clean barrel export for DatePicker component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './DatePicker';

// Interface exports
export type {
  IDatePickerProps,
  IDatePickerStyleConfig,
  IDatePickerState,
  IDatePickerInputProps,
  IDatePickerCalendarProps,
  DatePickerVariant,
  DatePickerFormat,
  DatePickerSelection
} from './interfaces';

// Style exports
export {
  createDatePickerStyles,
  createResponsiveStyles,
  createDatePickerAnimations
} from './styles';
