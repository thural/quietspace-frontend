/**
 * Interactive Table Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseTableProps } from './ITable.base';

/**
 * Interactive Table Component Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseTableProps with interaction capabilities
 * - IBaseTableProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onRowClick, onRowDoubleClick, onRowSelect, onSort, onFilter, onExpand, onResizeColumn
 */
export interface IInteractiveTableProps extends
    IBaseTableProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseTableProps (including onClick)

    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Key down handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Key up handler */
    onKeyUp?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Touch start handler (mobile) */
    onTouchStart?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Touch end handler (mobile) */
    onTouchEnd?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Touch move handler (mobile) */
    onTouchMove?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Long press handler for mobile */
    onLongPress?: () => void;

    /** Scroll handler */
    onScroll?: (event: Event) => void;

    /** Resize handler */
    onResize?: (event: UIEvent) => void;

    // Component-specific extensions
    /** Row click handler */
    onRowClick?: (record: any, index: number, event: React.MouseEvent) => void;

    /** Row double click handler */
    onRowDoubleClick?: (record: any, index: number, event: React.MouseEvent) => void;

    /** Row selection handler */
    onRowSelect?: (selectedRowKeys: string[], selectedRows: any[]) => void;

    /** Sort change handler */
    onSort?: (columnKey: string, direction: 'asc' | 'desc' | null) => void;

    /** Filter change handler */
    onFilter?: (columnKey: string, filters: any[]) => void;

    /** Expand row handler */
    onExpand?: (expanded: boolean, record: any) => void;

    /** Column resize handler */
    onResizeColumn?: (columnKey: string, width: number) => void;

    /** Whether rows are clickable */
    rowClickable?: boolean;

    /** Whether rows are expandable */
    expandable?: boolean;

    /** Expanded row keys */
    expandedRowKeys?: string[];

    /** Custom expanded row render */
    expandedRowRender?: (record: any, index: number, indent: number, expanded: boolean) => ReactNode;

    /** Whether columns are resizable */
    columnResizable?: boolean;

    /** Current sort state */
    sortState?: Record<string, 'asc' | 'desc' | null>;

    /** Current filter state */
    filterState?: Record<string, any[]>;
}
