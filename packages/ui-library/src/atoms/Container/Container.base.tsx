/**
 * Base Container Component
 * 
 * Revolutionary atomic component with single responsibility for container display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseContainerProps } from './interfaces/IContainer.base';

/**
 * Base Container Component - Single Responsibility: Container Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed for basic container
 * - No side effects needed for layout container
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseContainer extends PureComponentBase<IBaseContainerProps> {
  static displayName = 'BaseContainer';

  /**
   * Render container content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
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
      >
        {children}
      </Component>
    );
  }
}

export default BaseContainer;
