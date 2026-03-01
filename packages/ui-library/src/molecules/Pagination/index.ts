/**
 * Pagination Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Pagination component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Pagination';

// Interface exports
export type {
  IPaginationProps,
  IPaginationStyleConfig,
  IPaginationState,
  IPaginationItem,
  PaginationVariant,
  PaginationSize,
  PaginationItemType
} from './interfaces';

// Style exports
export {
  createPaginationStyles,
  createResponsiveStyles,
  createPaginationAnimations
} from './styles';
