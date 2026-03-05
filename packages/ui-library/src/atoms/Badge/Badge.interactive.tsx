/**
 * Interactive Badge Component
 * 
 * Revolutionary atomic component with single responsibility for interactive badge display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveBadgeProps } from './interfaces/IBadge.interactive';

/**
 * Interactive Badge Component State
 */
interface IInteractiveBadgeState extends IBaseComponentState {
    /** Hover state for visual feedback */
    isHovered?: boolean;
    
    /** Active/clicked state for visual feedback */
    isActive?: boolean;
    
    /** Focus state for visual feedback */
    isFocused?: boolean;
}

/**
 * Interactive Badge Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isHovered, isActive, isFocused)
 * - Has side effects (event handling, debouncing)
 * - Follows proper base class component decision logic
 */
export class InteractiveBadge extends BaseClassComponent<IInteractiveBadgeProps, IInteractiveBadgeState> {
  static displayName = 'InteractiveBadge';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveBadgeState> {
    return {
      isHovered: false,
      isActive: false,
      isFocused: false,
    };
  }

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (this.props.hoverable) {
      this.safeSetState({ isHovered: true });
    }
    this.props.onMouseEnter?.(event);
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (this.props.hoverable) {
      this.safeSetState({ isHovered: false });
    }
    this.props.onMouseLeave?.(event);
  };

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (this.props.clickable) {
      this.safeSetState({ isActive: true });
    }
  };

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (this.props.clickable) {
      this.safeSetState({ isActive: false });
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLSpanElement>) => {
    this.safeSetState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLSpanElement>) => {
    this.safeSetState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handle click event with debouncing if configured
   */
  private handleClick = (event: React.MouseEvent<HTMLSpanElement>) => {
    const { clickable, onClick, debounceMs } = this.props;
    
    if (!clickable) return;

    if (debounceMs && this._clickTimeout) return;

    onClick?.(event);

    if (debounceMs) {
      this._clickTimeout = setTimeout(() => {
        this._clickTimeout = null;
      }, debounceMs);
    }
  };

  private _clickTimeout: NodeJS.Timeout | null = null;

  /**
   * Cleanup timeout on unmount
   */
  protected onUnmount(): void {
    if (this._clickTimeout) {
      clearTimeout(this._clickTimeout);
      this._clickTimeout = null;
    }
  }

  /**
   * Format count display (e.g., 99+ for large numbers)
   */
  private formatCount = (count: number, maxCount: number = 99): string => {
    if (count > maxCount) {
      return `${maxCount}+`;
    }
    return count.toString();
  };

  /**
   * Render interactive badge content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      badgeVariant = 'default',
      badgeSize = 'md',
      count,
      maxCount = 99,
      showZero = false,
      dot = false,
      position,
      color,
      backgroundColor,
      absolute = false,
      bordered = false,
      clickable = false,
      hoverable = false,
      selectable = false,
      selected = false,
      className,
      testId
    } = this.props;

    const { isHovered, isActive, isFocused } = this.state;

    // Build badge classes based on props and state
    const badgeClasses = [
      'badge',
      `badge-${badgeVariant}`,
      `badge-${badgeSize}`,
      absolute && 'badge-absolute',
      bordered && 'badge-bordered',
      position && `badge-${position}`,
      clickable && 'badge-clickable',
      hoverable && 'badge-hoverable',
      selectable && 'badge-selectable',
      selected && 'badge-selected',
      isHovered && 'badge-hovered',
      isActive && 'badge-active',
      isFocused && 'badge-focused',
      className
    ].filter(Boolean).join(' ');

    // Determine badge content
    let badgeContent: ReactNode = null;

    if (dot) {
      // Dot badge (no content, just styled dot)
      badgeContent = null;
    } else if (count !== undefined) {
      // Count badge
      if (count === 0 && !showZero) {
        return null; // Don't render if count is 0 and showZero is false
      }
      badgeContent = this.formatCount(count, maxCount);
    } else if (children) {
      // Custom content badge
      badgeContent = children;
    } else if (this.props.value !== undefined) {
      // Value badge from IDisplayConfig
      const value = typeof this.props.value === 'number' 
        ? this.formatCount(this.props.value as number, maxCount)
        : this.props.value;
      
      if (value === '0' && !showZero) {
        return null;
      }
      badgeContent = value;
    }

    // If no content, don't render
    if (!badgeContent && !dot) {
      return null;
    }

    // Badge styles
    const badgeStyle: React.CSSProperties = {
      color,
      backgroundColor,
    };

    return (
      <span 
        data-testid={testId || 'interactive-badge'} 
        className={badgeClasses}
        style={badgeStyle}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleClick}
        tabIndex={clickable ? 0 : undefined}
        role={clickable ? 'button' : undefined}
        {...this.getAriaProps()}
      >
        {badgeContent}
      </span>
    );
  }
}

export default InteractiveBadge;
