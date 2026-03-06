/**
 * Base Modal Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ComponentSpacing } from '../../../shared/interfaces/component-patterns/utility-types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    IAccessibilityConfig,
    IIconConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Modal variant types
 */
export type ModalVariant = 'default' | 'fullscreen' | 'drawer' | 'popover' | 'tooltip';

/**
 * Modal size types
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal position types
 */
export type ModalPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/**
 * Base Modal Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - IIconConfig: icon, position, size, color, showIcon, spacing, onIconClick
 * - Component-specific: modalVariant, modalSize, modalPosition, title, subtitle, footer, header, closable, backdrop, backdropClosable, escapeClosable, open
 */
export interface IBaseModalProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, label, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig,              // state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
    IAccessibilityConfig,     // ariaLabel, ariaDescribedBy, role, tabIndex
    IIconConfig {              // icon, position, size, color, showIcon, spacing, onIconClick
    /** Modal variant for visual styling */
    modalVariant?: ModalVariant;

    /** Modal size */
    modalSize?: ModalSize;

    /** Modal position */
    modalPosition?: ModalPosition;

    /** Modal title */
    title?: string | ReactNode;

    /** Modal subtitle */
    subtitle?: string | ReactNode;

    /** Modal footer content */
    footer?: ReactNode;

    /** Modal header content (overrides title/subtitle) */
    header?: ReactNode;

    /** Whether modal is closable */
    closable?: boolean;

    /** Whether to show backdrop */
    backdrop?: boolean;

    /** Whether backdrop is closable */
    backdropClosable?: boolean;

    /** Whether modal closes on escape key */
    escapeClosable?: boolean;

    /** Whether modal is open */
    open?: boolean;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
