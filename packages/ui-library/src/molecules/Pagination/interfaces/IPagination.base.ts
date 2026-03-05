/**
 * Base Pagination Component Interface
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
 * Pagination variant types
 */
export type PaginationVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Pagination size types
 */
export type PaginationSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Pagination item types
 */
export type PaginationItemType = 'page' | 'prev' | 'next' | 'first' | 'last' | 'ellipsis' | 'info';

/**
 * Pagination item interface
 */
export interface IPaginationItem {
    /** Item type */
    type: PaginationItemType;
    /** Item value */
    value?: number | string;
    /** Item label */
    label?: ReactNode;
    /** Item is disabled */
    disabled?: boolean;
    /** Item is active */
    active?: boolean;
    /** Item href */
    href?: string;
    /** Item custom content */
    content?: ReactNode;
    /** Item onClick handler */
    onClick?: () => void;
}

/**
 * Base Pagination Component Props - Single Responsibility: Pagination Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - Component-specific: current, total, defaultCurrent, defaultPageSize, pageSize, showSizeChanger, showQuickJumper, showTotal, showTitle, showFirstLast, showPrevNext, showEllipsis, variant, size, disabled, simple, itemRender, onChange, onShowSizeChange, totalRender, pageSizeOptions, locale, ariaLabel, ariaDescribedBy, ariaLive
 */
export interface IBasePaginationProps extends
    IPureComponentProps {        // id, className, testId, children, theme, onClick, style, aria-label, role
    /** Current page number */
    current?: number;

    /** Total number of pages */
    total?: number;

    /** Default current page */
    defaultCurrent?: number;

    /** Default page size */
    defaultPageSize?: number;

    /** Page size */
    pageSize?: number;

    /** Show page size changer */
    showSizeChanger?: boolean;

    /** Show quick jumper */
    showQuickJumper?: boolean;

    /** Show total items */
    showTotal?: boolean;

    /** Show pagination title */
    showTitle?: boolean;

    /** Show first and last buttons */
    showFirstLast?: boolean;

    /** Show prev and next buttons */
    showPrevNext?: boolean;

    /** Show ellipsis */
    showEllipsis?: boolean;

    /** Pagination variant for visual styling */
    variant?: PaginationVariant;

    /** Pagination size for responsive design */
    size?: PaginationSize;

    /** Pagination is disabled */
    disabled?: boolean;

    /** Pagination is simple */
    simple?: boolean;

    /** Pagination item render */
    itemRender?: (
        page: number,
        type: PaginationItemType,
        element: ReactNode
    ) => ReactNode;

    /** Pagination change handler */
    onChange?: (page: number, pageSize: number) => void;

    /** Pagination show size change handler */
    onShowSizeChange?: (current: number, size: number) => void;

    /** Pagination total render */
    totalRender?: (total: number, range: [number, number]) => ReactNode;

    /** Pagination page size options */
    pageSizeOptions?: number[];

    /** Pagination locale */
    locale?: {
        items_per_page: string;
        jump_to: string;
        page: string;
        prev_page: string;
        next_page: string;
        prev_5: string;
        next_5: string;
        prev_3: string;
        next_3: string;
    };

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
