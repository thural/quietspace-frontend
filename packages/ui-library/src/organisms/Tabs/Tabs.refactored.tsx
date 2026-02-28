/**
 * Tabs Organism - Enterprise tab navigation system
 * 
 * Composes TabList and TabPanel molecules into a complete tab organism
 * with state management, keyboard navigation, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import { getSpacing, getColor, getTypography, getRadius, getTransition } from '../../utils/utils';
import TabList from '../../molecules/tabs/TabList';
import TabPanel from '../../molecules/tabs/TabPanel';
import type { ITabsProps, ITabsState, ITabItem, TabColor, TabVariant, TabJustify, ITabProps, ITabPanelProps } from './interfaces/ITabs';

/**
 * Tabs Organism Component
 * 
 * Enterprise-grade tab navigation that composes TabList and TabPanel
 * molecules with comprehensive state management and accessibility.
 */
class Tabs extends PureComponent<ITabsProps, ITabsState> {
  static displayName = 'Tabs';

  static defaultProps: Partial<ITabsProps> = {
    defaultValue: '',
    color: 'primary',
    variant: 'default',
    size: 'md',
    justify: 'start',
    grow: false,
    vertical: false,
    showIndicator: true,
    animated: true,
    disabled: false,
    loading: false,
    className: '',
    testId: 'tabs'
  };

  constructor(props: ITabsProps) {
    super(props);

    this.state = {
      internalValue: props.defaultValue || '',
      mounted: false,
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  componentDidMount(): void {
    this.validateProps();
    this.setState({ mounted: true });
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: ITabsProps): void {
    // Update loading state if prop changed
    if (prevProps.loading !== this.props.loading) {
      this.setState({ hasError: false, error: null });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Tabs organism requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Tabs organism requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets active value
   * @returns {string} Active tab value
   */
  private getActiveValue = (): string => {
    const { value: controlledValue } = this.props;
    const { internalValue } = this.state;
    const isControlled = controlledValue !== undefined;
    return isControlled ? controlledValue : internalValue || '';
  };

  /**
   * Handles tab change
   * @param {string} tabValue - New tab value
   */
  private handleTabChange = (tabValue: string): void => {
    const { value: controlledValue, onValueChange, disabled } = this.props;
    const { internalValue } = this.state;

    if (disabled) return;

    const isControlled = controlledValue !== undefined;

    if (isControlled && onValueChange) {
      onValueChange(tabValue);
    } else if (!isControlled) {
      this.setState({ internalValue: tabValue });
    }
  };

  /**
   * Processes children to extract tab items and panels
   * @returns {{ tabs: ITabItem[]; panels: ReactNode[] }} Processed children
   */
  private processChildren = (): { tabs: ITabItem[]; panels: ReactNode[] } => {
    const { children } = this.props;
    const activeValue = this.getActiveValue();
    const tabs: ITabItem[] = [];
    const panels: ReactNode[] = [];

    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child)) {
        const childType = (child.type as any).name || (child.type as any).displayName;

        if (childType === 'Tab') {
          const tabProps = child.props as ITabProps;
          tabs.push({
            value: tabProps.value,
            label: tabProps.label,
            leftSection: tabProps.leftSection,
            rightSection: tabProps.rightSection,
            disabled: tabProps.disabled
          });
        } else if (childType === 'TabPanel') {
          const panelProps = child.props as ITabPanelProps;
          const isActive = panelProps.value === activeValue;
          panels.push(
            <TabPanel
              key={panelProps.value}
              value={panelProps.value}
              active={isActive}
              theme={this.getTheme()}
              children={panelProps.children}
            />
          );
        }
      }
    });

    return { tabs, panels };
  };

  /**
   * Gets container styles
   * @returns {string} CSS styles for container
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { variant = 'default', vertical, disabled } = this.props;

    const variantStyles: Record<TabVariant, { backgroundColor: string; border: string; borderRadius: string }> = {
      default: {
        backgroundColor: theme.colors.background.primary,
        border: `1px solid ${theme.colors.border.medium}`,
        borderRadius: getRadius(theme, 'md')
      },
      outlined: {
        backgroundColor: 'transparent',
        border: `2px solid ${theme.colors.border.medium}`,
        borderRadius: getRadius(theme, 'md')
      },
      filled: {
        backgroundColor: theme.colors.background.secondary,
        border: '1px solid transparent',
        borderRadius: getRadius(theme, 'md')
      },
      pills: {
        backgroundColor: 'transparent',
        border: 'none',
        borderRadius: getRadius(theme, 'full')
      }
    };

    const currentVariant = variantStyles[variant || 'default'];

    return `
      display: flex;
      flex-direction: ${vertical ? 'column' : 'row'};
      ${Object.entries(currentVariant).map(([key, value]) => `${key}: ${value};`).join(' ')}
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
      transition: ${getTransition(theme, 'fast')};
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border: 2px solid currentColor;
      }
    `;
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered tabs element
   */
  public override render(): ReactNode {
    const {
      className = '',
      testId = 'tabs',
      onFocus,
      onBlur,
      ariaLabel,
      theme,
      children,
      ...rest
    } = this.props;

    const { mounted } = this.state;

    // Get theme for styling
    const tabsTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      containerStyles,
      className
    ].filter(Boolean).join(' ');

    if (!mounted) {
      return (
        <div
          className={combinedClassName}
          data-testid={testId}
          {...rest}
        >
          <div className="loading-placeholder">Loading...</div>
        </div>
      );
    }

    if (this.props.loading) {
      return (
        <div
          className={combinedClassName}
          data-testid={testId}
          {...rest}
        >
          <div className="loading-spinner">⟳</div>
        </div>
      );
    }

    const { tabs, panels } = this.processChildren();
    const activeValue = this.getActiveValue();

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-label={ariaLabel}
        {...rest}
      >
        {/* Tab List Molecule */}
        <TabList
          activeValue={activeValue}
          tabs={tabs}
          orientation={this.props.vertical ? 'vertical' : 'horizontal'}
          size={this.props.size}
          variant={this.props.variant}
          color={this.props.color}
          showIndicators={this.props.showIndicator}
          animated={this.props.animated}
          onChange={this.handleTabChange}
          theme={tabsTheme}
          className="tabs-list"
          testId={`${testId}-list`}
        />

        {/* Tab Panels */}
        <div className="tab-panels">
          {panels}
        </div>
      </div>
    );
  }
}

export default Tabs;
