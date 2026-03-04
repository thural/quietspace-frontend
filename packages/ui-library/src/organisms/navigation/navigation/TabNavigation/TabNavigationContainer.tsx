/**
 * TabNavigation Container Component
 * 
 * Enterprise container component that manages tab navigation state and business logic.
 * Handles tab selection, transitions, keyboard navigation, and user interactions while keeping the
 * TabNavigation component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import TabNavigation, { ITabNavigationProps, INavigationTab } from './TabNavigation';

/**
 * TabNavigation Container Props Interface
 */
export interface ITabNavigationContainerProps extends Omit<ITabNavigationProps, 'mounted' | 'internalActiveTabId' | 'isTransitioning' | 'onTabChange' | 'onKeyDown'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Default active tab ID */
  defaultTabId?: string;
  /** Tab change handler */
  onTabChange?: (tabId: string) => void;
  /** Allow keyboard navigation */
  allowKeyboardNavigation?: boolean;
  /** Transition duration in milliseconds */
  transitionDuration?: number;
  /** Auto-focus first tab on mount */
  autoFocusFirstTab?: boolean;
}

/**
 * TabNavigation Container State Interface
 */
export interface ITabNavigationContainerState {
  mounted: boolean;
  internalActiveTabId: string;
  isTransitioning: boolean;
  error: Error | null;
}

/**
 * TabNavigation Container Component
 * 
 * Enterprise container component that manages all tab navigation business logic
 * including tab selection, transitions, keyboard navigation, and user interactions.
 */
export class TabNavigationContainer extends PureComponent<ITabNavigationContainerProps, ITabNavigationContainerState> {

  static defaultProps: Partial<ITabNavigationContainerProps> = {
    variant: 'default',
    size: 'md',
    orientation: 'horizontal',
    showContent: true,
    disabled: false,
    allowKeyboardNavigation: true,
    transitionDuration: 150,
    autoFocusFirstTab: false,
    testId: 'tab-navigation-container',
    className: '',
  };

  constructor(props: ITabNavigationContainerProps) {
    super(props);
    
    const { defaultTabId, tabs } = props;
    
    // Determine initial active tab
    const initialTabId = defaultTabId || (tabs && tabs.length > 0 ? tabs[0].id : '');
    
    this.state = {
      mounted: false,
      internalActiveTabId: initialTabId,
      isTransitioning: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    
    if (this.props.autoFocusFirstTab) {
      this.focusFirstTab();
    }
  }

  /**
   * Component did update lifecycle
   * @param {ITabNavigationContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: ITabNavigationContainerProps): void {
    const { defaultTabId, tabs } = this.props;
    const { defaultTabId: prevDefaultTabId, tabs: prevTabs } = prevProps;

    // Handle default value changes
    if (defaultTabId !== prevDefaultTabId && this.state.internalActiveTabId === prevDefaultTabId) {
      this.setState({ internalActiveTabId: defaultTabId || '' });
    }

    // Handle tabs array changes
    if (tabs !== prevTabs) {
      const currentTabId = this.state.internalActiveTabId;
      const tabExists = tabs.some(tab => tab.id === currentTabId);
      
      if (!tabExists && tabs.length > 0) {
        // Current tab doesn't exist, switch to first available tab
        this.setState({ internalActiveTabId: tabs[0].id });
      }
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    // Add any cleanup logic here
  };

  /**
   * Handle tab change with transition
   */
  private handleTabChange = (tabId: string): void => {
    const { onTabChange, disabled } = this.props;
    const { internalActiveTabId, isTransitioning } = this.state;

    if (disabled || isTransitioning || tabId === internalActiveTabId) {
      return;
    }

    // Start transition
    this.setState({ isTransitioning: true, error: null });

    // Simulate transition delay
    setTimeout(() => {
      this.setState({
        internalActiveTabId: tabId,
        isTransitioning: false
      });

      if (onTabChange) {
        onTabChange(tabId);
      }
    }, this.props.transitionDuration || 150);
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent, tabId: string): void => {
    const { allowKeyboardNavigation, tabs } = this.props;

    if (!allowKeyboardNavigation) {
      return;
    }

    const currentIndex = tabs.findIndex(tab => tab.id === tabId);

    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        this.focusPreviousTab(currentIndex);
        break;

      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        this.focusNextTab(currentIndex);
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        this.handleTabChange(tabId);
        break;

      case 'Home':
        e.preventDefault();
        this.focusFirstTab();
        break;

      case 'End':
        e.preventDefault();
        this.focusLastTab();
        break;
    }
  };

