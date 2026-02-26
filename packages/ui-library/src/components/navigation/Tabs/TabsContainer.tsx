/**
 * Tabs Container Component
 * 
 * Enterprise container component that manages tabs state and business logic.
 * Handles tab selection, controlled/uncontrolled modes, and user interactions while keeping the
 * Tabs components pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Tabs, { ITabsProps, ITabProps, ITabPanelProps } from './Tabs';

/**
 * Tabs Container Props Interface
 */
export interface ITabsContainerProps extends Omit<ITabsProps, 'mounted' | 'internalValue' | 'onValueChange'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Default active tab value (uncontrolled mode) */
  defaultValue?: string;
  /** Tab change handler */
  onTabChange?: (value: string) => void;
  /** Allow keyboard navigation */
  allowKeyboardNavigation?: boolean;
  /** Animation duration in milliseconds */
  animationDuration?: number;
}

/**
 * Tabs Container State Interface
 */
export interface ITabsContainerState {
  mounted: boolean;
  internalValue: string;
  isAnimating: boolean;
  error: Error | null;
}

/**
 * Tabs Container Component
 * 
 * Enterprise container component that manages all tabs business logic
 * including tab selection, controlled/uncontrolled modes, and user interactions.
 */
export class TabsContainer extends PureComponent<ITabsContainerProps, ITabsContainerState> {

  static defaultProps: Partial<ITabsContainerProps> = {
    defaultValue: '',
    justify: 'start',
    grow: false,
    allowKeyboardNavigation: true,
    animationDuration: 200,
    testId: 'tabs-container',
    className: '',
  };

  constructor(props: ITabsContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      internalValue: props.defaultValue || '',
      isAnimating: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    
    if (this.props.allowKeyboardNavigation) {
      this.setupKeyboardNavigation();
    }
  }

  /**
   * Component did update lifecycle
   * @param {ITabsContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: ITabsContainerProps): void {
    const { value, defaultValue } = this.props;
    const { value: prevValue, defaultValue: prevDefaultValue } = prevProps;

    // Handle controlled mode changes
    if (value !== prevValue && value !== undefined) {
      this.setState({ 
        internalValue: value,
        isAnimating: true 
      });

      // Stop animation after duration
      setTimeout(() => {
        this.setState({ isAnimating: false });
      }, this.props.animationDuration || 200);
    }

    // Handle default value changes in uncontrolled mode
    if (defaultValue !== prevDefaultValue && this.props.value === undefined) {
      this.setState({ internalValue: defaultValue || '' });
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Setup keyboard navigation
   */
  private setupKeyboardNavigation = (): void => {
    // Add keyboard event listeners for tab navigation
    document.addEventListener('keydown', this.handleKeyDown);
  };

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    document.removeEventListener('keydown', this.handleKeyDown);
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: KeyboardEvent): void => {
    if (!this.props.allowKeyboardNavigation) {
      return;
    }

    const { activeElement } = document;
    const isTabElement = activeElement?.getAttribute('role') === 'tab';

    if (!isTabElement) {
      return;
    }

    const tabElements = document.querySelectorAll('[role="tab"]');
    const currentIndex = Array.from(tabElements).indexOf(activeElement as Element);

    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        this.focusPreviousTab(currentIndex, tabElements);
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        this.focusNextTab(currentIndex, tabElements);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.activateTab(activeElement as Element);
        break;
    }
  };

  /**
   * Focus previous tab
   */
  private focusPreviousTab = (currentIndex: number, tabElements: NodeListOf<Element>): void => {
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : tabElements.length - 1;
    const previousTab = tabElements[previousIndex] as HTMLElement;
    
    if (previousTab) {
      previousTab.focus();
    }
  };

  /**
   * Focus next tab
   */
  private focusNextTab = (currentIndex: number, tabElements: NodeListOf<Element>): void => {
    const nextIndex = currentIndex < tabElements.length - 1 ? currentIndex + 1 : 0;
    const nextTab = tabElements[nextIndex] as HTMLElement;
    
    if (nextTab) {
      nextTab.focus();
    }
  };

  /**
   * Activate tab by element
   */
  private activateTab = (tabElement: Element): void => {
    const value = tabElement.getAttribute('data-value');
    
    if (value) {
      this.handleValueChange(value);
    }
  };

  /**
   * Handle tab value change
   */
  private handleValueChange = (value: string): void => {
    const { onTabChange, value: controlledValue } = this.props;

    // Start animation
    this.setState({ 
      isAnimating: true,
      error: null 
    });

    // Stop animation after duration
    setTimeout(() => {
      this.setState({ isAnimating: false });
    }, this.props.animationDuration || 200);

    // Update internal value for uncontrolled mode
    if (controlledValue === undefined) {
      this.setState({ internalValue: value });
    }

    // Notify parent
    if (onTabChange) {
      onTabChange(value);
    }
  };

  /**
   * Get current active tab value
   */
  public getActiveValue = (): string => {
    const { value } = this.props;
    return value !== undefined ? value : this.state.internalValue;
  };

  /**
   * Set active tab value
   */
  public setActiveValue = (value: string): void => {
    this.handleValueChange(value);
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
   * Focus first tab
   */
  public focusFirstTab = (): void => {
    const firstTab = document.querySelector('[role="tab"]') as HTMLElement;
    
    if (firstTab) {
      firstTab.focus();
    }
  };

  /**
   * Focus last tab
   */
  public focusLastTab = (): void => {
    const tabs = document.querySelectorAll('[role="tab"]');
    const lastTab = tabs[tabs.length - 1] as HTMLElement;
    
    if (lastTab) {
      lastTab.focus();
    }
  };

  /**
   * Render Tabs container
   */
  override render(): ReactNode {
    const { theme, testId, className, defaultValue, onTabChange, allowKeyboardNavigation, animationDuration, ...tabsProps } = this.props;
    const { mounted, internalValue, isAnimating, error } = this.state;

    if (!theme) {
      throw new Error('TabsContainer component requires a theme prop');
    }

    return (
      <div className="tabs-container-wrapper">
        <Tabs
          {...tabsProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          internalValue={internalValue}
          onValueChange={this.handleValueChange}
        />

        {/* Error Display */}
        {error && (
          <div className="tabs-error">
            {error.message}
          </div>
        )}

        {/* Animation Indicator */}
        {isAnimating && (
          <div className="tabs-animation-indicator" />
        )}
      </div>
    );
  }
}

export default TabsContainer;
