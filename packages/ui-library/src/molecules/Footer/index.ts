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

// Footer variants
export { default as MinimalFooter } from './MinimalFooter';
export { default as MegaFooter } from './MegaFooter';

// Interface exports
export type {
  IFooterProps,
  IFooterStyleConfig,
  IFooterState,
  FooterNavigationItem,
  FooterSocialLink,
  FooterSection,
  FooterVariant,
  FooterLayout,
  IMinimalFooterProps,
  IFooterSectionItem,
  IFooterSection,
  IMegaFooterProps
} from './interfaces';

// Style exports
export {
  createFooterStyles,
  createResponsiveStyles,
  createFooterAnimations
} from './styles';
