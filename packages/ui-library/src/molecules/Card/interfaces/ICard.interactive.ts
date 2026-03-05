/**
 * Interactive Card Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCardProps } from './ICard.base';

/**
 * Interactive Card Component Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseCardProps with interaction capabilities
 * - IBaseCardProps: All display functionality including onClick, onMouseEnter, onMouseLeave
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Component-specific: hoverable, clickable, selected
 */
export interface IInteractiveCardProps extends 
    IBaseCardProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL event handlers from IBaseCardProps (onClick, onMouseEnter, onMouseLeave)
    
    // Component-specific extensions
    /** Whether card has hover effect */
    hoverable?: boolean;

    /** Whether card is clickable */
    clickable?: boolean;

    /** Whether card is selected */
    selected?: boolean;
}
