/**
 * TestimonialSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for TestimonialSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as TestimonialSection } from './TestimonialSection';

// Interface exports
export type {
  ITestimonialSectionProps,
  ITestimonialSectionStyleConfig,
  ITestimonialSectionState,
  TestimonialItem,
  TestimonialCategory,
  TestimonialSectionAction,
  TestimonialSectionVariant,
  TestimonialSectionLayout
} from './interfaces';

// Style exports
export {
  createTestimonialSectionStyles,
  createResponsiveStyles,
  createTestimonialSectionAnimations
} from './styles';
