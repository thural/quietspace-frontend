/**
 * Interactive Card Component
 * 
 * Revolutionary atomic component with single responsibility for interactive card display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveCardProps } from './interfaces/ICard.interactive';

/**
 * Interactive Card Component State
 */
interface IInteractiveCardState extends IBaseComponentState {
    /** Hover state for visual feedback */
    isHovered?: boolean;
    
    /** Active/clicked state for visual feedback */
    isActive?: boolean;
}

/**
 * Interactive Card Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isHovered, isActive)
 * - Has side effects (event handling, animations)
 * - Follows proper base class component decision logic
 */
export class InteractiveCard extends BaseClassComponent<IInteractiveCardProps, IInteractiveCardState> {
  static displayName = 'InteractiveCard';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveCardState> {
    return {
      isHovered: false,
      isActive: false,
    };
  }

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.hoverable) {
      this.safeSetState({ isHovered: true });
    }
    this.props.onMouseEnter?.(event);
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.hoverable) {
      this.safeSetState({ isHovered: false });
    }
    this.props.onMouseLeave?.(event);
  };

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.clickable) {
      this.safeSetState({ isActive: true });
    }
  };

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.clickable) {
      this.safeSetState({ isActive: false });
    }
  };

  /**
   * Handle click event with debouncing if configured
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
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
   * Render interactive card content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      cardVariant = 'default',
      title,
      subtitle,
      footer,
      header,
      image,
      imageAlt,
      imagePosition = 'top',
      radius = 'md',
      shadow = false,
      border = false,
      padding = 'md',
      hoverable = false,
      clickable = false,
      selected = false,
      className,
      testId
    } = this.props;

    const { isHovered, isActive } = this.state;

    // Build card classes based on props and state
    const cardClasses = [
      'card',
      `card-${cardVariant}`,
      `card-radius-${radius}`,
      shadow && 'card-shadow',
      border && 'card-border',
      `card-padding-${padding}`,
      hoverable && 'card-hoverable',
      clickable && 'card-clickable',
      isHovered && 'card-hovered',
      isActive && 'card-active',
      selected && 'card-selected',
      className
    ].filter(Boolean).join(' ');

    // Render image if provided
    const renderImage = () => {
      if (!image) return null;

      const imageClasses = [
        'card-image',
        `card-image-${imagePosition}`
      ].filter(Boolean).join(' ');

      return (
        <div className={imageClasses}>
          <img src={image} alt={imageAlt || 'Card image'} />
        </div>
      );
    };

    // Render header if provided
    const renderHeader = () => {
      if (header) return header;
      
      if (title || subtitle) {
        return (
          <div className="card-header">
            {title && <div className="card-title">{title}</div>}
            {subtitle && <div className="card-subtitle">{subtitle}</div>}
          </div>
        );
      }
      
      return null;
    };

    // Render footer if provided
    const renderFooter = () => {
      if (!footer) return null;
      return <div className="card-footer">{footer}</div>;
    };

    // Determine content layout based on image position
    const renderContent = () => {
      const content = (
        <>
          {renderHeader()}
          {children && <div className="card-content">{children}</div>}
          {renderFooter()}
        </>
      );

      if (imagePosition === 'background') {
        return (
          <div className="card-background" style={{ backgroundImage: `url(${image})` }}>
            {content}
          </div>
        );
      }

      if (imagePosition === 'left') {
        return (
          <div className="card-layout-horizontal">
            {renderImage()}
            <div className="card-body">
              {content}
            </div>
          </div>
        );
      }

      if (imagePosition === 'right') {
        return (
          <div className="card-layout-horizontal">
            <div className="card-body">
              {content}
            </div>
            {renderImage()}
          </div>
        );
      }

      // Default: top or bottom
      return (
        <>
          {imagePosition === 'top' && renderImage()}
          <div className="card-body">
            {content}
          </div>
          {imagePosition === 'bottom' && renderImage()}
        </>
      );
    };

    return (
      <div 
        data-testid={testId || 'interactive-card'} 
        className={cardClasses}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onClick={this.handleClick}
        {...this.getAriaProps()}
      >
        {renderContent()}
      </div>
    );
  }
}

export default InteractiveCard;
