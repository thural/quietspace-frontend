/**
 * Table Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Table component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Table';

// Interface exports
export type {
  ITableProps,
  ITableStyleConfig,
  ITableState,
  ITableColumn,
  ITableRow,
  ITablePagination,
  ITableSelection,
  TableVariant,
  TableSize,
  TableSortDirection
} from './interfaces';

// Style exports
export {
  createTableStyles,
  createResponsiveStyles,
  createTableAnimations
} from './styles';
