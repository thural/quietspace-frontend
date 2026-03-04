/**
 * Animation Molecule Interface
 * 
 * Enterprise-grade animation molecule that provides
 * unified animation patterns with theme-integrated
 * durations and easing for consistent animations
 * across the UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Animation Types
 */
export type AnimationType = 
  | 'fadeIn'
  | 'fadeOut'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'scaleIn'
  | 'scaleOut'
  | 'bounce'
  | 'pulse'
  | 'spin'
  | 'shake'
  | 'flip'
  | 'rotate'
  | 'fadeSlideUp'
  | 'fadeSlideDown';

/**
 * Animation Duration Types
 */
export type AnimationDuration = 
  | 'fast'
  | 'normal'
  | 'slow'
  | 'custom';

/**
 * Animation Easing Types
 */
export type AnimationEasing = 
  | 'ease'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'linear'
  | 'custom';

/**
 * Animation Trigger Types
 */
export type AnimationTrigger = 
  | 'immediate'
  | 'onMount'
  | 'onHover'
  | 'onClick'
  | 'onVisible'
  | 'manual';

/**
 * Animation State Types
 */
export type AnimationState = 
  | 'idle'
  | 'entering'
  | 'entered'
  | 'exiting'
  | 'exited';

/**
 * Animation Molecule Props
 */
export interface IAnimationProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Animation type */
  type?: AnimationType;
  
  /** Animation duration */
  duration?: AnimationDuration | number;
  
  /** Animation easing */
  easing?: AnimationEasing | string;
  
  /** Animation delay */
  delay?: number;
  
  /** Animation trigger */
  trigger?: AnimationTrigger;
  
  /** Whether animation is infinite */
  infinite?: boolean;
  
  /** Number of iterations (if not infinite) */
  iterations?: number;
  
  /** Animation direction */
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
  
  /** Fill mode */
  fillMode?: 'none' | 'forwards' | 'backwards' | 'both';
  
  /** Play state */
  playState?: 'running' | 'paused';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Children to animate */
  children: React.ReactNode;
  
  /** Animation start callback */
  onAnimationStart?: () => void;
  
  /** Animation end callback */
  onAnimationEnd?: () => void;
  
  /** Animation iteration callback */
  onAnimationIteration?: () => void;
  
  /** Whether to respect user's motion preferences */
  respectMotionPreference?: boolean;
  
  /** Custom keyframes */
  customKeyframes?: Record<string, any>;
  
  /** Animation visibility threshold (for onVisible trigger) */
  visibilityThreshold?: number;
}

/**
 * Animation Molecule State
 */
export interface IAnimationState {
  /** Current animation state */
  animationState: AnimationState;
  
  /** Whether element is visible */
  isVisible: boolean;
  
  /** Whether element is hovered */
  isHovered: boolean;
  
  /** Whether animation should play */
  shouldPlay: boolean;
  
  /** Intersection observer ref */
  observerRef?: React.RefObject<Element>;
}

/**
 * Animation Configuration
 */
export interface IAnimationConfig {
  /** Animation name */
  name: string;
  
  /** Keyframes */
  keyframes: Record<string, any>;
  
  /** Duration in ms */
  duration: number;
  
  /** Easing function */
  easing: string;
  
  /** Delay in ms */
  delay: number;
  
  /** Fill mode */
  fillMode: string;
  
  /** Direction */
  direction: string;
}

/**
 * Animation Preset Configuration
 */
export interface IAnimationPreset {
  /** Animation type */
  type: AnimationType;
  
  /** Default duration */
  defaultDuration: AnimationDuration;
  
  /** Default easing */
  defaultEasing: AnimationEasing;
  
  /** Default keyframes */
  keyframes: Record<string, any>;
  
  /** Description */
  description: string;
}

/**
 * Default Animation Props
 */
export const DEFAULT_ANIMATION_PROPS: Partial<IAnimationProps> = {
  type: 'fadeIn',
  duration: 'normal',
  easing: 'easeInOut',
  trigger: 'onMount',
  infinite: false,
  iterations: 1,
  direction: 'normal',
  fillMode: 'forwards',
  playState: 'running',
  respectMotionPreference: true,
  visibilityThreshold: 0.1,
};

/**
 * Animation Duration Mappings
 */
export const ANIMATION_DURATION_MAPPINGS = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

/**
 * Animation Easing Mappings
 */
export const ANIMATION_EASING_MAPPINGS = {
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  linear: 'linear',
} as const;

/**
 * Built-in Animation Presets
 */
