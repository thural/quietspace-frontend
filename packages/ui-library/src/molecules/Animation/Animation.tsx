/**
 * Animation Molecule Component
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
import { PureComponent } from 'react';
import { css, cx, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IAnimationProps, 
  IAnimationState,
  IAnimationConfig,
  AnimationType,
  AnimationDuration,
  AnimationEasing,
  AnimationTrigger,
  AnimationState as AnimState,
  DEFAULT_ANIMATION_PROPS,
  ANIMATION_DURATION_MAPPINGS,
  ANIMATION_EASING_MAPPINGS,
  BUILTIN_ANIMATION_PRESETS
} from './interfaces/IAnimation';

/**
 * Animation Molecule Component
 */
export class Animation extends PureComponent<IAnimationProps, IAnimationState> {
  static displayName = 'Animation';
  
  static defaultProps: Partial<IAnimationProps> = DEFAULT_ANIMATION_PROPS;

  private observerRef?: React.RefObject<HTMLDivElement>;
  private intersectionObserver?: IntersectionObserver;
  private animationTimeout?: NodeJS.Timeout;

  constructor(props: IAnimationProps) {
    super(props);

    this.observerRef = React.createRef();

    this.state = {
      animationState: this.getInitialState(props.trigger),
      isVisible: false,
      isHovered: false,
      shouldPlay: props.trigger === 'immediate',
    };
  }

  /**
   * Get initial animation state based on trigger
   */
  private getInitialState = (trigger?: AnimationTrigger): AnimState => {
    switch (trigger) {
      case 'onMount':
        return 'entering';
      case 'immediate':
        return 'entered';
      default:
        return 'idle';
    }
  };

  /**
   * Get animation configuration
   */
  private getAnimationConfig = (): IAnimationConfig => {
    const { type, duration, easing, delay, customKeyframes } = this.props;
    const { theme } = this.props;
    
    const preset = BUILTIN_ANIMATION_PRESETS[type || 'fadeIn'];
    
    // Get duration
    let animationDuration: number;
    if (typeof duration === 'number') {
      animationDuration = duration;
    } else {
      animationDuration = ANIMATION_DURATION_MAPPINGS[duration || preset.defaultDuration];
    }

    // Get easing
    let animationEasing: string;
    if (typeof easing === 'string' && easing in ANIMATION_EASING_MAPPINGS) {
      animationEasing = ANIMATION_EASING_MAPPINGS[easing as keyof typeof ANIMATION_EASING_MAPPINGS];
    } else if (typeof easing === 'string') {
      animationEasing = easing;
    } else {
      animationEasing = ANIMATION_EASING_MAPPINGS[preset.defaultEasing];
    }

    // Get keyframes
    const animationKeyframes = customKeyframes || preset.keyframes;

    return {
      name: `animation-${type || 'fadeIn'}`,
      keyframes: animationKeyframes,
      duration: animationDuration,
      easing: animationEasing,
      delay: delay || 0,
      fillMode: this.props.fillMode || 'forwards',
      direction: this.props.direction || 'normal',
    };
  };

  /**
   * Get animation styles
   */
  private getAnimationStyles = (): React.CSSProperties => {
    const { shouldPlay } = this.state;
    const { infinite, iterations, playState, respectMotionPreference } = this.props;
    
    // Respect user's motion preference
    if (respectMotionPreference && typeof window !== 'undefined') {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        return {};
      }
    }

    if (!shouldPlay) {
      return {};
    }

    const config = this.getAnimationConfig();
    const animationKeyframes = keyframes(config.keyframes);

    const iterationCount = infinite ? 'infinite' : iterations || 1;
    const animationPlayState = playState || 'running';

