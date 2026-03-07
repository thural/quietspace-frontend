/**
 * Interactive Container Component
 * 
 * Revolutionary atomic component with single responsibility for interactive container display.
 * Uses BaseContainer as foundation and adds interaction capabilities.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent } from '../../shared/base/BaseClassComponent';
import type { IInteractiveContainerProps } from './interfaces/IContainer.interactive';

/**
 * Interactive Container Component - Single Responsibility: Interactive Container Display
 * 
 * PERFECT: Extends BaseClassComponent for proper type safety
 * - Inherits all display functionality from IInteractiveContainerProps
 * - Adds interaction-specific behavior
 * - Follows proper SOLID inheritance patterns
 */
export class InteractiveContainer extends BaseClassComponent<IInteractiveContainerProps> {
  static displayName = 'InteractiveContainer';

  /**
   * Handle container click interaction
   */
  protected handleContainerClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { interactive, onClick } = this.props;

    if (!interactive) return;

    // Call custom click handler if provided
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle drag start interaction
   */
  protected handleDragStart = (event: React.DragEvent<HTMLDivElement>): void => {
    const { draggable, onDragStart } = this.props;

    if (!draggable) return;

    if (onDragStart) {
      onDragStart(event);
    }
  };

  /**
   * Handle drag end interaction
   */
  protected handleDragEnd = (event: React.DragEvent<HTMLDivElement>): void => {
    const { draggable, onDragEnd } = this.props;

    if (!draggable) return;

    if (onDragEnd) {
      onDragEnd(event);
    }
  };

  /**
   * Render container content with interaction capabilities
   * Overrides base renderContent to add interaction logic
   */
  protected renderContent(): ReactNode {
    const { interactive, draggable } = this.props;

    // Get base container content - create BaseContainer pattern
    const BaseContainerPattern = this.createBaseContainer();

    // Wrap with interaction if interactive or draggable
    if (interactive || draggable) {
      return (
        <div
          onClick={interactive ? this.handleContainerClick : undefined}
          draggable={draggable}
          onDragStart={draggable ? this.handleDragStart : undefined}
          onDragEnd={draggable ? this.handleDragEnd : undefined}
          style={{ cursor: interactive ? 'pointer' : draggable ? 'move' : 'default' }}
          role={interactive ? 'button' : undefined}
          tabIndex={interactive ? 0 : undefined}
          onKeyDown={(e) => {
            if (interactive && (e.key === 'Enter' || e.key === ' ')) {
              this.handleContainerClick(e as any);
            }
          }}
        >
          {BaseContainerPattern}
        </div>
      );
    }

    return BaseContainerPattern;
  }

  /**
   * Create base container pattern for consistent rendering
   * Follows the same pattern as BaseContainer.renderContent()
   */
  private createBaseContainer(): ReactNode {
    const {
      variant = 'default',
      size = 'md',
      padding = 'md',
      margin = 'xs',
      maxWidth,
      minWidth,
      fullHeight = false,
      verticalAlign = 'top',
      horizontalAlign = 'left',
      overflow = 'visible',
      backgroundColor,
      borderRadius,
      boxShadow,
      as: Component = 'div',
      children,
      className,
      testId,
      style
    } = this.props;

    // Build container classes based on props
    const containerClasses = [
      'container',
      `container-${variant}`,
      `container-${size}`,
      `container-${padding}`,
      `container-${margin}`,
      fullHeight && 'container-full-height',
      verticalAlign && `container-vertical-align-${verticalAlign}`,
      horizontalAlign && `container-horizontal-align-${horizontalAlign}`,
      overflow && `container-overflow-${overflow}`,
      className
    ].filter(Boolean).join(' ');

    // Container styles
    const containerStyle: React.CSSProperties = {
      ...style,
      ...(maxWidth && { maxWidth }),
      ...(minWidth && { minWidth }),
      ...(fullHeight && { height: '100%' }),
      ...(backgroundColor && { backgroundColor }),
      ...(borderRadius && { borderRadius }),
      ...(boxShadow && { boxShadow })
    };

    return (
      <Component
        data-testid={testId || 'base-container'}
        className={containerClasses}
        style={containerStyle}
        {...this.getAriaProps()}
        aria-label="Base Container"
      >
        {children}
      </Component>
    );
  }
}

export default InteractiveContainer;
