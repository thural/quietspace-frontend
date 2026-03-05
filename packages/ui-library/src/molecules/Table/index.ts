/**
 * Table Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Table components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Table';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseTable } from './Table.base';
export { default as InteractiveTable } from './Table.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseTableProps,
  TableColumn,
  TableVariant,
  TableSize,
  ColumnAlignment,
  SortDirection,
  RowSelection,
  TablePagination
} from './interfaces/ITable.base';
export type { IInteractiveTableProps } from './interfaces/ITable.interactive';

// Legacy interface exports for backward compatibility
export type {
  ITableProps,
  ITableStyleConfig,
  ITableState,
  ITableRow,
  ITableSelection,
  TableSortDirection
} from './interfaces';

// Style exports
export {
  createTableStyles,
  createResponsiveStyles,
  createTableAnimations
} from './styles';
