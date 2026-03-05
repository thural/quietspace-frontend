/**
 * Base Modal Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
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
    IDisplayConfig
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
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: modalVariant, modalSize, modalPosition, title, subtitle, footer, header, closable, backdrop, backdropClosable, escapeClosable, icon config
 */
export interface IBaseModalProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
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

    // Icon configuration (from IIconConfig)
    /** Icon source (string, component, or SVG) */
    icon?: string | ReactNode;

    /** Icon position */
    iconPosition?: 'left' | 'right' | 'top' | 'bottom';

    /** Icon size */
    iconSize?: ComponentSize;

    /** Icon color */
    iconColor?: string;

    /** Whether to show icon */
    showIcon?: boolean;

    /** Icon spacing from content */
    iconSpacing?: ComponentSpacing;

    /** Click handler for icon */
    onIconClick?: () => void;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