    return {
      animation: `${animationKeyframes} ${config.duration}ms ${config.easing} ${config.delay}ms ${iterationCount} ${config.direction} ${config.fillMode} ${animationPlayState}`,
    };
  };

  /**
   * Handle animation start
   */
  private handleAnimationStart = (): void => {
    const { onAnimationStart } = this.props;
    
    this.setState({ animationState: 'entering' });
    
    if (onAnimationStart) {
      onAnimationStart();
    }
  };

  /**
   * Handle animation end
   */
  private handleAnimationEnd = (): void => {
    const { onAnimationEnd, infinite } = this.props;
    
    if (!infinite) {
      this.setState({ animationState: 'entered' });
    }
    
    if (onAnimationEnd) {
      onAnimationEnd();
    }
  };

  /**
   * Handle animation iteration
   */
  private handleAnimationIteration = (): void => {
    const { onAnimationIteration } = this.props;
    
    if (onAnimationIteration) {
      onAnimationIteration();
    }
  };

  /**
   * Trigger animation
   */
  private triggerAnimation = (): void => {
    this.setState({ shouldPlay: true, animationState: 'entering' });
    
    // Set up animation end detection
    const config = this.getAnimationConfig();
    const totalDuration = config.duration + config.delay;
    
    this.animationTimeout = setTimeout(() => {
      this.handleAnimationEnd();
    }, totalDuration);
  };

  /**
   * Stop animation
   */
  private stopAnimation = (): void => {
    this.setState({ shouldPlay: false, animationState: 'exited' });
    
    if (this.animationTimeout) {
      clearTimeout(this.animationTimeout);
      this.animationTimeout = undefined;
    }
  };

  /**
   * Reset animation
   */
  private resetAnimation = (): void => {
    this.setState({ 
      shouldPlay: false, 
      animationState: this.getInitialState(this.props.trigger) 
    });
    
    if (this.animationTimeout) {
      clearTimeout(this.animationTimeout);
      this.animationTimeout = undefined;
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { trigger } = this.props;
    
    this.setState({ isHovered: true });
    
    if (trigger === 'onHover') {
      this.triggerAnimation();
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { trigger } = this.props;
    
    this.setState({ isHovered: false });
    
    if (trigger === 'onHover') {
      this.stopAnimation();
    }
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { trigger } = this.props;
    
    if (trigger === 'onClick') {
      this.triggerAnimation();
    }
  };

  /**
   * Handle intersection (visibility)
   */
  private handleIntersection = (entries: IntersectionObserverEntry[]): void => {
    const { trigger, visibilityThreshold } = this.props;
    const [entry] = entries;
    
    if (trigger === 'onVisible') {
      const isVisible = entry.isIntersecting && entry.intersectionRatio >= (visibilityThreshold || 0.1);
      
      this.setState({ isVisible });
      
      if (isVisible && !this.state.shouldPlay) {
        this.triggerAnimation();
      }
    }
  };

  /**
   * Set up intersection observer
   */
  private setupIntersectionObserver = (): void => {
    const { trigger } = this.props;
    
    if (trigger === 'onVisible' && this.observerRef.current) {
      this.intersectionObserver = new IntersectionObserver(
        this.handleIntersection,
        {
          threshold: this.props.visibilityThreshold || 0.1,
        }
      );
      
      this.intersectionObserver.observe(this.observerRef.current);
    }
  };

  /**
   * Clean up intersection observer
   */
  private cleanupIntersectionObserver = (): void => {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = undefined;
    }
  };

  public override componentDidMount(): void {
    const { trigger } = this.props;
    
    // Trigger animation on mount if needed
    if (trigger === 'onMount') {
      this.triggerAnimation();
    }
    
    // Set up intersection observer
    this.setupIntersectionObserver();
  }

  public override componentDidUpdate(prevProps: IAnimationProps): void {
    const { trigger } = this.props;
    
    // Handle trigger changes
    if (prevProps.trigger !== trigger) {
      this.setState({ 
        animationState: this.getInitialState(trigger),
        shouldPlay: trigger === 'immediate',
      });
      
      if (trigger === 'onMount') {
        this.triggerAnimation();
      }
      
      // Reset intersection observer
      this.cleanupIntersectionObserver();
      this.setupIntersectionObserver();
    }
  }

  public override componentWillUnmount(): void {
    // Clean up
    this.cleanupIntersectionObserver();
    
    if (this.animationTimeout) {
      clearTimeout(this.animationTimeout);
      this.animationTimeout = undefined;
    }
  }

  public override render(): React.ReactNode {
    const { children, className, testId, trigger } = this.props;
    const { shouldPlay } = this.state;
    const animationStyles = this.getAnimationStyles();

    const containerClassName = css`
      display: contents;
      
      ${trigger === 'onHover' && css`
        cursor: pointer;
      `}
      
      ${trigger === 'onClick' && css`
        cursor: pointer;
      `}
    `;

    const contentClassName = css`
      ${shouldPlay && animationStyles}
    `;

    return (
      <div
        ref={this.observerRef}
        className={cx(containerClassName, className)}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onClick={this.handleClick}
        data-testid={testId}
      >
        <div className={contentClassName}>
          {children}
        </div>
      </div>
    );
  }
}

export default Animation;
