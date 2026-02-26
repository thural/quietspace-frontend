/**
 * TabNavigation Component - Pure UI Component
 * 
 * Pure tab navigation component that renders UI without internal state management.
 * All business logic is handled by TabNavigationContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  tabNavigationContainerStyles,
  tabListStyles,
  tabButtonStyles,
  tabContentContainerStyles,
  tabPanelStyles,
  tabBadgeStyles,
  tabNavigationResponsiveStyles
} from './styles';

/**
 * Individual navigation tab interface
 */
export interface INavigationTab {
  /** Unique identifier for tab */
  id: string;
  /** Display label for tab */
  label: string;
  /** Optional icon for tab */
  icon?: string;
  /** Whether to tab is disabled */
  disabled?: boolean;
  /** Optional badge count for notifications */
  badge?: number;
  /** Optional content to render when tab is active */
  content?: ReactNode;
}

/**
 * TabNavigation component props interface
 */
export interface ITabNavigationProps {
  /** Array of navigation tabs */
  tabs: INavigationTab[];
  /** Whether entire navigation is disabled */
  disabled?: boolean;
  /** Additional CSS class for navigation container */
  className?: string;
  /** Visual variant for tabs */
  variant?: 'default' | 'pills' | 'cards';
  /** Size variant for tabs */
  size?: 'sm' | 'md' | 'lg';
  /** Layout orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Whether to show tab content */
  showContent?: boolean;
  /** Additional CSS class for content container */
  contentClassName?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Internal active tab ID from container */
  internalActiveTabId?: string;
  /** Transition state from container */
  isTransitioning?: boolean;
  /** Change handler from container */
  onTabChange?: (tabId: string) => void;
  /** Keyboard navigation handler from container */
  onKeyDown?: (e: React.KeyboardEvent, tabId: string) => void;
}

/**
 * Pure TabNavigation Component
 * 
 * Renders tab navigation UI without internal state management.
 * All business logic is handled by TabNavigationContainer.
 */
class TabNavigation extends PureComponent<ITabNavigationProps> {

  static defaultProps: Partial<ITabNavigationProps> = {
    variant: 'default',
    size: 'md',
    orientation: 'horizontal',
    showContent: true,
    disabled: false,
    mounted: false,
    isTransitioning: false,
  };

  /**
   * Handle tab change
   */
  private handleTabChange = (tabId: string): void => {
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
   * Render individual tab button
   */
  private renderTab = (tab: INavigationTab): ReactNode => {
    const { theme, size, variant, disabled, internalActiveTabId } = this.props;

    if (!theme) {
      throw new Error('TabNavigation component requires a theme prop');
    }

    const isActive = tab.id === internalActiveTabId;
    const isTabDisabled = disabled || tab.disabled;

    return (
      <button
        key={tab.id}
        className={cx(
          tabButtonStyles(theme, isActive, variant, size, undefined, isTabDisabled),
          'tab-button'
        )}
        onClick={() => this.handleTabChange(tab.id)}
        onKeyDown={(e) => this.handleKeyDown(e, tab.id)}
        disabled={isTabDisabled}
        role="tab"
        aria-selected={isActive}
        aria-controls={`panel-${tab.id}`}
        tabIndex={isActive ? 0 : -1}
        data-tab-id={tab.id}
      >
        {tab.icon && <span className="tab-icon">{tab.icon}</span>}
        <span className="tab-label">{tab.label}</span>
        {tab.badge !== undefined && tab.badge > 0 && (
          <span className={tabBadgeStyles(theme)}>
            {tab.badge > 99 ? '99+' : tab.badge}
          </span>
        )}
      </button>
    );
  };

  /**
   * Render tab content panel
   */
  private renderTabPanel = (tab: INavigationTab): ReactNode => {
    const { theme, internalActiveTabId, contentClassName } = this.props;

    if (!theme) {
      throw new Error('TabNavigation component requires a theme prop');
    }

    const isActive = tab.id === internalActiveTabId;

    if (!isActive || !tab.content) {
      return null;
    }

    return (
      <div
        key={`panel-${tab.id}`}
        className={cx(
          tabPanelStyles(theme),
          'tab-panel',
          contentClassName
        )}
        role="tabpanel"
        id={`panel-${tab.id}`}
        aria-labelledby={`tab-${tab.id}`}
        tabIndex={0}
      >
        {tab.content}
      </div>
    );
  };

  /**
   * Get orientation styles
   */
  private getOrientationStyles = (orientation: string): string => {
    const orientations = {
      horizontal: 'tab-navigation--horizontal',
      vertical: 'tab-navigation--vertical'
    };

    return orientations[orientation as keyof typeof orientations] || orientations.horizontal;
  };

  /**
   * Get variant styles
   */
  private getVariantStyles = (variant: string): string => {
    const variants = {
      default: 'tab-navigation--default',
      pills: 'tab-navigation--pills',
      cards: 'tab-navigation--cards'
    };

    return variants[variant as keyof typeof variants] || variants.default;
  };

  /**
   * Get size styles
   */
  private getSizeStyles = (size: string): string => {
    const sizes = {
      sm: 'tab-navigation--sm',
      md: 'tab-navigation--md',
      lg: 'tab-navigation--lg'
    };

    return sizes[size as keyof typeof sizes] || sizes.md;
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      tabs,
      disabled,
      className,
      variant = 'default',
      size = 'md',
      orientation = 'horizontal',
      showContent,
      contentClassName,
      theme,
      testId,
      mounted,
      internalActiveTabId,
      isTransitioning,
      onTabChange,
      onKeyDown,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('TabNavigation component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('tab-navigation-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    const activeTab = tabs.find(tab => tab.id === internalActiveTabId);

    return (
      <div
        className={cx(
          'tab-navigation',
          this.getOrientationStyles(orientation),
          this.getVariantStyles(variant),
          this.getSizeStyles(size),
          {
            'tab-navigation--disabled': disabled,
            'tab-navigation--transitioning': isTransitioning
          },
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        {/* Tab List */}
        <div
          className={cx(
            tabListStyles(theme, variant, orientation),
            'tab-list'
          )}
          role="tablist"
        >
          {tabs.map((tab) => this.renderTab(tab))}
        </div>

        {/* Tab Content */}
        {showContent && (
          <div
            className={cx(
              tabContentContainerStyles(theme),
              'tab-content-container',
              contentClassName
            )}
          >
            {tabs.map((tab) => this.renderTabPanel(tab))}
          </div>
        )}

        {/* Active Tab Content (Alternative rendering) */}
        {showContent && activeTab?.content && (
          <div
            className={cx(
              tabPanelStyles(theme),
              'tab-panel--active',
              contentClassName
            )}
            role="tabpanel"
            id={`panel-${activeTab.id}`}
            aria-labelledby={`tab-${activeTab.id}`}
            tabIndex={0}
          >
            {activeTab.content}
          </div>
        )}
      </div>
    );
  }
}

export default TabNavigation;
