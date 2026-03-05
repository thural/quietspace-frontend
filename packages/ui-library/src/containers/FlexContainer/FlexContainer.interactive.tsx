/**
 * Interactive FlexContainer Component
 * 
 * Revolutionary atomic component with single responsibility for interactive flex layout.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveFlexContainerProps } from './interfaces/IFlexContainer.interactive';

/**
 * Interactive FlexContainer Component State
 */
interface IInteractiveFlexContainerState extends IBaseComponentState {
  /** Current container dimensions */
  dimensions?: {
    width: number;
    height: number;
  };

  /** Current scroll position */
  scrollPosition?: {
    scrollTop: number;
    scrollLeft: number;
  };

  /** Current layout state */
  layoutState?: {
    flexDirection?: string;
    justifyContent?: string;
    alignItems?: string;
  };

  /** Resize observer ID */
  resizeObserverId?: number;

  /** Is container hovered */
  isHovered?: boolean;

  /** Is container focused */
  isFocused?: boolean;

  /** Is container dragging */
  isDragging?: boolean;
}

/**
 * Interactive FlexContainer Component - Single Responsibility: Interactive Layout Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (dimensions, scrollPosition, layoutState, resizeObserverId, isHovered, isFocused, isDragging)
 * - Has side effects (event handling, resize observation, drag and drop, layout tracking)
 * - Follows proper base class component decision logic
 */
export class InteractiveFlexContainer extends BaseClassComponent<IInteractiveFlexContainerProps, IInteractiveFlexContainerState> {
  static displayName = 'InteractiveFlexContainer';

  private containerRef = React.createRef<HTMLDivElement>();
  private resizeObserver?: ResizeObserver;

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveFlexContainerState> {
    return {
      dimensions: { width: 0, height: 0 },
      scrollPosition: { scrollTop: 0, scrollLeft: 0 },
      layoutState: {
        flexDirection: this.props.flexDirection || 'row',
        justifyContent: this.props.justifyContent || 'flex-start',
        alignItems: this.props.alignItems || 'stretch'
      },
      resizeObserverId: undefined,
      isHovered: false,
      isFocused: false,
      isDragging: false,
    };
  }

  /**
   * Setup resize observer after mount
   */
  componentDidMount(): void {
    super.componentDidMount();

    const { autoResizable = false } = this.props;

    if (autoResizable && this.containerRef.current) {
      this.setupResizeObserver();
    }
  }

