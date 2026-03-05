/**
 * Base Table Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type { 
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Table variant types
 */
export type TableVariant = 'default' | 'striped' | 'bordered' | 'compact' | 'minimal';

/**
 * Table size types
 */
export type TableSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Column alignment types
 */
export type ColumnAlignment = 'left' | 'center' | 'right' | 'justify';

/**
 * Sort direction types
 */
export type SortDirection = 'asc' | 'desc' | null;

/**
 * Table column definition
 */
export interface TableColumn {
    /** Column key */
    key: string;
    
    /** Column title */
    title: string;
    
    /** Column data key */
    dataIndex: string;
    
    /** Column width */
    width?: string | number;
    
    /** Column alignment */
    align?: ColumnAlignment;
    
    /** Whether column is sortable */
    sortable?: boolean;
    
    /** Whether column is filterable */
    filterable?: boolean;
    
    /** Whether column is resizable */
    resizable?: boolean;
    
    /** Whether column is fixed */
    fixed?: 'left' | 'right' | boolean;
    
    /** Custom render function */
    render?: (value: any, record: any, index: number) => ReactNode;
    
    /** Column class name */
    className?: string;
    
    /** Column style */
    style?: React.CSSProperties;
}

/**
 * Table row selection configuration
 */
export interface RowSelection {
    /** Selection type */
    type: 'checkbox' | 'radio';
    
    /** Selected row keys */
    selectedRowKeys?: string[];
    
    /** Whether to disable selection for certain rows */
    getCheckboxProps?: (record: any) => { disabled?: boolean };
    
    /** Selection change handler */
    onChange?: (selectedRowKeys: string[], selectedRows: any[]) => void;
    
    /** Whether to show select all checkbox */
    showSelectAll?: boolean;
    
    /** Whether to hide default selection column */
    hideDefaultSelections?: boolean;
}

/**
 * Table pagination configuration
 */
export interface TablePagination {
    /** Current page */
    current?: number;
    
    /** Page size */
    pageSize?: number;
    
    /** Total items */
    total?: number;
    
    /** Page size options */
    pageSizeOptions?: number[];
    
    /** Whether to show size changer */
    showSizeChanger?: boolean;
    
    /** Whether to show quick jumper */
    showQuickJumper?: boolean;
    
    /** Whether to show total */
    showTotal?: boolean;
    
    /** Pagination change handler */
    onChange?: (page: number, pageSize: number) => void;
}

/**
 * Base Table Component Props - Single Responsibility: Data Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: columns, dataSource, tableVariant, tableSize, rowSelection, pagination, scroll, loading, empty
 */
export interface IBaseTableProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Table columns definition */
    columns?: TableColumn[];
    
    /** Table data source */
    dataSource?: any[];
    
    /** Table variant for visual styling */
    tableVariant?: TableVariant;
    
    /** Table size */
    tableSize?: TableSize;
    
    /** Row key extractor */
    rowKey?: string | ((record: any) => string);
    
    /** Row selection configuration */
    rowSelection?: RowSelection;
    
    /** Pagination configuration */
    pagination?: TablePagination | false;
    
    /** Scroll configuration */
    scroll?: { x?: number | string; y?: number | string };
    
    /** Whether table is loading */
    loading?: boolean;
    
    /** Empty state when no data */
    empty?: ReactNode;
    
    /** Whether to show header */
    showHeader?: boolean;
    
    /** Whether to show footer */
    showFooter?: boolean;
    
    /** Footer content */
    footer?: ReactNode;
    
    /** Whether to show table border */
    bordered?: boolean;
    
    /** Whether table is responsive */
    responsive?: boolean;
    
    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
