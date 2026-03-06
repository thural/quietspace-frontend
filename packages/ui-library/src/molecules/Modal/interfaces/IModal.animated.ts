/**
 * Animated Modal Component Interface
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
import type { IBaseModalProps } from './IModal.base';

/**
 * Animated Modal Component Props - Single Responsibility: Animated Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseModalProps with animation capabilities
 * - IBaseModalProps: All display functionality including state, accessibility, and icon config
 * - IAnimationConfig: duration, easing, delay, repeat, scale, liftHeight, glowColor, pulseScale, bounceHeight, fadeOpacity, slideDistance
 * - IResponsiveConfig: responsive, breakpoints, mobile, tablet, desktop, largeDesktop
 * - Component-specific: Modal-specific animation extensions
 */
export interface IAnimatedModalProps extends
    IBaseModalProps,
    IAnimationConfig,
    IResponsiveConfig {
    // Inherits ALL display functionality from IBaseModalProps
    // Inherits ALL animation functionality from IAnimationConfig
    // Inherits ALL responsive functionality from IResponsiveConfig

    // Modal-specific animation extensions
    /** Whether to animate on open */
    animateOnOpen?: boolean;

    /** Whether to animate on close */
    animateOnClose?: boolean;

    /** Whether to animate on backdrop click */
    animateOnBackdropClick?: boolean;

    /** Whether to animate on escape key */
    animateOnEscapeKey?: boolean;

    /** Custom animation trigger */
    animationTrigger?: 'open' | 'close' | 'backdrop' | 'escape' | 'manual' | 'scroll' | 'focus';

    /** Animation type */
    animationType?: 'slide' | 'fade' | 'scale' | 'rotate' | 'flip' | 'bounce' | 'glow' | 'zoom' | 'custom';

    /** Animation direction */
    animationDirection?: 'up' | 'down' | 'left' | 'right' | 'in' | 'out';

    /** Animation timing function */
    animationTiming?: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear' | 'custom';

    /** Custom animation CSS class */
    animationClass?: string;

    /** Custom animation styles */
    animationStyles?: React.CSSProperties;

    /** Whether to stagger animation for multiple modals */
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

    /** Whether to animate modal content separately */
    animateContent?: boolean;

    /** Content animation delay in milliseconds */
    contentAnimationDelay?: number;

    /** Whether to animate modal header separately */
    animateHeader?: boolean;

    /** Header animation delay in milliseconds */
    headerAnimationDelay?: number;

    /** Whether to animate modal footer separately */
    animateFooter?: boolean;

    /** Footer animation delay in milliseconds */
    footerAnimationDelay?: number;

    /** Whether to animate modal backdrop separately */
    animateBackdrop?: boolean;

    /** Backdrop animation delay in milliseconds */
    backdropAnimationDelay?: number;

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

    /** Whether to animate modal size changes */
    animateSizeChanges?: boolean;

    /** Size change animation duration in milliseconds */
    sizeChangeAnimationDuration?: number;

    /** Whether to animate modal position changes */
    animatePositionChanges?: boolean;

    /** Position change animation duration in milliseconds */
    positionChangeAnimationDuration?: number;

    /** Whether to animate modal content changes */
    animateContentChanges?: boolean;

    /** Content change animation duration in milliseconds */
    contentChangeAnimationDuration?: number;
}