  /**
   * Cleanup resize observer before unmount
   */
  componentWillUnmount(): void {
    super.componentWillUnmount();

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = undefined;
    }
  }

  /**
   * Setup resize observer for container
   */
  private setupResizeObserver = (): void => {
    if (!this.containerRef.current) return;

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        this.handleContainerResize({ width, height });
      }
    });

    this.resizeObserver.observe(this.containerRef.current);
  };

  /**
   * Handle container resize
   */
  private handleContainerResize = (dimensions: { width: number; height: number }): void => {
    const { onContainerResize, onLayoutChange } = this.props;

    this.safeSetState({ dimensions });

    // Trigger resize handler
    onContainerResize?.(dimensions);

    // Trigger layout change handler
    onLayoutChange?.({
      width: dimensions.width,
      height: dimensions.height,
      flexDirection: this.props.flexDirection,
      justifyContent: this.props.justifyContent,
      alignItems: this.props.alignItems
    });
  };

  /**
   * Handle container scroll
   */
  private handleContainerScroll = (): void => {
    if (!this.containerRef.current) return;

    const { scrollTop, scrollLeft } = this.containerRef.current;
    const { onContainerScroll } = this.props;

    const scrollPosition = { scrollTop, scrollLeft };
    this.safeSetState({ scrollPosition });

    // Trigger scroll handler
    onContainerScroll?.(scrollPosition);
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { hoverable = false } = this.props;

    if (!hoverable) return;

    this.safeSetState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { hoverable = false } = this.props;

    if (!hoverable) return;

    this.safeSetState({ isHovered: false });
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
   * Handle drag start
   */
  private handleDragStart = (event: React.DragEvent<HTMLDivElement>): void => {
    const { onDragStart, interactive = false } = this.props;

    if (!interactive) return;

    this.safeSetState({ isDragging: true });
    onDragStart?.(event);
  };

  /**
   * Handle drag end
   */
  private handleDragEnd = (event: React.DragEvent<HTMLDivElement>): void => {
    const { onDragEnd, interactive = false } = this.props;

    if (!interactive) return;

    this.safeSetState({ isDragging: false });
    onDragEnd?.(event);
  };

  /**
   * Handle drag over
   */
  private handleDragOver = (event: React.DragEvent<HTMLDivElement>): void => {
    const { onDragOver, interactive = false } = this.props;

    if (!interactive) return;

    event.preventDefault();
    onDragOver?.(event);
  };

  /**
   * Handle drop
   */
  private handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
    const { onDrop, interactive = false } = this.props;

    if (!interactive) return;

    event.preventDefault();
    onDrop?.(event);
  };

  /**
   * Generate flex styles
   */
  private generateFlexStyles = (props: IInteractiveFlexContainerProps): React.CSSProperties => {
    const {
      flexDirection = 'row',
      flexWrap = 'nowrap',
      justifyContent = 'flex-start',
      alignItems = 'stretch',
      alignContent = 'stretch',
      gap,
      rowGap,
      columnGap,
      flexGrow = 0,
      flexShrink = 1,
      flexBasis = 'auto',
      alignSelf = 'auto',
      order = 0
    } = props;

    return {
      display: 'flex',
      flexDirection,
      flexWrap,
      justifyContent,
      alignItems,
      alignContent,
      gap: gap || rowGap || columnGap,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order
    };
  };

  /**
   * Generate responsive styles
   */
  private generateResponsiveStyles = (responsive?: IInteractiveFlexContainerProps['responsive']): React.CSSProperties => {
    if (!responsive) return {};

    const styles: React.CSSProperties = {};

    Object.entries(responsive).forEach(([breakpoint, props]) => {
      if (props) {
        const flexStyles = this.generateFlexStyles(props as any);
        // In a real implementation, you'd use CSS-in-JS media queries
        Object.assign(styles, flexStyles);
      }
    });

    return styles;
  };

  /**
   * Render interactive flex container content following base class component patterns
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
      onLayoutChange,
      onContainerResize,
      onContainerScroll,
      onDragStart,
      onDragEnd,
      onDragOver,
      onDrop,
      interactive = false,
      hoverable = false,
      clickable = true,
      focusable = false,
      keyboardNavigable = false,
      accessible = false,
      showTooltip = false,
      containerTooltip,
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
      showEmpty = false,
      emptyText = 'No content',
      bordered = false,
      rounded = false,
      shadowed = false,
      accessibilityLabel,
      accessibilityDescription,
      responsive
    } = this.props;

    const {
      isHovered = false,
      isFocused = false,
      isDragging = false
    } = this.state;

    // Build container classes based on props and state
    const containerClasses = [
      'flex-container',
      interactive && 'flex-container-interactive',
      hoverable && 'flex-container-hoverable',
      clickable && 'flex-container-clickable',
      focusable && 'flex-container-focusable',
      keyboardNavigable && 'flex-container-keyboard-navigable',
      accessible && 'flex-container-accessible',
      animated && 'flex-container-animated',
      autoResizable && 'flex-container-auto-resizable',
      scrollable && 'flex-container-scrollable',
      bordered && 'flex-container-bordered',
      rounded && 'flex-container-rounded',
      shadowed && 'flex-container-shadowed',
      isHovered && 'flex-container-hovered',
      isFocused && 'flex-container-focused',
      isDragging && 'flex-container-dragging',
      showLoading && 'flex-container-loading',
      showError && 'flex-container-error',
      showEmpty && 'flex-container-empty',
      className
    ].filter(Boolean).join(' ');

    // Generate flex styles
    const flexStyles = this.generateFlexStyles(this.props);
    const responsiveStyles = this.generateResponsiveStyles(responsive);

    // Container styles
    const containerStyle: React.CSSProperties = {
      ...flexStyles,
      ...responsiveStyles,
      ...style,
      overflow: scrollable ? 'auto' : 'visible',
      scrollBehavior: scrollBehavior as any,
      transition: animated ? `all ${animationDuration}ms ${animationEasing}` : undefined
    };

    return (
      <div
        data-testid={testId || 'interactive-flex-container'}
        className={containerClasses}
        style={containerStyle}
        ref={this.containerRef}
        id={id}
        onClick={onClick}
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
        onScroll={this.handleContainerScroll}
        draggable={interactive}
        onDragStart={this.handleDragStart}
        onDragEnd={this.handleDragEnd}
        onDragOver={this.handleDragOver}
        onDrop={this.handleDrop}
        aria-label={accessibilityLabel}
        aria-describedby={accessibilityDescription}
        role={accessible ? 'region' : undefined}
        {...this.getAriaProps()}
      >
        {showLoading && (
          <div className="flex-container-loading-overlay">
            <span className="flex-container-loading-text">{loadingText}</span>
          </div>
        )}

        {showError && (
          <div className="flex-container-error-overlay">
            <span className="flex-container-error-text">{errorText}</span>
          </div>
        )}

        {showEmpty && !children && (
          <div className="flex-container-empty-overlay">
            <span className="flex-container-empty-text">{emptyText}</span>
          </div>
        )}

        {showTooltip && containerTooltip && (
          <div className={`flex-container-tooltip flex-container-tooltip-${tooltipPosition}`}>
            {containerTooltip}
          </div>
        )}

        {showPopover && popover && (
          <div className="flex-container-popover">
            {popover}
          </div>
        )}

        <div className="flex-container-content">
          {children}
        </div>
      </div>
    );
  }
}

export default InteractiveFlexContainer;
