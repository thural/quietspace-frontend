/**
 * Base Breadcrumb Component Interface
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
 * Breadcrumb variant types
 */
export type BreadcrumbVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Breadcrumb separator types
 */
export type BreadcrumbSeparator = 'arrow' | 'slash' | 'dot' | 'chevron' | 'custom';

/**
 * Breadcrumb item interface
 */
export interface IBreadcrumbItem {
    /** Item key */
    key: string;
    /** Item label */
    label: ReactNode;
    /** Item href */
    href?: string;
    /** Item is disabled */
    disabled?: boolean;
    /** Item is active */
    active?: boolean;
    /** Item icon */
    icon?: ReactNode;
    /** Item onClick handler */
    onClick?: () => void;
    /** Item custom content */
    content?: ReactNode;
}

/**
 * Base Breadcrumb Component Props - Single Responsibility: Breadcrumb Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - Component-specific: items, variant, size, separator, customSeparator, disabled, showHome, homeIcon, homeHref, maxItems, showEllipsis, itemRender, separatorRender, onChange, onHomeClick, ariaLabel, ariaDescribedBy, ariaLive
 */
export interface IBaseBreadcrumbProps extends
    IPureComponentProps {        // id, className, testId, children, theme, onClick, style, aria-label, role
    /** Breadcrumb items */
    items: IBreadcrumbItem[];

    /** Breadcrumb variant for visual styling */
    variant?: BreadcrumbVariant;

    /** Breadcrumb size for responsive design */
    size?: ComponentSize;

    /** Breadcrumb separator */
    separator?: BreadcrumbSeparator;

    /** Custom separator */
    customSeparator?: ReactNode;

    /** Breadcrumb is disabled */
    disabled?: boolean;

    /** Show home icon */
    showHome?: boolean;

    /** Home icon */
    homeIcon?: ReactNode;

    /** Home href */
    homeHref?: string;

    /** Max items to display */
    maxItems?: number;

    /** Show ellipsis for overflow */
    showEllipsis?: boolean;

    /** Breadcrumb item render */
    itemRender?: (item: IBreadcrumbItem, index: number) => ReactNode;

    /** Breadcrumb separator render */
    separatorRender?: (index: number) => ReactNode;

    /** Breadcrumb home click handler */
    onHomeClick?: () => void;

    /** Breadcrumb aria label for accessibility */
    ariaLabel?: string;

    /** Breadcrumb aria described by */
    ariaDescribedBy?: string;

    /** Breadcrumb aria live region */
    ariaLive?: 'polite' | 'assertive' | 'off';

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
