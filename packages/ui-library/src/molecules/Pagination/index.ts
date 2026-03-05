/**
 * Pagination Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Pagination components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Pagination';

// Revolutionary atomic components - Tree-shakable exports
export { default as BasePagination } from './Pagination.base';
export { default as InteractivePagination } from './Pagination.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBasePaginationProps,
  IPaginationItem,
  PaginationVariant,
  PaginationSize
} from './interfaces/IPagination.base';
export type { IInteractivePaginationProps } from './interfaces/IPagination.interactive';

// Legacy interface exports for backward compatibility
export type {
  IPaginationProps,
  IPaginationStyleConfig,
  IPaginationState
} from './interfaces';

// Style exports
export {
  createPaginationStyles,
  createResponsiveStyles,
  createPaginationAnimations
} from './styles';
