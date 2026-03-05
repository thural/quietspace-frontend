/**
 * Base Menu Component Interface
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
 * Menu variant types
 */
export type MenuVariant = 'default' | 'primary' | 'secondary' | 'dark' | 'light';

/**
 * Menu size types
 */
export type MenuSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Menu mode types
 */
export type MenuMode = 'vertical' | 'horizontal' | 'inline';

/**
 * Menu theme types
 */
export type MenuTheme = 'light' | 'dark';

/**
 * Menu item types
 */
export type MenuItemType = 'item' | 'submenu' | 'divider' | 'group';

/**
 * Menu item definition
 */
export interface MenuItem {
    /** Menu item key */
    key: string;
    
    /** Menu item label */
    label: string;
    
    /** Menu item icon */
    icon?: ReactNode;
    
    /** Menu item type */
    type?: MenuItemType;
    
    /** Whether menu item is disabled */
    disabled?: boolean;
    
    /** Whether menu item is selected */
    selected?: boolean;
    
    /** Menu item children (for submenus) */
    children?: MenuItem[];
    
    /** Menu item URL */
    url?: string;
    
    /** Menu item target */
    target?: string;
    
    /** Menu item badge */
    badge?: string | number;
    
    /** Menu item tooltip */
    tooltip?: string;
    
    /** Menu item class name */
    className?: string;
    
    /** Menu item style */
    style?: React.CSSProperties;
}

/**
 * Base Menu Component Props - Single Responsibility: Menu Layout Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: menuVariant, menuSize, menuMode, menuTheme, items, defaultSelectedKeys, defaultOpenKeys, inlineCollapsed
 */
export interface IBaseMenuProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Menu variant for visual styling */
    menuVariant?: MenuVariant;

    /** Menu size */
    menuSize?: MenuSize;

    /** Menu mode */
    menuMode?: MenuMode;

    /** Menu theme */
    menuTheme?: MenuTheme;

    /** Menu items */
    items?: MenuItem[];

    /** Default selected keys */
    defaultSelectedKeys?: string[];

    /** Default open keys (for submenus) */
    defaultOpenKeys?: string[];

    /** Whether menu is inline collapsed */
    inlineCollapsed?: boolean;

    /** Whether to show menu border */
    bordered?: boolean;

    /** Whether menu is scrollable */
    scrollable?: boolean;

    /** Menu container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
