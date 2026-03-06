/**
 * Animated Card Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IAnimationConfig,
    IResponsiveConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCardProps } from './ICard.base';

/**
 * Animated Card Component Props - Single Responsibility: Animated Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseCardProps with animation capabilities
 * - IBaseCardProps: All display functionality including state, accessibility, and icon config
 * - IAnimationConfig: duration, easing, delay, repeat, scale, liftHeight, glowColor, pulseScale, bounceHeight, fadeOpacity, slideDistance
 * - IResponsiveConfig: responsive, breakpoints, mobile, tablet, desktop, largeDesktop
 * - Component-specific: Card-specific animation extensions
 */
export interface IAnimatedCardProps extends
    IBaseCardProps,
    IAnimationConfig,
    IResponsiveConfig {
    // Inherits ALL display functionality from IBaseCardProps
    // Inherits ALL animation functionality from IAnimationConfig
    // Inherits ALL responsive functionality from IResponsiveConfig

    // Card-specific animation extensions
    /** Whether to animate on mount */
    animateOnMount?: boolean;

    /** Whether to animate on hover */
    animateOnHover?: boolean;

    /** Whether to animate on click */
    animateOnClick?: boolean;

    /** Whether to animate on focus */
    animateOnFocus?: boolean;

    /** Whether to animate on visibility change */
    animateOnVisibility?: boolean;

    /** Custom animation trigger */
    animationTrigger?: 'mount' | 'hover' | 'click' | 'focus' | 'visibility' | 'manual' | 'scroll';

    /** Animation type */
    animationType?: 'fade' | 'slide' | 'scale' | 'rotate' | 'flip' | 'bounce' | 'pulse' | 'glow' | 'lift' | 'custom';

    /** Animation direction */
    animationDirection?: 'up' | 'down' | 'left' | 'right' | 'in' | 'out';

    /** Animation timing function */
    animationTiming?: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear' | 'custom';

    /** Custom animation CSS class */
    animationClass?: string;

    /** Custom animation styles */
    animationStyles?: React.CSSProperties;

    /** Whether to stagger animation for multiple cards */
    staggerAnimation?: boolean;

    /** Stagger delay in milliseconds */
    staggerDelay?: number;

    /** Animation start callback */
    onAnimationStart?: () => void;

    /** Animation end callback */
    onAnimationEnd?: () => void;

    /** Animation iteration callback */
    onAnimationIteration?: (iteration: number) => void;

    /** Whether to pause animation on hover */
    pauseOnHover?: boolean;

    /** Whether to reverse animation on hover */
    reverseOnHover?: boolean;

    /** Animation loop count */
    animationLoop?: number | 'infinite';

    /** Whether to animate card content separately */
    animateContent?: boolean;

    /** Content animation delay in milliseconds */
    contentAnimationDelay?: number;

    /** Whether to animate card image separately */
    animateImage?: boolean;

    /** Image animation delay in milliseconds */
    imageAnimationDelay?: number;

    /** Whether to animate card header separately */
    animateHeader?: boolean;

    /** Header animation delay in milliseconds */
    headerAnimationDelay?: number;

    /** Whether to animate card footer separately */
    animateFooter?: boolean;

    /** Footer animation delay in milliseconds */
    footerAnimationDelay?: number;

    /** Custom animation controller */
    animationController?: {
        play?: () => void;
        pause?: () => void;
        stop?: () => void;
        reverse?: () => void;
        restart?: () => void;
    };

    /** Whether to use intersection observer for scroll animations */
    useIntersectionObserver?: boolean;

    /** Intersection observer threshold */
    intersectionThreshold?: number;

    /** Intersection observer root margin */
    intersectionRootMargin?: string;

    /** Whether to reduce motion for accessibility */
    reduceMotion?: boolean;

    /** Custom animation keyframes */
    customKeyframes?: Keyframe[];

    /** Animation performance mode */
    performanceMode?: 'smooth' | 'fast' | 'slow';
}
