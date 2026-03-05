/**
 * Base Button Component
 * 
 * Revolutionary atomic component with single responsibility for button display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';

/**
 * Base Button Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseButton extends PureComponentBase<IBaseButtonProps> {
  static displayName = 'BaseButton';

  /**
   * Render button content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const {
      children,
      buttonVariant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      type = 'button',
      className,
      testId
    } = this.props;

    // Build button classes based on props
    const buttonClasses = [
      'btn',
      `btn-${buttonVariant}`,
      `btn-${size}`,
      fullWidth && 'btn-full-width',
      rounded && 'btn-rounded',
      outlined && 'btn-outlined',
      gradient && 'btn-gradient',
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        data-testid={testId || 'base-button'}
        className={buttonClasses}
        type={type}
        {...this.getAriaProps()}
      >
        {children}
      </button>
    );
  }
}

export default BaseButton;
