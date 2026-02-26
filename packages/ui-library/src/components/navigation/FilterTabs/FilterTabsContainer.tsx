/**
 * FilterTabs Container Component
 * 
 * Enterprise container component that manages filter tabs state and business logic.
 * Handles tab selection, keyboard navigation, animations, and user interactions while keeping the
 * FilterTabs component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import FilterTabs, { IFilterTabsProps, IFilterTab } from './FilterTabs';

/**
 * FilterTabs Container Props Interface
 */
export interface IFilterTabsContainerProps extends Omit<IFilterTabsProps, 'mounted' | 'internalActiveTabId' | 'isAnimating' | 'onTabChange' | 'onKeyDown'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Default active tab ID (uncontrolled mode) */
  defaultTabId?: string;
  /** Tab change handler */
  onTabChange?: (tabId: string) => void;
  /** Allow keyboard navigation */
  allowKeyboardNavigation?: boolean;
  /** Animation duration in milliseconds */
  animationDuration?: number;
  /** Auto-focus first tab on mount */
  autoFocusFirstTab?: boolean;
}

/**
 * FilterTabs Container State Interface
 */
export interface IFilterTabsContainerState {
  mounted: boolean;
  internalActiveTabId: string;
  isAnimating: boolean;
  error: Error | null;
}

/**
 * FilterTabs Container Component
 * 
 * Enterprise container component that manages all filter tabs business logic
 * including tab selection, keyboard navigation, animations, and user interactions.
 */
export class FilterTabsContainer extends PureComponent<IFilterTabsContainerProps, IFilterTabsContainerState> {

  static defaultProps: Partial<IFilterTabsContainerProps> = {
    variant: 'default',
    size: 'md',
    fullWidth: false,
    showBadge: true,
    disabled: false,
    allowKeyboardNavigation: true,
    animationDuration: 200,
    autoFocusFirstTab: false,
    testId: 'filter-tabs-container',
    className: '',
  };

  constructor(props: IFilterTabsContainerProps) {
    super(props);
    
    const { activeTabId, defaultTabId, tabs } = props;
    
    // Determine initial active tab
    const initialTabId = activeTabId || defaultTabId || (tabs.length > 0 ? tabs[0].id : '');
    
    this.state = {
      mounted: false,
      internalActiveTabId: initialTabId,
      isAnimating: false,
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
   * @param {IFilterTabsContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IFilterTabsContainerProps): void {
    const { activeTabId, defaultTabId, tabs } = this.props;
    const { activeTabId: prevActiveTabId, defaultTabId: prevDefaultTabId, tabs: prevTabs } = prevProps;

    // Handle controlled mode changes
    if (activeTabId !== prevActiveTabId && activeTabId !== undefined) {
      this.setState({ 
        internalActiveTabId: activeTabId,
        isAnimating: true 
      });

      // Stop animation after duration
      setTimeout(() => {
        this.setState({ isAnimating: false });
      }, this.props.animationDuration || 200);
    }

    // Handle default value changes in uncontrolled mode
    if (defaultTabId !== prevDefaultTabId && this.props.activeTabId === undefined) {
      this.setState({ internalActiveTabId: defaultTabId || '' });
    }

    // Handle tabs array changes
    if (tabs !== prevTabs) {
      const currentTabId = this.props.activeTabId || this.state.internalActiveTabId;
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
   * Handle tab click
   */
  private handleTabClick = (tabId: string): void => {
    const { onTabChange, disabled, tabs } = this.props;
    const { isAnimating } = this.state;

    if (disabled || isAnimating) {
      return;
    }

    const tab = tabs.find(t => t.id === tabId);
    if (tab?.disabled) {
      return;
    }

    const currentTabId = this.props.activeTabId || this.state.internalActiveTabId;
    if (tabId === currentTabId) {
      return; // Already active
    }

    // Start animation
    this.setState({ 
      isAnimating: true,
      error: null 
    });

    // Change active tab
    this.setState({
      internalActiveTabId: tabId,
      isAnimating: false
    });

    // Call callback
    if (onTabChange) {
      onTabChange(tabId);
    }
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
        this.handleTabClick(tabId);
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
        this.handleTabClick(tab.id);
        break;
      }
    }
    
    // If no previous enabled tab found, wrap to end
    for (let i = tabs.length - 1; i > currentIndex; i--) {
      const tab = tabs[i];
      if (tab && !tab.disabled) {
        this.handleTabClick(tab.id);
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
        this.handleTabClick(tab.id);
        break;
      }
    }
    
    // If no next enabled tab found, wrap to beginning
    for (let i = 0; i < currentIndex; i++) {
      const tab = tabs[i];
      if (tab && !tab.disabled) {
        this.handleTabClick(tab.id);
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
      this.handleTabClick(firstEnabledTab.id);
    }
  };

  /**
   * Focus last tab
   */
  private focusLastTab = (): void => {
    const { tabs } = this.props;
    const lastEnabledTab = [...tabs].reverse().find(tab => !tab.disabled);
    
    if (lastEnabledTab) {
      this.handleTabClick(lastEnabledTab.id);
    }
  };

  /**
   * Get current active tab ID
   */
  public getActiveTabId = (): string => {
    const { activeTabId } = this.props;
    return activeTabId !== undefined ? activeTabId : this.state.internalActiveTabId;
  };

  /**
   * Set active tab ID
   */
  public setActiveTabId = (tabId: string): void => {
    this.handleTabClick(tabId);
  };

  /**
   * Get current active tab data
   */
  public getActiveTab = (): IFilterTab | undefined => {
    const { tabs } = this.props;
    const activeTabId = this.getActiveTabId();
    
    return tabs.find(tab => tab.id === activeTabId);
  };

  /**
   * Get current loading state
   */
  public isLoading = (): boolean => {
    return this.state.isAnimating;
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
   * Render FilterTabs container
   */
  override render(): ReactNode {
    const { theme, testId, className, defaultTabId, onTabChange, allowKeyboardNavigation, animationDuration, autoFocusFirstTab, ...filterTabsProps } = this.props;
    const { mounted, internalActiveTabId, isAnimating, error } = this.state;

    if (!theme) {
      throw new Error('FilterTabsContainer component requires a theme prop');
    }

    return (
      <div className="filter-tabs-container-wrapper">
        <FilterTabs
          {...filterTabsProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          internalActiveTabId={internalActiveTabId}
          isAnimating={isAnimating}
          onTabChange={this.handleTabClick}
          onKeyDown={this.handleKeyDown}
        />

        {/* Error Display */}
        {error && (
          <div className="filter-tabs-error">
            {error.message}
          </div>
        )}

        {/* Animation Indicator */}
        {isAnimating && (
          <div className="filter-tabs-animation-indicator" />
        )}
      </div>
    );
  }
}

export default FilterTabsContainer;
