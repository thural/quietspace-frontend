/**
 * PricingSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for PricingSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { PricingSection as default } from './PricingSection';

// Interface exports
export type {
  IPricingSectionProps,
  IPricingSectionStyleConfig,
  IPricingSectionState,
  PricingPlan,
  PricingCategory,
  PricingSectionAction,
  PricingSectionVariant,
  PricingSectionLayout
} from './interfaces';

// Style exports
export {
  createPricingSectionStyles,
  createResponsiveStyles,
  createPricingSectionAnimations
} from './styles';
