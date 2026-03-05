/**
 * Breadcrumb Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Breadcrumb components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Breadcrumb';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseBreadcrumb } from './Breadcrumb.base';
export { default as InteractiveBreadcrumb } from './Breadcrumb.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseBreadcrumbProps,
  IBreadcrumbItem,
  BreadcrumbVariant,
  BreadcrumbSeparator
} from './interfaces/IBreadcrumb.base';
export type { IInteractiveBreadcrumbProps } from './interfaces/IBreadcrumb.interactive';

// Legacy interface exports for backward compatibility
export type { IBreadcrumbProps } from './interfaces';

// Style exports
export {
  createBreadcrumbStyles,
  createResponsiveStyles,
  createBreadcrumbAnimations
} from './styles';
