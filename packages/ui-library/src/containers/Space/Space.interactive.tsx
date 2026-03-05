/**
 * Interactive Space Component
 * 
 * Revolutionary atomic component with single responsibility for interactive spacing.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveSpaceProps } from './interfaces/ISpace.interactive';

/**
 * Interactive Space Component State
 */
interface IInteractiveSpaceState extends IBaseComponentState {
  /** Current space dimensions */
  dimensions?: {
    width: number;
    height: number;
  };

  /** Current layout state */
  layoutState?: {
    itemCount: number;
    direction: string;
    wrapped: boolean;
  };

  /** Resize observer ID */
  resizeObserverId?: number;

  /** Hovered item index */
  hoveredItemIndex?: number | null;

  /** Is space hovered */
  isHovered?: boolean;

  /** Is space focused */
  isFocused?: boolean;

  /** Is space dragging */
  isDragging?: boolean;
}

/**
 * Interactive Space Component - Single Responsibility: Interactive Spacing Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (dimensions, layoutState, resizeObserverId, hoveredItemIndex, isHovered, isFocused, isDragging)
 * - Has side effects (event handling, resize observation, layout tracking, item hover)
 * - Follows proper base class component decision logic
 */
export class InteractiveSpace extends BaseClassComponent<IInteractiveSpaceProps, IInteractiveSpaceState> {
  static displayName = 'InteractiveSpace';

  private spaceRef = React.createRef<HTMLDivElement>();
  private resizeObserver?: ResizeObserver;

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveSpaceState> {
    const { children } = this.props;
    const itemCount = React.Children.count(children);

    return {
      dimensions: { width: 0, height: 0 },
      layoutState: {
        itemCount,
        direction: this.props.spaceDirection || 'horizontal',
        wrapped: this.props.wrap || false
      },
      resizeObserverId: undefined,
      hoveredItemIndex: null,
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

    if (autoResizable && this.spaceRef.current) {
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
   * Setup resize observer for space
   */
  private setupResizeObserver = (): void => {
    if (!this.spaceRef.current) return;

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        this.handleSpaceResize({ width, height });
      }
    });

    this.resizeObserver.observe(this.spaceRef.current);
  };

  /**
   * Handle space resize
   */
  private handleSpaceResize = (dimensions: { width: number; height: number }): void => {
    const { onSpaceResize, onLayoutChange } = this.props;

    this.safeSetState({ dimensions });

    // Trigger resize handler
    onSpaceResize?.(dimensions);

    // Trigger layout change handler
    const { layoutState } = this.state;
    if (layoutState) {
      onLayoutChange?.({
        itemCount: layoutState.itemCount,
        direction: layoutState.direction,
        wrapped: layoutState.wrapped
      });
    }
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

    this.safeSetState({ isHovered: false, hoveredItemIndex: null });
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
   * Handle item hover
   */
  private handleItemHover = (item: ReactNode, index: number): void => {
    const { hoverable = false, onItemHover } = this.props;

    if (!hoverable) return;

    this.safeSetState({ hoveredItemIndex: index });
    onItemHover?.(item, index);
  };

  /**
   * Handle item leave
   */
  private handleItemLeave = (): void => {
    const { hoverable = false, onItemLeave } = this.props;

    if (!hoverable) return;

    this.safeSetState({ hoveredItemIndex: null });
  };

  /**
   * Generate space styles
   */
  private generateSpaceStyles = (props: IInteractiveSpaceProps): React.CSSProperties => {
    const {
      spaceDirection = 'horizontal',
      spaceSize = 'md',
      spaceSizeCustom,
      spaceAlignment = 'center',
      wrap = false,
      split = false
    } = props;

    // Get space size value
    const getSpaceSize = (size: string | number | undefined): string => {
      if (typeof size === 'number') return `${size}px`;
      if (typeof size === 'string') return size;

      // Default size mappings
      const sizeMap = {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px'
      };

      return size && size in sizeMap ? sizeMap[size as keyof typeof sizeMap] : '16px';
    };

    const gap = spaceSizeCustom || getSpaceSize(spaceSize);

    // Generate flex styles based on direction
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      gap
    };

    // Direction-specific styles
    switch (spaceDirection) {
      case 'horizontal':
        return {
          ...baseStyles,
          flexDirection: 'row',
          alignItems: spaceAlignment === 'stretch' ? 'stretch' :
            spaceAlignment === 'baseline' ? 'baseline' :
              `flex-${spaceAlignment}`,
          flexWrap: wrap ? 'wrap' : 'nowrap'
        };
      case 'vertical':
        return {
          ...baseStyles,
          flexDirection: 'column',
          justifyContent: spaceAlignment === 'stretch' ? 'stretch' :
            spaceAlignment === 'baseline' ? 'flex-start' :
              spaceAlignment,
          flexWrap: wrap ? 'wrap' : 'nowrap'
        };
      case 'both':
        return {
          ...baseStyles,
          flexDirection: 'row',
          flexWrap: wrap ? 'wrap' : 'nowrap',
          alignItems: spaceAlignment === 'stretch' ? 'stretch' :
            spaceAlignment === 'baseline' ? 'baseline' :
              `flex-${spaceAlignment}`,
          justifyContent: spaceAlignment === 'stretch' ? 'stretch' :
            spaceAlignment === 'baseline' ? 'flex-start' :
              spaceAlignment
        };
      default:
        return baseStyles;
    }
  };

