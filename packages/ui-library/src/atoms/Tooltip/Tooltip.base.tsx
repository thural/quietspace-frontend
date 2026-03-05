/**
 * Base Tooltip Component
 * 
 * Revolutionary atomic component with single responsibility for tooltip display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseTooltipProps } from './interfaces/ITooltip.base';

/**
 * Base Tooltip Component - Single Responsibility: Tooltip Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseTooltip extends PureComponentBase<IBaseTooltipProps> {
  static displayName = 'BaseTooltip';

  /**
   * Get tooltip arrow styles
   */
  private getArrowStyles = (): React.CSSProperties => {
    const { arrow = true, offset = [0, 0] } = this.props;

    if (!arrow) return {};

    const arrowScale = typeof arrow === 'object' ? arrow.scale || 1 : 1;
    const arrowOffset = typeof arrow === 'object' ? arrow.offset || 0 : 0;

    return {
      transform: `scale(${arrowScale})`,
      top: arrowOffset
    };
  };

  /**
   * Get tooltip positioning styles
   */
  private getPositionStyles = (): React.CSSProperties => {
    const { placement = 'top', offset = [0, 0], alignCenter = false } = this.props;

    const [xOffset, yOffset] = offset;

    const baseStyles: React.CSSProperties = {
      position: 'absolute',
      zIndex: this.props.zIndex || 1000
    };

    switch (placement) {
      case 'top':
        return {
          ...baseStyles,
          bottom: '100%',
          left: alignCenter ? '50%' : xOffset,
          transform: alignCenter ? 'translateX(-50%)' : 'none',
          marginBottom: yOffset
        };
      case 'top-left':
        return {
          ...baseStyles,
          bottom: '100%',
          left: xOffset,
          marginBottom: yOffset
        };
      case 'top-right':
        return {
          ...baseStyles,
          bottom: '100%',
          right: xOffset,
          marginBottom: yOffset
        };
      case 'bottom':
        return {
          ...baseStyles,
          top: '100%',
          left: alignCenter ? '50%' : xOffset,
          transform: alignCenter ? 'translateX(-50%)' : 'none',
          marginTop: yOffset
        };
      case 'bottom-left':
        return {
          ...baseStyles,
          top: '100%',
          left: xOffset,
          marginTop: yOffset
        };
      case 'bottom-right':
        return {
          ...baseStyles,
          top: '100%',
          right: xOffset,
          marginTop: yOffset
        };
      case 'left':
        return {
          ...baseStyles,
          right: '100%',
          top: alignCenter ? '50%' : yOffset,
          transform: alignCenter ? 'translateY(-50%)' : 'none',
          marginRight: xOffset
        };
      case 'left-top':
        return {
          ...baseStyles,
          right: '100%',
          top: yOffset,
          marginRight: xOffset
        };
      case 'left-bottom':
        return {
          ...baseStyles,
          right: '100%',
          bottom: yOffset,
          marginRight: xOffset
        };
      case 'right':
        return {
          ...baseStyles,
          left: '100%',
          top: alignCenter ? '50%' : yOffset,
          transform: alignCenter ? 'translateY(-50%)' : 'none',
          marginLeft: xOffset
        };
      case 'right-top':
        return {
          ...baseStyles,
          left: '100%',
          top: yOffset,
          marginLeft: xOffset
        };
      case 'right-bottom':
        return {
          ...baseStyles,
          left: '100%',
          bottom: yOffset,
          marginLeft: xOffset
        };
      default:
        return baseStyles;
    }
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
      <div className={arrowClasses} style={this.getArrowStyles()}>
        <div className="tooltip-arrow-inner" />
      </div>
    );
  };

  /**
   * Render tooltip content
   */
  private renderTooltipContent = (): ReactNode => {
    const { title, size = 'md', variant = 'default' } = this.props;

    const contentClasses = [
      'tooltip-content',
      `tooltip-${size}`,
      `tooltip-${variant}`
    ].filter(Boolean).join(' ');

    return (
      <div className={contentClasses}>
        {title}
      </div>
    );
  };

  /**
   * Render tooltip popup
   */
  private renderPopup = (): ReactNode => {
    const { visible = false, destroyTooltipOnHide = false } = this.props;

    if (!visible && destroyTooltipOnHide) return null;

    const popupClasses = [
      'tooltip-popup',
      `tooltip-${this.props.placement || 'top'}`
    ].filter(Boolean).join(' ');

    return (
      <div className={popupClasses} style={this.getPositionStyles()}>
        {this.renderArrow()}
        {this.renderTooltipContent()}
      </div>
    );
  };

  /**
   * Render tooltip content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const {
      children,
      placement = 'top',
      variant = 'default',
      size = 'md',
      visible = false,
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

    return (
      <div
        data-testid={testId || 'base-tooltip'}
        className={tooltipClasses}
        style={containerStyle}
        {...this.getAriaProps()}
      >
        {children}
        {this.renderPopup()}
      </div>
    );
  }
}

export default BaseTooltip;
