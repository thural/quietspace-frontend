/**
 * Animated Modal Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IAnimationConfig } from '../../../shared/interfaces/component-patterns';
import type { IBaseModalProps } from './IModal.base';

/**
 * Animated Modal Component Props - Single Responsibility: Animated Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseModalProps with animation capabilities
 * - IBaseModalProps: All display functionality including onClick
 * - IAnimationConfig: duration, easing, delay, iterationCount, direction, fillMode, playState
 * - Component-specific: animationVariant, event handlers
 */
export interface IAnimatedModalProps extends
    IBaseModalProps,
    IAnimationConfig {
    // Inherits ALL animation functionality from generalized interfaces
    // Inherits ALL event handlers from IBaseModalProps (including onClick)
    // NO redefinition of animation properties

    // Component-specific extensions
    /** Animation variant styling */
    animationVariant?: 'slide' | 'fade' | 'scale' | 'bounce' | 'flip' | 'zoom';

    // Event handlers for animation interactions
    /** Modal close handler */
    onClose?: () => void;

    /** Modal open handler */
    onOpen?: () => void;

    /** Backdrop click handler */
    onBackdropClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Escape key handler */
    onEscapeKey?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}
