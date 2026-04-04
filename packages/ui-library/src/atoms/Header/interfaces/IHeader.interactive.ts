/**
 * Interactive Header Component Interface
 * 
 * Extends base header with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseHeaderProps } from './IHeader.base';

/**
 * Interactive Header component interface
 * Extends base header with interaction patterns
 */
export interface IInteractiveHeaderProps extends
    IBaseHeaderProps,
    IClickInteractionConfig {
    /** Avatar click handler */
    onAvatarClick?: () => void;
    /** Action click handler */
    onActionClick?: (actionId: string) => void;
    /** Header click handler */
    onHeaderClick?: () => void;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
    /** Focus management */
    focusManagement?: boolean;
}
