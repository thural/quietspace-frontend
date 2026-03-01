/**
 * Breadcrumb Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Breadcrumb component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Breadcrumb';

// Interface exports
export type {
  IBreadcrumbProps,
  IBreadcrumbStyleConfig,
  IBreadcrumbState,
  IBreadcrumbItem,
  BreadcrumbVariant,
  BreadcrumbSeparator
} from './interfaces';

// Style exports
export {
  createBreadcrumbStyles,
  createResponsiveStyles,
  createBreadcrumbAnimations
} from './styles';
