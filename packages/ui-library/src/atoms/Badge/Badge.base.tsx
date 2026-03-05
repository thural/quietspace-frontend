/**
 * Base Badge Component
 * 
 * Revolutionary atomic component with single responsibility for badge display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseBadgeProps } from './interfaces/IBadge.base';

/**
 * Base Badge Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseBadge extends PureComponentBase<IBaseBadgeProps> {
  static displayName = 'BaseBadge';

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
   * Render badge content following base class component patterns
   * Uses renderContent() for clean JSX organization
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
      className,
      testId
    } = this.props;

    // Build badge classes based on props
    const badgeClasses = [
      'badge',
      `badge-${badgeVariant}`,
      `badge-${badgeSize}`,
      absolute && 'badge-absolute',
      bordered && 'badge-bordered',
      position && `badge-${position}`,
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
        data-testid={testId || 'base-badge'}
        className={badgeClasses}
        style={badgeStyle}
        {...this.getAriaProps()}
      >
        {badgeContent}
      </span>
    );
  }
}

export default BaseBadge;
