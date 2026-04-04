/**
 * Base Header Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig,
    IIconConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Header variant options for different visual styles
 */
export type HeaderVariant = 'default' | 'compact' | 'prominent';

/**
 * Header size options
 */
export type HeaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Avatar configuration for header
 */
export interface IAvatarConfig {
  src?: string;
  fallback?: string;
  size?: HeaderSize;
  shape?: 'circle' | 'square' | 'rounded';
  status?: 'online' | 'offline' | 'away' | 'busy';
}

/**
 * Action button configuration for header
 */
export interface IActionConfig {
  id: string;
  icon?: string;
  label?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
}

/**
 * Base Header component interface
 * Extends IPureComponentProps with header-specific functionality
 */
export interface IBaseHeaderProps extends 
    IPureComponentProps,
    IDisplayConfig,
    IIconConfig {
    /** Header title */
    title: string;
    /** Optional subtitle */
    subtitle?: string;
    /** Avatar configuration */
    avatar?: IAvatarConfig;
    /** Action buttons */
    actions?: IActionConfig[];
    /** Header variant */
    variant?: HeaderVariant;
    /** Header size */
    size?: HeaderSize;
    /** Whether header is clickable */
    clickable?: boolean;
}

/**
 * Interactive Header component interface
 * Extends base header with interaction patterns
 */
export interface IInteractiveHeaderProps extends 
    IBaseHeaderProps,
    IClickInteractionConfig,
    IEventHandlers {
    /** Avatar click handler */
    onAvatarClick?: () => void;
    /** Action click handler */
    onActionClick?: (actionId: string) => void;
}

/**
 * Complete Header component interface
 * Combines all header capabilities
 */
export interface IHeaderProps extends 
    IBaseHeaderProps,
    IInteractiveHeaderProps {
    // Complete header with all capabilities
}
