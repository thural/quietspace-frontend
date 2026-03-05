/**
 * Animated Card Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IAnimationConfig } from '../../../shared/interfaces/component-patterns';
import type { IBaseCardProps } from './ICard.base';

/**
 * Animated Card Component Props - Single Responsibility: Animated Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseCardProps with animation capabilities
 * - IBaseCardProps: All display functionality including onClick, onMouseEnter, onMouseLeave
 * - IAnimationConfig: duration, easing, delay, iterationCount, direction, fillMode, playState
 * - Component-specific: animationVariant
 */
export interface IAnimatedCardProps extends 
    IBaseCardProps, 
    IAnimationConfig {
    // Inherits ALL animation functionality from generalized interfaces
    // Inherits ALL event handlers from IBaseCardProps (including onHoverEnter, onHoverLeave)
    // NO redefinition of animation properties
    
    // Component-specific extensions
    /** Animation variant styling */
    animationVariant?: 'slide' | 'fade' | 'scale' | 'lift' | 'glow';
}
