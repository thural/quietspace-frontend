/**
 * Timeline Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Timeline component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Timeline';

// Interface exports
export type {
  ITimelineProps,
  ITimelineStyleConfig,
  ITimelineState,
  ITimelineItem,
  TimelineVariant,
  TimelineOrientation,
  TimelineAlignment,
  TimelineItemStatus
} from './interfaces';

// Style exports
export {
  createTimelineStyles,
  createResponsiveStyles,
  createTimelineAnimations
} from './styles';
