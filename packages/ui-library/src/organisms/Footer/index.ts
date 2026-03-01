/**
 * Footer Organism Barrel Export
 * 
 * Enterprise-grade footer component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as Footer } from './Footer';

// Interface exports
export type {
  IFooterProps,
  IFooterState,
  IFooterLink,
  IFooterSocialLink,
  IFooterSection,
  IFooterItem,
  IFooterNewsletter,
  IFooterContact,
  IFooterLayout,
  IFooterThemeTokens,
  IFooterResponsive
} from './interfaces';

// Style exports
export {
  createFooterStyles,
  createFooterSectionStyles,
  createFooterLinkStyles,
  createResponsiveStyles
} from './styles';