export const BUILTIN_ANIMATION_PRESETS: Record<AnimationType, IAnimationPreset> = {
  fadeIn: {
    type: 'fadeIn',
    defaultDuration: 'normal',
    defaultEasing: 'easeInOut',
    keyframes: {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    description: 'Fade in animation',
  },
  fadeOut: {
    type: 'fadeOut',
    defaultDuration: 'normal',
    defaultEasing: 'easeInOut',
    keyframes: {
      from: { opacity: 1 },
      to: { opacity: 0 },
    },
    description: 'Fade out animation',
  },
  slideUp: {
    type: 'slideUp',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'translateY(20px)', opacity: 0 },
      to: { transform: 'translateY(0)', opacity: 1 },
    },
    description: 'Slide up animation',
  },
  slideDown: {
    type: 'slideDown',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'translateY(-20px)', opacity: 0 },
      to: { transform: 'translateY(0)', opacity: 1 },
    },
    description: 'Slide down animation',
  },
  slideLeft: {
    type: 'slideLeft',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'translateX(20px)', opacity: 0 },
      to: { transform: 'translateX(0)', opacity: 1 },
    },
    description: 'Slide left animation',
  },
  slideRight: {
    type: 'slideRight',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'translateX(-20px)', opacity: 0 },
      to: { transform: 'translateX(0)', opacity: 1 },
    },
    description: 'Slide right animation',
  },
  scaleIn: {
    type: 'scaleIn',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'scale(0.8)', opacity: 0 },
      to: { transform: 'scale(1)', opacity: 1 },
    },
    description: 'Scale in animation',
  },
  scaleOut: {
    type: 'scaleOut',
    defaultDuration: 'normal',
    defaultEasing: 'easeIn',
    keyframes: {
      from: { transform: 'scale(1)', opacity: 1 },
      to: { transform: 'scale(0.8)', opacity: 0 },
    },
    description: 'Scale out animation',
  },
  bounce: {
    type: 'bounce',
    defaultDuration: 'slow',
    defaultEasing: 'easeOut',
    keyframes: {
      '0%': { transform: 'translateY(0)' },
      '20%': { transform: 'translateY(0)' },
      '40%': { transform: 'translateY(-30px)' },
      '50%': { transform: 'translateY(0)' },
      '60%': { transform: 'translateY(-15px)' },
      '80%': { transform: 'translateY(0)' },
      '100%': { transform: 'translateY(0)' },
    },
    description: 'Bounce animation',
  },
  pulse: {
    type: 'pulse',
    defaultDuration: 'normal',
    defaultEasing: 'easeInOut',
    keyframes: {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.5 },
    },
    description: 'Pulse animation',
  },
  spin: {
    type: 'spin',
    defaultDuration: 'normal',
    defaultEasing: 'linear',
    keyframes: {
      from: { transform: 'rotate(0deg)' },
      to: { transform: 'rotate(360deg)' },
    },
    description: 'Spin animation',
  },
  shake: {
    type: 'shake',
    defaultDuration: 'fast',
    defaultEasing: 'easeInOut',
    keyframes: {
      '0%, 100%': { transform: 'translateX(0)' },
      '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-10px)' },
      '20%, 40%, 60%, 80%': { transform: 'translateX(10px)' },
    },
    description: 'Shake animation',
  },
  flip: {
    type: 'flip',
    defaultDuration: 'normal',
    defaultEasing: 'easeInOut',
    keyframes: {
      from: { transform: 'rotateY(0)' },
      to: { transform: 'rotateY(360deg)' },
    },
    description: 'Flip animation',
  },
  rotate: {
    type: 'rotate',
    defaultDuration: 'normal',
    defaultEasing: 'easeInOut',
    keyframes: {
      from: { transform: 'rotate(0deg)' },
      to: { transform: 'rotate(180deg)' },
    },
    description: 'Rotate animation',
  },
  fadeSlideUp: {
    type: 'fadeSlideUp',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'translateY(20px)', opacity: 0 },
      to: { transform: 'translateY(0)', opacity: 1 },
    },
    description: 'Fade and slide up animation',
  },
  fadeSlideDown: {
    type: 'fadeSlideDown',
    defaultDuration: 'normal',
    defaultEasing: 'easeOut',
    keyframes: {
      from: { transform: 'translateY(-20px)', opacity: 0 },
      to: { transform: 'translateY(0)', opacity: 1 },
    },
    description: 'Fade and slide down animation',
  },
} as const;

/**
 * Animation Hook Return Type
 */
export interface IAnimationHook {
  /** Animation styles */
  animationStyles: React.CSSProperties;
  
  /** Current animation state */
  animationState: AnimationState;
  
  /** Whether to play animation */
  shouldPlay: boolean;
  
  /** Trigger animation */
  triggerAnimation: () => void;
  
  /** Stop animation */
  stopAnimation: () => void;
  
  /** Reset animation */
  resetAnimation: () => void;
}
