/**
 * Unified DateRangePicker Component Index - Consolidated
 * 
 * Consolidates exports from all date range picker implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as DateRangePicker } from './DateRangePicker.unified';
export type { 
  IDateRangePickerProps, 
  IDateRangePickerState, 
  IDateRange, 
  IDateRangePreset, 
  DateRangePickerVariant 
} from './DateRangePicker.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as DateRangePickerOriginal } from '../../components/forms/DateRangePicker/DateRangePicker';
export { default as DateRangePickerContainerOriginal } from '../../components/forms/DateRangePicker/DateRangePickerContainer';

// Default export for convenience
export { default } from './DateRangePicker.unified';
