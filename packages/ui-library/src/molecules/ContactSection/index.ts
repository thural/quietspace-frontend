/**
 * ContactSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for ContactSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as ContactSection } from './ContactSection';

// Interface exports
export type {
  IContactSectionProps,
  IContactSectionStyleConfig,
  IContactSectionState,
  ContactField,
  ContactMethod,
  ContactSectionAction,
  ContactSectionVariant,
  ContactSectionLayout
} from './interfaces';

// Style exports
export {
  createContactSectionStyles,
  createResponsiveStyles,
  createContactSectionAnimations
} from './styles';
