/**
 * Tabs Component - Pure UI Components
 * 
 * Pure tab components that render UI without internal state management.
 * All business logic is handled by TabsContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  tabsContainerStyles,
  tabsListStyles,
  tabButtonStyles,
  tabPanelStyles,
  tabsResponsiveStyles
} from './styles';

/**
 * Individual tab item props interface
 */
export interface ITabProps {
  /** Unique identifier for the tab */
  value: string;
  /** Tab label content */
  label?: ReactNode;
  /** Left section content (icon, etc.) */
  leftSection?: ReactNode;
  /** Right section content (badge, etc.) */
  rightSection?: ReactNode;
  /** Whether the tab is disabled */
  disabled?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Whether this tab is active */
  active?: boolean;
  /** Click handler */
  onClick?: (value: string) => void;
}

/**
 * Tabs list container props interface
 */
export interface ITabsListProps {
  /** Tab items to render */
  children: ReactNode;
  /** Horizontal alignment of tabs */
  justify?: 'center' | 'start' | 'end';
  /** Whether tabs should grow to fill available space */
  grow?: boolean;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * Tab panel content props interface
 */
export interface ITabPanelProps {
  /** Value that corresponds to an active tab */
  value: string;
  /** Panel content to display when tab is active */
  children: ReactNode;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Whether this panel is active */
  active?: boolean;
}

/**
 * Main tabs component props interface
 */
export interface ITabsProps {
  /** Current active tab value (controlled mode) */
  value?: string;
  /** Theme color for active tabs and indicators */
  color?: string;
  /** Horizontal alignment of tabs */
  justify?: 'center' | 'start' | 'end';
  /** Whether tabs should grow to fill available space */
  grow?: boolean;
  /** Tab items and panels */
  children: ReactNode;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS classes */
  className?: string;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Internal active tab value from container */
  internalValue?: string;
  /** Change handler from container */
  onValueChange?: (value: string) => void;
}

/**
 * Pure Tab Component
 * 
 * Renders individual tab UI without internal state management.
 */
class Tab extends PureComponent<ITabProps> {

  static defaultProps: Partial<ITabProps> = {
    disabled: false,
    active: false,
  };

  /**
   * Handle tab click
   */
  private handleClick = (): void => {
    const { value, disabled, active, onClick } = this.props;

    if (!disabled && !active && onClick) {
      onClick(value);
    }
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const { label, leftSection, rightSection, disabled, active, theme } = this.props;

    if (!theme) {
      throw new Error('Tab component requires a theme prop');
    }

    return (
      <button
        className={tabButtonStyles(theme, active, disabled)}
        disabled={disabled}
        onClick={this.handleClick}
        role="tab"
        aria-selected={active}
        aria-disabled={disabled}
      >
        {leftSection}
        {label}
        {rightSection}
      </button>
    );
  }
}

/**
 * Pure TabsList Component
 * 
 * Renders tabs list container without internal state management.
 */
class TabsList extends PureComponent<ITabsListProps> {

  static defaultProps: Partial<ITabsListProps> = {
    justify: 'start',
    grow: false,
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const { children, justify, grow, theme } = this.props;

    if (!theme) {
      throw new Error('TabsList component requires a theme prop');
    }

    return (
      <div
        role="tablist"
        className={tabsListStyles(theme, justify, grow)}
      >
        {children}
      </div>
    );
  }
}

/**
 * Pure TabPanel Component
 * 
 * Renders tab panel content without internal state management.
 */
class TabPanel extends PureComponent<ITabPanelProps> {

  static defaultProps: Partial<ITabPanelProps> = {
    active: false,
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const { children, active, theme } = this.props;

    if (!theme) {
      throw new Error('TabPanel component requires a theme prop');
    }

    if (!active) {
      return null;
    }

    return (
      <div
        role="tabpanel"
        className={tabPanelStyles(theme, active)}
        tabIndex={0}
      >
        {children}
      </div>
    );
  }
}

/**
 * Pure Tabs Component
 * 
 * Renders tabs UI without internal state management.
 * All business logic is handled by TabsContainer.
 */
class Tabs extends PureComponent<ITabsProps> {

  static defaultProps: Partial<ITabsProps> = {
    justify: 'start',
    grow: false,
    mounted: false,
  };

  /**
   * Extract tab items from children
   */
  private getTabItems = (): ReactNode[] => {
    const { children } = this.props;

    return React.Children.toArray(children).filter((child) => {
      return React.isValidElement(child) && (child.type as any).name === 'Tab';
    });
  };

  /**
   * Extract tab panels from children
   */
  private getTabPanels = (): ReactNode[] => {
    const { children } = this.props;

    return React.Children.toArray(children).filter((child) => {
      return React.isValidElement(child) && (child.type as any).name === 'TabPanel';
    });
  };

  /**
   * Handle tab value change
   */
  private handleValueChange = (value: string): void => {
    const { onValueChange } = this.props;

    if (onValueChange) {
      onValueChange(value);
    }
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      value,
      color,
      justify,
      grow,
      children,
      theme,
      testId,
      className,
      mounted,
      internalValue,
      onValueChange,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('Tabs component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('tabs-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    const activeValue = value || internalValue;
    const tabItems = this.getTabItems();
    const tabPanels = this.getTabPanels();

    return (
      <div
        className={cx(
          'tabs-container',
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        {/* Tabs List */}
        <TabsList
          theme={theme}
          justify={justify}
          grow={grow}
        >
          {tabItems.map((child, index) => {
            if (!React.isValidElement(child)) return null;

            const childProps = child.props as any;
            return React.cloneElement(child, {
              key: childProps.value || index,
              active: childProps.value === activeValue,
              onClick: this.handleValueChange,
              theme: theme
            } as Partial<ITabProps>);
          })}
        </TabsList>

        {/* Tab Panels */}
        <div className="tabs-panels">
          {tabPanels.map((child, index) => {
            if (!React.isValidElement(child)) return null;

            const childProps = child.props as any;
            return React.cloneElement(child, {
              key: childProps.value || index,
              active: childProps.value === activeValue,
              theme: theme
            } as Partial<ITabPanelProps>);
          })}
        </div>
      </div>
    );
  }
}

// Export components
export { Tab, TabsList, TabPanel };
export default Tabs;
