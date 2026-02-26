/**
 * FilterTabs Component - Pure UI Component
 * 
 * Pure filter tabs component that renders UI without internal state management.
 * All business logic is handled by FilterTabsContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  filterTabsContainerStyles,
  filterTabButtonStyles,
  filterTabBadgeStyles,
  filterTabsResponsiveStyles
} from './styles';

/**
 * Individual filter tab interface
 */
export interface IFilterTab {
  /** Unique identifier for the tab */
  id: string;
  /** Display label for the tab */
  label: string;
  /** Optional icon for the tab */
  icon?: string;
  /** Optional badge count for notifications */
  badge?: number;
  /** Whether the tab is disabled */
  disabled?: boolean;
}

/**
 * FilterTabs component props interface
 */
export interface IFilterTabsProps {
  /** Array of filter tabs */
  tabs: IFilterTab[];
  /** Currently active tab ID (controlled mode) */
  activeTabId?: string;
  /** Whether the entire component is disabled */
  disabled?: boolean;
  /** Additional CSS class for the container */
  className?: string;
  /** Visual variant for tabs */
  variant?: 'default' | 'pills' | 'underline';
  /** Size variant for tabs */
  size?: 'sm' | 'md' | 'lg';
  /** Whether tabs should take full width */
  fullWidth?: boolean;
  /** Whether to show badges on tabs */
  showBadge?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  
  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Internal active tab ID from container */
  internalActiveTabId?: string;
  /** Animation state from container */
  isAnimating?: boolean;
  /** Change handler from container */
  onTabChange?: (tabId: string) => void;
  /** Keyboard navigation handler from container */
  onKeyDown?: (e: React.KeyboardEvent, tabId: string) => void;
}

/**
 * Pure FilterTabs Component
 * 
 * Renders filter tabs UI without internal state management.
 * All business logic is handled by FilterTabsContainer.
 */
class FilterTabs extends PureComponent<IFilterTabsProps> {

  static defaultProps: Partial<IFilterTabsProps> = {
    variant: 'default',
    size: 'md',
    fullWidth: false,
    showBadge: true,
    disabled: false,
    mounted: false,
    isAnimating: false,
  };

  /**
   * Handle tab click
   */
  private handleTabClick = (tabId: string): void => {
    const { disabled, onTabChange } = this.props;
    
    if (disabled) {
      return;
    }
    
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent, tabId: string): void => {
    const { onKeyDown } = this.props;
    
    if (onKeyDown) {
      onKeyDown(e, tabId);
    }
  };

  /**
   * Get tab variant styles
   */
  private getTabVariantStyles = (variant: string): string => {
    const variants = {
      default: 'filter-tabs--default',
      pills: 'filter-tabs--pills',
      underline: 'filter-tabs--underline'
    };
    
    return variants[variant as keyof typeof variants] || variants.default;
  };

  /**
   * Get tab size styles
   */
  private getTabSizeStyles = (size: string): string => {
    const sizes = {
      sm: 'filter-tabs--sm',
      md: 'filter-tabs--md',
      lg: 'filter-tabs--lg'
    };
    
    return sizes[size as keyof typeof sizes] || sizes.md;
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      tabs,
      activeTabId,
      disabled,
      className,
      variant = 'default',
      size = 'md',
      fullWidth,
      showBadge,
      theme,
      testId,
      mounted,
      internalActiveTabId,
      isAnimating,
      onTabChange,
      onKeyDown,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('FilterTabs component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('filter-tabs-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    const currentActiveTabId = activeTabId || internalActiveTabId;

    return (
      <div
        className={cx(
          'filter-tabs',
          this.getTabVariantStyles(variant),
          this.getTabSizeStyles(size),
          {
            'filter-tabs--full-width': fullWidth,
            'filter-tabs--disabled': disabled,
            'filter-tabs--animating': isAnimating
          },
          className
        )}
        data-testid={testId}
        role="tablist"
        {...restProps}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === currentActiveTabId;
          const isTabDisabled = disabled || tab.disabled;

          return (
            <button
              key={tab.id}
              className={cx(
                'filter-tab',
                {
                  'filter-tab--active': isActive,
                  'filter-tab--disabled': isTabDisabled
                }
              )}
              disabled={isTabDisabled}
              onClick={() => this.handleTabClick(tab.id)}
              onKeyDown={(e) => this.handleKeyDown(e, tab.id)}
              role="tab"
              aria-selected={isActive}
              aria-disabled={isTabDisabled}
              data-tab-id={tab.id}
            >
              {/* Icon */}
              {tab.icon && (
                <span className="filter-tab__icon">
                  {tab.icon}
                </span>
              )}

              {/* Label */}
              <span className="filter-tab__label">
                {tab.label}
              </span>

              {/* Badge */}
              {showBadge && tab.badge && tab.badge > 0 && (
                <span className="filter-tab__badge">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }
}

export default FilterTabs;
