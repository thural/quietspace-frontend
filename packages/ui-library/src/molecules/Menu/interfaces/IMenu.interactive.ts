/**
 * Interactive Menu Component Interface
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
import type { IBaseMenuProps } from './IMenu.base';
import type { MenuItem } from './IMenu.base';

/**
 * Interactive Menu Component Props - Single Responsibility: Interactive Menu Layout
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseMenuProps with interaction capabilities
 * - IBaseMenuProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onSelect, onDeselect, onOpenChange, onCollapse, onExpand, onItemClick, onSubMenuClick
 */
export interface IInteractiveMenuProps extends
    IBaseMenuProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseMenuProps (including onClick)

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
    /** Menu item selection handler */
    onSelect?: (selectedKeys: string[], item: MenuItem) => void;

    /** Menu item deselection handler */
    onDeselect?: (selectedKeys: string[], item: MenuItem) => void;

    /** Submenu open/close handler */
    onOpenChange?: (openKeys: string[]) => void;

    /** Menu collapse handler */
    onCollapse?: (collapsed: boolean) => void;

    /** Menu expand handler */
    onExpand?: (expanded: boolean) => void;

    /** Menu item click handler */
    onItemClick?: (item: MenuItem, key: string) => void;

    /** Submenu click handler */
    onSubMenuClick?: (item: MenuItem, key: string) => void;

    /** Current selected keys */
    selectedKeys?: string[];

    /** Current open keys */
    openKeys?: string[];

    /** Whether menu is collapsed */
    collapsed?: boolean;

    /** Whether multiple selection is allowed */
    multiple?: boolean;

    /** Whether to allow submenu selection */
    selectable?: boolean;

    /** Whether to trigger submenu on hover */
    triggerSubMenuAction?: 'hover' | 'click';

    /** Submenu open delay */
    openSubMenuDelay?: number;

    /** Submenu close delay */
    closeSubMenuDelay?: number;

    /** Whether to force submenu render */
    forceSubMenuRender?: boolean;

    /** Whether to inline indent submenus */
    inlineIndent?: number;

    /** Whether menu is focused */
    focused?: boolean;

    /** Active menu item key */
    activeKey?: string;
}
