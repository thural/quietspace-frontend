/**
 * Interactive Divider Component
 * 
 * Revolutionary atomic component with single responsibility for interactive visual separation.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveDividerProps } from './interfaces/IDivider.interactive';

/**
 * Interactive Divider Component State
 */
interface IInteractiveDividerState extends IBaseComponentState {
  /** Current divider dimensions */
  dimensions?: {
    width: number;
    height: number;
  };

  /** Resize observer ID */
  resizeObserverId?: number;

  /** Is divider hovered */
  isHovered?: boolean;

  /** Is divider focused */
  isFocused?: boolean;

  /** Is divider visible */
  isVisible?: boolean;

  /** Intersection observer ID */
  intersectionObserverId?: number;
}

/**
 * Interactive Divider Component - Single Responsibility: Interactive Visual Separation
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (dimensions, resizeObserverId, isHovered, isFocused, isVisible, intersectionObserverId)
 * - Has side effects (event handling, resize observation, visibility tracking, intersection observation)
 * - Follows proper base class component decision logic
 */
export class InteractiveDivider extends BaseClassComponent<IInteractiveDividerProps, IInteractiveDividerState> {
  static displayName = 'InteractiveDivider';

  private dividerRef = React.createRef<HTMLDivElement>();
  private resizeObserver?: ResizeObserver;
  private intersectionObserver?: IntersectionObserver;

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveDividerState> {
    return {
      dimensions: { width: 0, height: 0 },
      resizeObserverId: undefined,
      isHovered: false,
      isFocused: false,
      isVisible: true,
      intersectionObserverId: undefined,
    };
  }

  /**
   * Setup observers after mount
   */
  componentDidMount(): void {
    super.componentDidMount();

    const { autoResizable = false } = this.props;

    if (autoResizable && this.dividerRef.current) {
      this.setupResizeObserver();
    }

    this.setupIntersectionObserver();
  }

