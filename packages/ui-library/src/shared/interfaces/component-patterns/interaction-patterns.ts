/**
 * Interaction Pattern Interfaces
 * 
 * Reusable interfaces for common interaction patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * Common animation types
 */
export type ComponentAnimation = 'scale' | 'lift' | 'glow' | 'pulse' | 'bounce' | 'shrink' | 'fade' | 'slide' | 'none';

/**
 * Common easing functions
 */
export type AnimationEasing = 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';

/**
 * Common interaction types
 */
export type ComponentInteraction = 'click' | 'hover' | 'focus' | 'touch' | 'keyboard';

/**
 * Base interaction configuration
 */
export interface IInteractionConfig {
  /** Whether interaction is enabled */
  enabled?: boolean;
  
  /** Whether component is disabled */
  disabled?: boolean;
  
  /** Whether component is in loading state */
  isLoading?: boolean;
  
  /** Tooltip text on hover */
  tooltip?: string;
  
  /** Keyboard shortcut */
  keyboardShortcut?: string;
}

/**
 * Animation configuration for any component
 */
export interface IAnimationConfig {
  /** Animation duration in milliseconds */
  duration?: number;
  
  /** Animation easing function */
  easing?: AnimationEasing;
  
  /** Animation delay in milliseconds */
  delay?: number;
  
  /** Whether to repeat animation */
  repeat?: boolean | number;
  
  /** Scale factor for scale animations */
  scale?: number;
  
  /** Lift height in pixels for lift animations */
  liftHeight?: number;
  
  /** Glow color for glow animations */
  glowColor?: string;
  
  /** Pulse scale for pulse animations */
  pulseScale?: number;
  
  /** Bounce height in pixels for bounce animations */
  bounceHeight?: number;
  
  /** Fade opacity for fade animations */
  fadeOpacity?: number;
  
  /** Slide distance in pixels for slide animations */
  slideDistance?: number;
}

/**
 * Event handlers for any component
 */
export interface IEventHandlers {
  /** Click handler */
  onClick?: () => void;
  
  /** Double click handler */
  onDoubleClick?: () => void;
  
  /** Right click handler */
  onRightClick?: (event: MouseEvent) => void;
  
  /** Hover enter handler */
  onHoverEnter?: () => void;
  
  /** Hover leave handler */
  onHoverLeave?: () => void;
  
  /** Focus handler */
  onFocus?: () => void;
  
  /** Blur handler */
  onBlur?: () => void;
  
  /** Key down handler */
  onKeyDown?: (event: KeyboardEvent) => void;
  
  /** Key up handler */
  onKeyUp?: (event: KeyboardEvent) => void;
  
  /** Touch start handler (mobile) */
  onTouchStart?: (event: TouchEvent) => void;
  
  /** Touch end handler (mobile) */
  onTouchEnd?: (event: TouchEvent) => void;
  
  /** Touch move handler (mobile) */
  onTouchMove?: (event: TouchEvent) => void;
  
  /** Long press handler for mobile */
  onLongPress?: () => void;
  
  /** Scroll handler */
  onScroll?: (event: Event) => void;
  
  /** Resize handler */
  onResize?: (event: Event) => void;
}

/**
 * Hover interaction configuration
 */
export interface IHoverInteractionConfig extends IInteractionConfig {
  /** Hover animation type */
  hoverAnimation?: ComponentAnimation;
  
  /** Animation configuration for hover */
  hoverAnimationConfig?: IAnimationConfig;
  
  /** Whether to show tooltip on hover */
  showTooltip?: boolean;
  
  /** Tooltip position */
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
}

/**
 * Click interaction configuration
 */
export interface IClickInteractionConfig extends IInteractionConfig {
  /** Click animation type */
  clickAnimation?: ComponentAnimation;
  
  /** Animation configuration for click */
  clickAnimationConfig?: IAnimationConfig;
  
  /** Whether to prevent default click behavior */
  preventDefault?: boolean;
  
  /** Whether to stop event propagation */
  stopPropagation?: boolean;
  
  /** Debounce time in milliseconds */
  debounceMs?: number;
  
  /** Throttle time in milliseconds */
  throttleMs?: number;
}

/**
 * Touch interaction configuration
 */
export interface ITouchInteractionConfig extends IInteractionConfig {
  /** Touch animation type */
  touchAnimation?: ComponentAnimation;
  
  /** Animation configuration for touch */
  touchAnimationConfig?: IAnimationConfig;
  
  /** Long press threshold in milliseconds */
  longPressThreshold?: number;
  
  /** Swipe threshold in pixels */
  swipeThreshold?: number;
  
  /** Whether to enable swipe gestures */
  enableSwipe?: boolean;
  
  /** Swipe handler */
  onSwipe?: (direction: 'left' | 'right' | 'up' | 'down') => void;
}