  /**
   * Generate responsive styles
   */
  private generateResponsiveStyles = (responsive?: IInteractiveSpaceProps['responsive']): React.CSSProperties => {
    if (!responsive) return {};

    const styles: React.CSSProperties = {};

    Object.entries(responsive).forEach(([breakpoint, props]) => {
      if (props) {
        const spaceStyles = this.generateSpaceStyles(props as any);
        // In a real implementation, you'd use CSS-in-JS media queries
        Object.assign(styles, spaceStyles);
      }
    });

    return styles;
  };

  /**
   * Render space items with dividers
   */
  private renderSpaceItems = (): ReactNode => {
    const { children, split = false, divider } = this.props;
    const { hoveredItemIndex } = this.state;

    const items = React.Children.toArray(children);

    return items.map((item, index) => {
      const isHovered = index === hoveredItemIndex;
      const itemClasses = [
        'space-item',
        isHovered && 'space-item-hovered'
      ].filter(Boolean).join(' ');

      const itemElement = (
        <div
          key={index}
          className={itemClasses}
          onMouseEnter={() => this.handleItemHover(item, index)}
          onMouseLeave={this.handleItemLeave}
        >
          {item}
        </div>
      );

      // Add divider if split is enabled and not last item
      if (split && index < items.length - 1) {
        return (
          <React.Fragment key={index}>
            {itemElement}
            {divider && <div className="space-divider">{divider}</div>}
          </React.Fragment>
        );
      }

      return itemElement;
    });
  };

  /**
   * Render interactive space content following base class component patterns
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
      onSpaceChange,
      onItemHover,
      onItemLeave,
      onSpaceResize,
      onLayoutChange,
      interactive = false,
      hoverable = false,
      clickable = true,
      focusable = false,
      keyboardNavigable = false,
      accessible = false,
      showTooltip = false,
      spaceTooltip,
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

    // Build space classes based on props and state
    const spaceClasses = [
      'space',
      interactive && 'space-interactive',
      hoverable && 'space-hoverable',
      clickable && 'space-clickable',
      focusable && 'space-focusable',
      keyboardNavigable && 'space-keyboard-navigable',
      accessible && 'space-accessible',
      animated && 'space-animated',
      autoResizable && 'space-auto-resizable',
      scrollable && 'space-scrollable',
      bordered && 'space-bordered',
      rounded && 'space-rounded',
      shadowed && 'space-shadowed',
      isHovered && 'space-hovered',
      isFocused && 'space-focused',
      isDragging && 'space-dragging',
      showLoading && 'space-loading',
      showError && 'space-error',
      showEmpty && 'space-empty',
      className
    ].filter(Boolean).join(' ');

    // Generate space styles
    const spaceStyles = this.generateSpaceStyles(this.props);
    const responsiveStyles = this.generateResponsiveStyles(responsive);

    // Space styles
    const containerStyle: React.CSSProperties = {
      ...spaceStyles,
      ...responsiveStyles,
      ...style,
      overflow: scrollable ? 'auto' : 'visible',
      scrollBehavior: scrollBehavior as any,
      transition: animated ? `all ${animationDuration}ms ${animationEasing}` : undefined
    };

    return (
      <div
        data-testid={testId || 'interactive-space'}
        className={spaceClasses}
        style={containerStyle}
        ref={this.spaceRef}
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
        onScroll={onScroll}
        draggable={interactive}
        aria-label={accessibilityLabel}
        aria-describedby={accessibilityDescription}
        role={accessible ? 'region' : undefined}
        {...this.getAriaProps()}
      >
        {showLoading && (
          <div className="space-loading-overlay">
            <span className="space-loading-text">{loadingText}</span>
          </div>
        )}

        {showError && (
          <div className="space-error-overlay">
            <span className="space-error-text">{errorText}</span>
          </div>
        )}

        {showEmpty && !children && (
          <div className="space-empty-overlay">
            <span className="space-empty-text">{emptyText}</span>
          </div>
        )}

        {showTooltip && spaceTooltip && (
          <div className={`space-tooltip space-tooltip-${tooltipPosition}`}>
            {spaceTooltip}
          </div>
        )}

        {showPopover && popover && (
          <div className="space-popover">
            {popover}
          </div>
        )}

        <div className="space-content">
          {this.renderSpaceItems()}
        </div>
      </div>
    );
  }
}

export default InteractiveSpace;
