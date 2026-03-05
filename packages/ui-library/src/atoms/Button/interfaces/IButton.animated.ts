/**
 * Animated Button Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IAnimationConfig } from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Animated Button Component Props - Single Responsibility: Animated Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseButtonProps with animation capabilities
 * - IBaseButtonProps: All display functionality including onClick, disabled
 * - IAnimationConfig: duration, easing, delay, iterationCount, direction, fillMode, playState
 * - Component-specific: animationVariant
 */
export interface IAnimatedButtonProps extends
    IBaseButtonProps,
    IAnimationConfig {
    // Inherits ALL animation functionality from generalized interfaces
    // Inherits ALL event handlers from IBaseButtonProps (including onHoverEnter, onHoverLeave)
    // NO redefinition of animation properties

    // Component-specific extensions
    /** Animation variant styling */
    animationVariant?: 'pulse' | 'bounce' | 'slide' | 'fade' | 'scale' | 'rotate';
}
