/**
 * Interactive Tooltip Component
 * 
 * Revolutionary atomic component with single responsibility for interactive tooltip display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveTooltipProps } from './interfaces/ITooltip.interactive';

/**
 * Interactive Tooltip Component State
 */
interface IInteractiveTooltipState extends IBaseComponentState {
    /** Whether tooltip is visible */
    visible?: boolean;
    
    /** Tooltip position */
    position?: { top: number; left: number };
    
    /** Whether tooltip is being hovered */
    hovered?: boolean;
    
    /** Whether tooltip is focused */
    focused?: boolean;
    
    /** Show timeout ID */
    showTimeoutId?: number;
    
    /** Hide timeout ID */
    hideTimeoutId?: number;
}

/**
 * Interactive Tooltip Component - Single Responsibility: Interactive Tooltip Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (visible, position, hovered, focused, showTimeoutId, hideTimeoutId)
 * - Has side effects (event handling, positioning, visibility management)
 * - Follows proper base class component decision logic
 */
export class InteractiveTooltip extends BaseClassComponent<IInteractiveTooltipProps, IInteractiveTooltipState> {
  static displayName = 'InteractiveTooltip';

  private tooltipRef = React.createRef<HTMLDivElement>();
  private triggerRef = React.createRef<HTMLDivElement>();

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveTooltipState> {
    return {
      visible: this.props.open || this.props.defaultOpen || false,
      position: { top: 0, left: 0 },
      hovered: false,
      focused: false,
      showTimeoutId: undefined,
      hideTimeoutId: undefined,
    };
  }

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent) => {
    const { trigger = 'hover', disabled = false, mouseEnterDelay = 100 } = this.props;
    
    if (disabled || trigger !== 'hover') return;

    this.clearTimeouts();
    this.safeSetState({ hovered: true });

    const timeoutId = window.setTimeout(() => {
      this.showTooltip();
    }, mouseEnterDelay);

    this.safeSetState({ showTimeoutId: timeoutId });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent) => {
    const { trigger = 'hover', disabled = false, mouseLeaveDelay = 100, preserveTooltipOnHover = false } = this.props;
    
    if (disabled || trigger !== 'hover' || preserveTooltipOnHover) return;

    this.clearTimeouts();
    this.safeSetState({ hovered: false });

    const timeoutId = window.setTimeout(() => {
      this.hideTooltip();
    }, mouseLeaveDelay);

    this.safeSetState({ hideTimeoutId: timeoutId });
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent) => {
    const { trigger = 'hover', disabled = false } = this.props;
    
    if (disabled || trigger !== 'focus') return;

    this.safeSetState({ focused: true });
    this.showTooltip();
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent) => {
    const { trigger = 'hover', disabled = false } = this.props;
    
    if (disabled || trigger !== 'focus') return;

    this.safeSetState({ focused: false });
    this.hideTooltip();
  };

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent) => {
    const { trigger = 'click', disabled = false, preserveTooltipOnClick = false } = this.props;
    
    if (disabled || trigger !== 'click') return;

    event.preventDefault();
    event.stopPropagation();

    const { visible = false } = this.state;
    
    if (visible && !preserveTooltipOnClick) {
      this.hideTooltip();
    } else {
      this.showTooltip();
    }
  };

  /**
   * Handle context menu
   */
  private handleContextMenu = (event: React.MouseEvent) => {
    const { trigger = 'context-menu', disabled = false } = this.props;
    
    if (disabled || trigger !== 'context-menu') return;

    event.preventDefault();
    this.showTooltip();
  };

  /**
   * Show tooltip
   */
  private showTooltip = () => {
    const { onShow, onVisibleChange, showDelay = 0 } = this.props;

    this.clearTimeouts();

    const timeoutId = window.setTimeout(() => {
      this.safeSetState({ visible: true });
      this.updatePosition();
      onShow?.();
      onVisibleChange?.(true);
    }, showDelay);

    this.safeSetState({ showTimeoutId: timeoutId });
  };

  /**
   * Hide tooltip
   */
  private hideTooltip = () => {
    const { onHide, onVisibleChange, hideDelay = 0, destroyOnClose = false } = this.props;

    this.clearTimeouts();

    const timeoutId = window.setTimeout(() => {
      this.safeSetState({ visible: false });
      onHide?.();
      onVisibleChange?.(false);
      
      if (destroyOnClose) {
        // Component will be unmounted by parent
      }
    }, hideDelay);

    this.safeSetState({ hideTimeoutId: timeoutId });
  };

  /**
   * Update tooltip position
   */
  private updatePosition = () => {
    if (!this.triggerRef.current || !this.tooltipRef.current) return;

    const triggerRect = this.triggerRef.current.getBoundingClientRect();
    const tooltipRect = this.tooltipRef.current.getBoundingClientRect();
    
    const { placement = 'top', offset = [0, 0], onPositionChange } = this.props;
    const [xOffset, yOffset] = offset;

    let position = { top: 0, left: 0 };

    switch (placement) {
      case 'top':
        position = {
          top: triggerRect.top - tooltipRect.height + yOffset,
          left: triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2 + xOffset
        };
        break;
      case 'bottom':
        position = {
          top: triggerRect.bottom + yOffset,
          left: triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2 + xOffset
        };
        break;
      case 'left':
        position = {
          top: triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2 + yOffset,
          left: triggerRect.left - tooltipRect.width + xOffset
        };
        break;
      case 'right':
        position = {
          top: triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2 + yOffset,
          left: triggerRect.right + xOffset
        };
        break;
      // Add more placement cases as needed
    }

    this.safeSetState({ position });
    onPositionChange?.(position);
  };

  /**
   * Clear all timeouts
   */
  private clearTimeouts = () => {
    const { showTimeoutId, hideTimeoutId } = this.state;

    if (showTimeoutId) {
      clearTimeout(showTimeoutId);
    }
    if (hideTimeoutId) {
      clearTimeout(hideTimeoutId);
    }

    this.safeSetState({ showTimeoutId: undefined, hideTimeoutId: undefined });
  };

  /**
   * Get tooltip positioning styles
   */
  private getPositionStyles = (): React.CSSProperties => {
    const { position = { top: 0, left: 0 } } = this.state;
    const { placement = 'top', alignCenter = false, offset = [0, 0] } = this.props;
    
    const baseStyles: React.CSSProperties = {
      position: 'absolute',
      zIndex: this.props.zIndex || 1000,
      top: position.top,
      left: position.left
    };

    if (alignCenter) {
      if (placement === 'top' || placement === 'bottom') {
        baseStyles.transform = 'translateX(-50%)';
      } else {
        baseStyles.transform = 'translateY(-50%)';
      }
    }

    return baseStyles;
  };

  /**
   * Render tooltip arrow
   */
  private renderArrow = (): ReactNode => {
    const { arrow = true, placement = 'top' } = this.props;
    
    if (!arrow) return null;

    const arrowClasses = [
      'tooltip-arrow',
      `tooltip-arrow-${placement}`
    ].filter(Boolean).join(' ');

    return (
      <div className={arrowClasses}>
        <div className="tooltip-arrow-inner" />
      </div>
    );
  };

  /**
   * Render tooltip content
   */
  private renderTooltipContent = (): ReactNode => {
    const { title, size = 'md', variant = 'default', maxWidth, minWidth, maxHeight, minHeight, wrap = true } = this.props;

    const contentClasses = [
      'tooltip-content',
      `tooltip-${size}`,
      `tooltip-${variant}`,
      wrap && 'tooltip-wrap'
    ].filter(Boolean).join(' ');

    const contentStyle: React.CSSProperties = {
      maxWidth: maxWidth,
      minWidth: minWidth,
      maxHeight: maxHeight,
      minHeight: minHeight
    };

    return (
      <div className={contentClasses} style={contentStyle}>
        {title}
      </div>
    );
  };

  /**
   * Render tooltip popup
   */
  private renderPopup = (): ReactNode => {
    const { visible = false } = this.state;
    const { destroyTooltipOnHide = false, forceRender = false } = this.props;

    if (!visible && !forceRender && destroyTooltipOnHide) return null;

    const popupClasses = [
      'tooltip-popup',
      `tooltip-${this.props.placement || 'top'}`
    ].filter(Boolean).join(' ');

    return (
      <div 
        ref={this.tooltipRef}
        className={popupClasses} 
        style={this.getPositionStyles()}
      >
        {this.renderArrow()}
        {this.renderTooltipContent()}
      </div>
    );
  };

  /**
   * Render interactive tooltip content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { visible = false } = this.state;
    const { 
      children, 
      placement = 'top',
      variant = 'default',
      size = 'md',
      trigger = 'hover',
      disabled = false,
      className,
      testId,
      style
    } = this.props;

    // Build tooltip classes based on props
    const tooltipClasses = [
      'tooltip',
      `tooltip-${placement}`,
      `tooltip-${variant}`,
      `tooltip-${size}`,
      visible && 'tooltip-visible',
      disabled && 'tooltip-disabled',
      className
    ].filter(Boolean).join(' ');

    // Tooltip container styles
    const containerStyle: React.CSSProperties = {
      position: 'relative',
      display: 'inline-block',
      ...style
    };

    // Event handlers based on trigger type
    const eventHandlers: React.HTMLAttributes<HTMLDivElement> = {};

    if (trigger === 'hover') {
      eventHandlers.onMouseEnter = this.handleMouseEnter;
      eventHandlers.onMouseLeave = this.handleMouseLeave;
    }

    if (trigger === 'focus') {
      eventHandlers.onFocus = this.handleFocus;
      eventHandlers.onBlur = this.handleBlur;
    }

    if (trigger === 'click') {
      eventHandlers.onClick = this.handleClick;
    }

    if (trigger === 'context-menu') {
      eventHandlers.onContextMenu = this.handleContextMenu;
    }

    return (
      <div 
        data-testid={testId || 'interactive-tooltip'} 
        className={tooltipClasses}
        style={containerStyle}
        ref={this.triggerRef}
        {...eventHandlers}
        {...this.getAriaProps()}
      >
        {children}
        {this.renderPopup()}
      </div>
    );
  }

  /**
   * Cleanup timeouts on unmount
   */
  componentWillUnmount() {
    this.clearTimeouts();
    super.componentWillUnmount();
  }
}

export default InteractiveTooltip;