  /**
   * Focus previous tab
   */
  private focusPreviousTab = (currentIndex: number): void => {
    const { tabs } = this.props;
    
    for (let i = currentIndex - 1; i >= 0; i--) {
      const tab = tabs[i];
      if (tab && !tab.disabled) {
        this.handleTabChange(tab.id);
        break;
      }
    }
    
    // If no previous enabled tab found, wrap to end
    for (let i = tabs.length - 1; i > currentIndex; i--) {
      const tab = tabs[i];
      if (tab && !tab.disabled) {
        this.handleTabChange(tab.id);
        break;
      }
    }
  };

  /**
   * Focus next tab
   */
  private focusNextTab = (currentIndex: number): void => {
    const { tabs } = this.props;
    
    for (let i = currentIndex + 1; i < tabs.length; i++) {
      const tab = tabs[i];
      if (tab && !tab.disabled) {
        this.handleTabChange(tab.id);
        break;
      }
    }
    
    // If no next enabled tab found, wrap to beginning
    for (let i = 0; i < currentIndex; i++) {
      const tab = tabs[i];
      if (tab && !tab.disabled) {
        this.handleTabChange(tab.id);
        break;
      }
    }
  };

  /**
   * Focus first tab
   */
  private focusFirstTab = (): void => {
    const { tabs } = this.props;
    const firstEnabledTab = tabs.find(tab => !tab.disabled);
    
    if (firstEnabledTab) {
      this.handleTabChange(firstEnabledTab.id);
    }
  };

  /**
   * Focus last tab
   */
  private focusLastTab = (): void => {
    const { tabs } = this.props;
    const lastEnabledTab = [...tabs].reverse().find(tab => !tab.disabled);
    
    if (lastEnabledTab) {
      this.handleTabChange(lastEnabledTab.id);
    }
  };

  /**
   * Get current active tab ID
   */
  public getActiveTabId = (): string => {
    return this.state.internalActiveTabId;
  };

  /**
   * Set active tab ID
   */
  public setActiveTabId = (tabId: string): void => {
    this.handleTabChange(tabId);
  };

  /**
   * Get current active tab data
   */
  public getActiveTab = (): INavigationTab | undefined => {
    const { tabs } = this.props;
    const activeTabId = this.getActiveTabId();
    
    return tabs.find(tab => tab.id === activeTabId);
  };

  /**
   * Get current loading state
   */
  public isLoading = (): boolean => {
    return this.state.isTransitioning;
  };

  /**
   * Get current error state
   */
  public getError = (): Error | null => {
    return this.state.error;
  };

  /**
   * Focus tab by ID
   */
  public focusTab = (tabId: string): void => {
    const tabElement = document.querySelector(`[data-tab-id="${tabId}"]`) as HTMLElement;
    
    if (tabElement) {
      tabElement.focus();
    }
  };

  /**
   * Get all tabs
   */
  public getTabs = (): INavigationTab[] => {
    return this.props.tabs;
  };

  /**
   * Get tab by ID
   */
  public getTab = (tabId: string): INavigationTab | undefined => {
    return this.props.tabs.find(tab => tab.id === tabId);
  };

  /**
   * Render TabNavigation container
   */
  override render(): ReactNode {
    const { theme, testId, className, defaultTabId, onTabChange, allowKeyboardNavigation, transitionDuration, autoFocusFirstTab, ...tabNavigationProps } = this.props;
    const { mounted, internalActiveTabId, isTransitioning, error } = this.state;

    if (!theme) {
      throw new Error('TabNavigationContainer component requires a theme prop');
    }

    return (
      <div className="tab-navigation-container-wrapper">
        <TabNavigation
          {...tabNavigationProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          internalActiveTabId={internalActiveTabId}
          isTransitioning={isTransitioning}
          onTabChange={this.handleTabChange}
          onKeyDown={this.handleKeyDown}
        />

        {/* Error Display */}
        {error && (
          <div className="tab-navigation-error">
            {error.message}
          </div>
        )}

        {/* Transition Indicator */}
        {isTransitioning && (
          <div className="tab-navigation-transition-indicator" />
        )}
      </div>
    );
  }
}

export default TabNavigationContainer;
