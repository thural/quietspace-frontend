
import { Children, ReactNode, isValidElement } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ITabsProps, ITabProps, ITabsListProps, ITabPanelProps, ITabsState } from './interfaces';
import {
  tabsContainerStyles,
  tabsListStyles,
  tabButtonStyles,
  tabPanelStyles,
  tabsResponsiveStyles
} from './styles';

/**
 * Individual Tab component
 */
class Tab extends BaseClassComponent<ITabProps, IBaseComponentState> {
  static displayName = 'Tab';

  protected override getInitialState(): Partial<IBaseComponentState> {
    return {};
  }

  protected override renderContent(): ReactNode {
    const { value, label, leftSection, rightSection, disabled, theme } = this.props;

    return (
      <button
        className={tabButtonStyles(theme, false, undefined)}
        disabled={disabled}
      >
        {leftSection}
        {label}
        {rightSection}
      </button>
    );
  }
}

/**
 * TabsList component
 */
class TabsListInternal extends BaseClassComponent<ITabsListProps, IBaseComponentState> {
  static displayName = 'TabsListInternal';

  protected override getInitialState(): Partial<IBaseComponentState> {
    return {};
  }

  protected override renderContent(): ReactNode {
    const { children, justify, grow, theme } = this.props;

    return (
      <div className={tabsListStyles(theme, justify, grow)}>
        {children}
      </div>
    );
  }
}

/**
 * TabPanel component
 */
class TabPanelInternal extends BaseClassComponent<ITabPanelProps, IBaseComponentState> {
  static displayName = 'TabPanelInternal';

  protected override getInitialState(): Partial<IBaseComponentState> {
    return {};
  }

  protected override renderContent(): ReactNode {
    const { value, children, theme } = this.props;

    return (
      <div className={tabPanelStyles(theme, false)} style={{ display: 'none' }}>
        {children}
      </div>
    );
  }
}

/**
 * Tabs Component
 * 
 * Enterprise-grade tabs component with comprehensive theme integration,
 * animations, accessibility features, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Tabs extends BaseClassComponent<ITabsProps, ITabsState> {
  static displayName = 'Tabs';

  static defaultProps: Partial<ITabsProps> = {
    defaultValue: '',
    justify: 'start',
    grow: false,
  };

  protected override getInitialState(): Partial<ITabsState> {
    const { defaultValue = '' } = this.props;
    return {
      internalValue: defaultValue
    };
  }

  /**
   * Handle tab click
   */
  private handleTabClick = (tabValue: string): void => {
    const { value: controlledValue, onValueChange } = this.props;
    const { internalValue } = this.state;
    const isControlled = controlledValue !== undefined;

    if (isControlled && onValueChange) {
      onValueChange(tabValue);
    } else if (!isControlled) {
      this.safeSetState({ internalValue: tabValue });
    }
  };

  /**
   * Get active value
   */
  private getActiveValue = (): string => {
    const { value: controlledValue } = this.props;
    const { internalValue } = this.state;
    const isControlled = controlledValue !== undefined;
    return isControlled ? controlledValue : internalValue;
  };

  /**
   * Process children to extract tabs and panels
   */
  private processChildren = (): { tabs: ReactNode[]; panels: ReactNode[] } => {
    const { children, color, theme } = this.props;
    const activeValue = this.getActiveValue();
    const tabs: ReactNode[] = [];
    const panels: ReactNode[] = [];

    Children.forEach(children, (child) => {
      if (isValidElement(child)) {
        if (child.type === TabsListInternal) {
          const childProps = child.props as ITabsListProps;
          Children.forEach(childProps.children, (listChild) => {
            if (isValidElement(listChild) && listChild.type === Tab) {
              const tabProps = listChild.props as ITabProps;
              const isActive = tabProps.value === activeValue;
              tabs.push(
                <button
                  key={tabProps.value}
                  className={tabButtonStyles(theme, tabProps.value === activeValue, color)}
                  onClick={() => this.handleTabClick(tabProps.value)}
                  disabled={tabProps.disabled}
                >
                  {tabProps.leftSection}
                  {tabProps.label}
                  {tabProps.rightSection}
                </button>
              );
            }
          });
        } else if (child.type === TabPanelInternal) {
          const panelProps = child.props as ITabPanelProps;
          const isActive = panelProps.value === activeValue;
          panels.push(
            <div key={panelProps.value} className={tabPanelStyles(theme, panelProps.value === activeValue)}>
              {panelProps.children}
            </div>
          );
        }
      }
    });

    return { tabs, panels };
  };

  protected override renderContent(): ReactNode {
    const {
      color,
      justify,
      grow,
      className,
      testId,
      theme,
      children,
      ...props
    } = this.props;

    const { tabs, panels } = this.processChildren();

    return (
      <div
        className={cx(tabsContainerStyles(), tabsResponsiveStyles(theme), className)}
        data-testid={testId}
        {...props}
      >
        <div className={tabsListStyles(theme, justify, grow)}>
          {tabs}
        </div>
        {panels}
      </div>
    );
  }

  // Static sub-components
  static List = TabsListInternal;
  static Tab = Tab;
  static Panel = TabPanelInternal;
}

export default Tabs;
