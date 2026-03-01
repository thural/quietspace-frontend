/**
 * Calendar Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Calendar component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Calendar';

// Interface exports
export type {
  ICalendarProps,
  ICalendarStyleConfig,
  ICalendarState,
  ICalendarDate,
  ICalendarEvent,
  CalendarVariant,
  CalendarMode,
  CalendarSelection
} from './interfaces';

// Style exports
export {
  createCalendarStyles,
  createResponsiveStyles,
  createCalendarAnimations
} from './styles';
