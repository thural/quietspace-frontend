/**
 * Footer Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Footer component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Footer';

// Interface exports
export type {
  IFooterProps,
  IFooterStyleConfig,
  IFooterState,
  FooterNavigationItem,
  FooterSocialLink,
  FooterSection,
  FooterVariant,
  FooterLayout
} from './interfaces';

// Style exports
export {
  createFooterStyles,
  createResponsiveStyles,
  createFooterAnimations
} from './styles';
