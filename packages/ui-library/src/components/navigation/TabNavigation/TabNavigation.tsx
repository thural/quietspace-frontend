
import { ReactNode } from 'react';
import { BaseClassComponent } from '../../base/BaseClassComponent';
import { ITabNavigationProps, INavigationTab, ITabNavigationState } from './interfaces';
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
 * TabNavigation Component
 * 
 * Enterprise-grade tab navigation component with comprehensive theme integration,
 * animations, accessibility features, and responsive design.
 */
export class TabNavigation extends BaseClassComponent<ITabNavigationProps, ITabNavigationState> {
  static defaultProps: Partial<ITabNavigationProps> = {
    variant: 'default',
    size: 'md',
    orientation: 'horizontal',
    showContent: true,
    disabled: false,
  };

  protected override getInitialState(): Partial<ITabNavigationState> {
    const { defaultTabId, tabs } = this.props;
    return {
      activeTabId: defaultTabId || (tabs && tabs.length > 0 ? tabs[0].id : ''),
      isTransitioning: false
    };
  }

  /**
   * Handle tab change with transition
   */
  private handleTabChange = (tabId: string): void => {
    const { onTabChange, disabled } = this.props;
    const { activeTabId, isTransitioning } = this.state;

    if (disabled || isTransitioning || tabId === activeTabId) {
      return;
    }

    this.safeSetState({ isTransitioning: true });

    // Simulate transition delay
    setTimeout(() => {
      this.safeSetState({
        activeTabId: tabId,
        isTransitioning: false
      });

      if (onTabChange) {
        onTabChange(tabId);
      }
    }, 150);
  };

  /**
   * Render individual tab button
   */
  private renderTab = (tab: INavigationTab): ReactNode => {
    const { theme, size, variant, disabled } = this.props;
    const { activeTabId } = this.state;

    if (!theme) {
      throw new Error('TabNavigation component requires a theme prop');
    }

    const isActive = tab.id === activeTabId;
    const isTabDisabled = disabled || tab.disabled;

    return (
      <button
        key={tab.id}
        className={[
          tabButtonStyles(theme, isActive, variant, size, undefined, isTabDisabled),
          'tab-button'
        ].join(' ')}
        onClick={() => this.handleTabChange(tab.id)}
        disabled={isTabDisabled}
        role="tab"
        aria-selected={isActive}
        aria-controls={`panel-${tab.id}`}
        tabIndex={isActive ? 0 : -1}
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
    const { theme, showContent, contentClassName } = this.props;
    const { activeTabId } = this.state;

    if (!theme) {
      throw new Error('TabNavigation component requires a theme prop');
    }

    if (!showContent || tab.id !== activeTabId || !tab.content) {
      return null;
    }

    return (
      <div
        key={`panel-${tab.id}`}
        className={[
          tabPanelStyles(theme),
          contentClassName || ''
        ].join(' ')}
        role="tabpanel"
        id={`panel-${tab.id}`}
        aria-labelledby={`tab-${tab.id}`}
      >
        {tab.content}
      </div>
    );
  };

  /**
   * Main render method with theme integration
   */
  protected override renderContent(): ReactNode {
    const {
      tabs,
      className,
      contentClassName,
      variant,
      size,
      orientation,
      showContent,
      theme,
      testId
    } = this.props;
    const { activeTabId } = this.state;

    if (!theme) {
      throw new Error('TabNavigation component requires a theme prop');
    }

    if (!tabs || tabs.length === 0) {
      return null;
    }

    const containerStyles = [
      tabNavigationContainerStyles(theme),
      className || ''
    ];

    return (
      <div
        className={containerStyles.join(' ')}
        data-testid={testId || 'tab-navigation'}
        role="tablist"
      >
        <div className={tabListStyles(theme, variant, orientation)}>
          {tabs.map(this.renderTab)}
        </div>

        {showContent && (
          <div className={tabContentContainerStyles(theme)}>
            {tabs.map(this.renderTabPanel)}
          </div>
        )}
      </div>
    );
  }
}

export default TabNavigation;
