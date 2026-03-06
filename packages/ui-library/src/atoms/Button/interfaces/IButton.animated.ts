/**
 * Animated Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IAnimationConfig,
    IResponsiveConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Animated Button Component Props - Single Responsibility: Animated Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseButtonProps with complete animation capabilities
 * - IBaseButtonProps: All display functionality including state and accessibility
 * - IAnimationConfig: duration, easing, delay, repeat, scale, liftHeight, glowColor, pulseScale, bounceHeight, fadeOpacity, slideDistance
 * - IResponsiveConfig: breakpoints for responsive behavior
 * - Component-specific: animationVariant, animate, animationDuration, onAnimationComplete
 */
export interface IAnimatedButtonProps extends
    IBaseButtonProps,
    IAnimationConfig,
    IResponsiveConfig {
    // Inherits ALL animation functionality from generalized interfaces
    // Inherits ALL responsive functionality from IResponsiveConfig

    // Component-specific animation extensions
    /** Animation variant styling */
    animationVariant?: 'pulse' | 'bounce' | 'slide' | 'fade' | 'scale' | 'rotate';

    /** Whether button is animated */
    animate?: boolean;

    /** Animation duration override (ms) */
    animationDuration?: number;

    /** Animation completion callback */
    onAnimationComplete?: () => void;

    /** Animation start callback */
    onAnimationStart?: () => void;

    /** Whether to animate on hover only */
    animateOnHover?: boolean;

    /** Whether to animate on click only */
    animateOnClick?: boolean;

    /** Hover enter callback */
    onHoverEnter?: (event: React.MouseEvent<HTMLButtonElement>) => void;

    /** Hover leave callback */
    onHoverLeave?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