  /**
   * Cleanup observers before unmount
   */
  componentWillUnmount(): void {
    super.componentWillUnmount();

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = undefined;
    }

    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = undefined;
    }
  }

  /**
   * Setup resize observer for divider
   */
  private setupResizeObserver = (): void => {
    if (!this.dividerRef.current) return;

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        this.handleDividerResize({ width, height });
      }
    });

    this.resizeObserver.observe(this.dividerRef.current);
  };

  /**
   * Setup intersection observer for visibility tracking
   */
  private setupIntersectionObserver = (): void => {
    if (!this.dividerRef.current) return;

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          this.handleVisibilityChange(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    this.intersectionObserver.observe(this.dividerRef.current);
  };

  /**
   * Handle divider resize
   */
  private handleDividerResize = (dimensions: { width: number; height: number }): void => {
    const { onDividerResize } = this.props;

    this.safeSetState({ dimensions });
    onDividerResize?.(dimensions);
  };

  /**
   * Handle visibility change
   */
  private handleVisibilityChange = (isVisible: boolean): void => {
    const { onVisibilityChange } = this.props;

    this.safeSetState({ isVisible });
    onVisibilityChange?.(isVisible);
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { hoverable = false, onDividerHover } = this.props;

    if (!hoverable) return;

    this.safeSetState({ isHovered: true });
    onDividerHover?.(event);
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { hoverable = false, onDividerLeave } = this.props;

    if (!hoverable) return;

    this.safeSetState({ isHovered: false });
    onDividerLeave?.(event);
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { focusable = false, onFocus } = this.props;

    if (!focusable) return;

    this.safeSetState({ isFocused: true });
    onFocus?.(event);
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { focusable = false, onBlur } = this.props;

    if (!focusable) return;

    this.safeSetState({ isFocused: false });
    onBlur?.(event);
  };

  /**
   * Handle divider click
   */
  private handleDividerClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { onDividerClick, onClick } = this.props;

    // Trigger specific divider click handler
    onDividerClick?.(event);

    // Trigger general click handler
    onClick?.(event);
  };

  /**
   * Generate divider styles
   */
  private generateDividerStyles = (props: IInteractiveDividerProps): React.CSSProperties => {
    const {
      dividerOrientation = 'horizontal',
      dividerVariant = 'solid',
      dividerThickness = 'medium',
      color,
      margin,
      padding,
      textPosition = 'center',
      fullWidth = false
    } = props;

    // Get thickness value
    const getThickness = (thickness: string): string => {
      const thicknessMap = {
        thin: '1px',
        medium: '2px',
        thick: '3px'
      };
      return thicknessMap[thickness as keyof typeof thicknessMap] || '2px';
    };

    const thickness = getThickness(dividerThickness);

    // Base styles
    const baseStyles: React.CSSProperties = {
      borderWidth: thickness,
      borderStyle: dividerVariant,
      borderColor: color || 'currentColor',
      margin: margin || 0,
      padding: padding || 0
    };

    // Orientation-specific styles
    if (dividerOrientation === 'horizontal') {
      return {
        ...baseStyles,
        width: fullWidth ? '100%' : 'auto',
        height: 0,
        borderTopWidth: thickness,
        borderRightWidth: 0,
        borderBottomWidth: 0,
        borderLeftWidth: 0
      };
    } else {
      return {
        ...baseStyles,
        width: 0,
        height: 'auto',
        borderTopWidth: 0,
        borderRightWidth: thickness,
        borderBottomWidth: 0,
        borderLeftWidth: 0
      };
    }
  };

  /**
   * Render divider content (text or icon)
   */
  private renderDividerContent = (): ReactNode => {
    const { children, textPosition = 'center' } = this.props;

    if (!children) return null;

    const contentStyles: React.CSSProperties = {
      position: 'absolute',
      backgroundColor: 'white', // Assuming white background for text
      padding: '0 8px',
      fontSize: '12px',
      color: 'inherit'
    };

    // Position based on orientation and text position
    if (this.props.dividerOrientation === 'horizontal') {
      const horizontalPositions = {
        left: { left: '0', top: '50%', transform: 'translateY(-50%)' },
        center: { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' },
        right: { right: '0', top: '50%', transform: 'translateY(-50%)' }
      };

      return (
        <span style={{ ...contentStyles, ...horizontalPositions[textPosition] }}>
          {children}
        </span>
      );
    } else {
      const verticalPositions = {
        left: { left: '50%', top: '0', transform: 'translateX(-50%)' },
        center: { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' },
        right: { left: '50%', bottom: '0', transform: 'translateX(-50%)' }
      };

      return (
        <span style={{ ...contentStyles, ...verticalPositions[textPosition] }}>
          {children}
        </span>
      );
    }
  };

  /**
   * Render interactive divider content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      children,
      className,
      testId,
      style,
      id,
      theme,
      onClick,
      onDoubleClick,
      onRightClick,
      onKeyDown,
      onKeyUp,
      onTouchStart,
      onTouchEnd,
      onTouchMove,
      onLongPress,
      onScroll,
      onResize,
      onDividerClick,
      onDividerHover,
      onDividerLeave,
      onDividerResize,
      onVisibilityChange,
      interactive = false,
      hoverable = false,
      clickable = true,
      focusable = false,
      keyboardNavigable = false,
      accessible = false,
      showTooltip = false,
      dividerTooltip,
      tooltipPosition = 'top',
      showPopover = false,
      popover,
      popoverTrigger = 'hover',
      animated = false,
      animationDuration = 300,
      animationEasing = 'ease-in-out',
      autoResizable = false,
      scrollable = false,
      scrollBehavior = 'auto',
      showLoading = false,
      loadingText = 'Loading...',
      showError = false,
      errorText = 'Error',
      bordered = false,
      rounded = false,
      shadowed = false,
      accessibilityLabel,
      accessibilityDescription
    } = this.props;

    const {
      isHovered = false,
      isFocused = false,
      isVisible = true
    } = this.state;

    // Build divider classes based on props and state
    const dividerClasses = [
      'divider',
      interactive && 'divider-interactive',
      hoverable && 'divider-hoverable',
      clickable && 'divider-clickable',
      focusable && 'divider-focusable',
      keyboardNavigable && 'divider-keyboard-navigable',
      accessible && 'divider-accessible',
      animated && 'divider-animated',
      autoResizable && 'divider-auto-resizable',
      scrollable && 'divider-scrollable',
      bordered && 'divider-bordered',
      rounded && 'divider-rounded',
      shadowed && 'divider-shadowed',
      isHovered && 'divider-hovered',
      isFocused && 'divider-focused',
      !isVisible && 'divider-hidden',
      showLoading && 'divider-loading',
      showError && 'divider-error',
      className
    ].filter(Boolean).join(' ');

    // Generate divider styles
    const dividerStyles = this.generateDividerStyles(this.props);

    // Divider styles
    const containerStyle: React.CSSProperties = {
      ...dividerStyles,
      ...style,
      position: children ? 'relative' : 'static',
      overflow: scrollable ? 'auto' : 'visible',
      scrollBehavior: scrollBehavior as any,
      transition: animated ? `all ${animationDuration}ms ${animationEasing}` : undefined
    };

    return (
      <div
        data-testid={testId || 'interactive-divider'}
        className={dividerClasses}
        style={containerStyle}
        ref={this.dividerRef}
        id={id}
        onClick={this.handleDividerClick}
        onDoubleClick={onDoubleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchMove={onTouchMove}
        onScroll={onScroll as any}
        draggable={interactive}
        aria-label={accessibilityLabel}
        aria-describedby={accessibilityDescription}
        role={accessible ? 'separator' : undefined}
        aria-orientation={this.props.dividerOrientation}
        {...this.getAriaProps()}
      >
        {showLoading && (
          <div className="divider-loading-overlay">
            <span className="divider-loading-text">{loadingText}</span>
          </div>
        )}

        {showError && (
          <div className="divider-error-overlay">
            <span className="divider-error-text">{errorText}</span>
          </div>
        )}

        {showTooltip && dividerTooltip && (
          <div className={`divider-tooltip divider-tooltip-${tooltipPosition}`}>
            {dividerTooltip}
          </div>
        )}

        {showPopover && popover && (
          <div className="divider-popover">
            {popover}
          </div>
        )}

        {this.renderDividerContent()}
      </div>
    );
  }
}

export default InteractiveDivider;
