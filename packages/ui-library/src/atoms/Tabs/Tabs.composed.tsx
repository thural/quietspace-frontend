/**
 * Composed Tabs Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Button, Container)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Button from '../Button/Button.unified';
import Container from '../Container/Container';

/**
 * Tab item interface
 */
export interface ITab {
  /** Tab unique key */
  key: string;
  /** Tab label */
  label: string;
  /** Tab content */
  content: ReactNode;
  /** Whether tab is disabled */
  disabled?: boolean;
  /** Tab icon */
  icon?: ReactNode;
}

/**
 * Tabs variant type
 */
export type TabsVariant = 'default' | 'outlined' | 'pills' | 'underline';

/**
 * Tabs position type
 */
export type TabsPosition = 'top' | 'bottom' | 'left' | 'right';

/**
 * Composed Tabs component props interface
 */
export interface IComposedTabsProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Tab items */
  tabs: ITab[];

  /** Currently active tab key */
  activeTab?: string;

  /** Component variant */
  variant?: TabsVariant;

  /** Component size */
  size?: ComponentSize;

  /** Tabs position */
  position?: TabsPosition;

  /** Whether to show tab icons */
  showIcons?: boolean;

  /** Whether component is disabled */
  disabled?: boolean;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Tab change handler */
  onTabChange?: (tabKey: string) => void;

  /** Tab click handler */
  onTabClick?: (tab: ITab, event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed Tabs Component State
 */
interface IComposedTabsState {
  /** Currently active tab key */
  activeTab: string;
}

/**
 * Composed Tabs Component - Forward Ref Wrapper
 */
const ComposedTabs = forwardRef<HTMLDivElement, IComposedTabsProps>(
  (props, ref) => {
    return <ComposedTabsComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed Tabs Component Class
 * 
 * Demonstrates atomic composition by using smaller Button and Container
 * components instead of implementing everything in one large component.
 */
class ComposedTabsComponent extends PureComponent<IComposedTabsProps, IComposedTabsState> {
  static displayName = 'ComposedTabs';

  static defaultProps: Partial<IComposedTabsProps> = {
    tabs: [],
    variant: 'default',
    size: 'md',
    position: 'top',
    showIcons: true,
    disabled: false,
    className: '',
    testId: 'composed-tabs'
  };

  constructor(props: IComposedTabsProps) {
    super(props);

    this.state = {
      activeTab: props.activeTab || (props.tabs[0]?.key || '')
    };
  }

  /**
   * Handle tab click
   */
  private handleTabClick = (tab: ITab, event: React.MouseEvent<HTMLButtonElement>): void => {
    if (tab.disabled) {
      return;
    }

    this.setState({ activeTab: tab.key });
    this.props.onTabChange?.(tab.key);
    this.props.onTabClick?.(tab, event);
  };

  /**
   * Get container styles based on position
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, position = 'top', variant = 'default' } = this.props;

    const baseStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: position === 'left' || position === 'right' ? 'row' : 'column',
      gap: theme.spacing?.xs || '4px'
    };

    // Position-specific styles
    if (position === 'left' || position === 'right') {
      return {
        ...baseStyles,
        alignItems: 'flex-start'
      };
    }

    return baseStyles;
  };

  /**
   * Get tabs list styles
   */
  private getTabsListStyles = (): React.CSSProperties => {
    const { theme, position = 'top', variant = 'default' } = this.props;

    const baseStyles: React.CSSProperties = {
      display: 'flex',
      gap: theme.spacing?.xs || '4px',
      padding: theme.spacing?.xs || '4px',
      borderBottom: position === 'top' ? `1px solid ${theme.colors?.border?.light || '#e0e0e0'}` : 'none',
      borderTop: position === 'bottom' ? `1px solid ${theme.colors?.border?.light || '#e0e0e0'}` : 'none',
      borderLeft: position === 'left' ? `1px solid ${theme.colors?.border?.light || '#e0e0e0'}` : 'none',
      borderRight: position === 'right' ? `1px solid ${theme.colors?.border?.light || '#e0e0e0'}` : 'none'
    };

    // Variant-specific styles
    if (variant === 'pills') {
      return {
        ...baseStyles,
        backgroundColor: theme.colors?.background?.secondary || '#f5f5f5',
        borderRadius: theme.radius?.lg || '8px',
        padding: theme.spacing?.xs || '4px'
      };
    }

    if (variant === 'underline') {
      return {
        ...baseStyles,
        borderBottom: `2px solid ${theme.colors?.border?.light || '#e0e0e0'}`,
        borderLeft: 'none',
        borderTop: 'none',
        borderRight: 'none'
      };
    }

    return baseStyles;
  };

  /**
   * Get tab button styles
   */
  private getTabButtonStyles = (tab: ITab): React.CSSProperties => {
    const { theme, variant = 'default', size = 'md' } = this.props;
    const { activeTab } = this.state;

    const isActive = activeTab === tab.key;
    const isDisabled = tab.disabled || this.props.disabled;

    const baseStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing?.xs || '4px',
      padding: theme.spacing?.sm || '8px',
      borderRadius: theme.radius?.md || '6px',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.6 : 1,
      transition: 'all 0.2s ease'
    };

    // Variant-specific styles
    if (variant === 'outlined') {
      return {
        ...baseStyles,
        border: `1px solid ${theme.colors?.border?.light || '#e0e0e0'}`,
        backgroundColor: isActive ? '#007bff' : 'transparent',
        color: isActive ? '#ffffff' : theme.colors?.text?.primary || '#333333'
      };
    }

    if (variant === 'pills') {
      return {
        ...baseStyles,
        backgroundColor: isActive ? '#007bff' : theme.colors?.background?.secondary || '#f5f5f5',
        color: isActive ? '#ffffff' : theme.colors?.text?.primary || '#333333'
      };
    }

    if (variant === 'underline') {
      return {
        ...baseStyles,
        border: 'none',
        backgroundColor: 'transparent',
        color: isActive ? '#007bff' : theme.colors?.text?.primary || '#333333',
        borderBottom: isActive ? `2px solid #007bff` : '2px solid transparent'
      };
    }

    // Default variant
    return {
      ...baseStyles,
      backgroundColor: isActive ? '#007bff' : 'transparent',
      color: isActive ? '#ffffff' : theme.colors?.text?.primary || '#333333'
    };
  };

  /**
   * Get content panel styles
   */
  private getContentPanelStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      flex: 1,
      padding: theme.spacing?.md || '16px',
      backgroundColor: theme.colors?.background?.primary || '#ffffff',
      borderRadius: theme.radius?.md || '6px',
      border: `1px solid ${theme.colors?.border?.light || '#e0e0e0'}`
    };
  };

  /**
   * Render tab button using Button atom
   */
  private renderTabButton = (tab: ITab): ReactNode => {
    const { showIcons = true, size = 'md' } = this.props;
    const { activeTab } = this.state;

    return (
      <Button
        key={tab.key}
        variant="text"
        size={size}
        disabled={tab.disabled || this.props.disabled}
        onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
          this.handleTabClick(tab, event);
        }}
        style={this.getTabButtonStyles(tab)}
        theme={this.props.theme}
      >
        {/* Tab icon */}
        {showIcons && tab.icon && (
          <span style={{
            display: 'flex',
            alignItems: 'center'
          }}>
            {tab.icon}
          </span>
        )}

        {/* Tab label */}
        <span style={{
          fontSize: '14px',
          fontWeight: activeTab === tab.key ? '600' : '400'
        }}>
          {tab.label}
        </span>
      </Button>
    );
  };

  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      tabs,
      position = 'top',
      className = '',
      testId = 'composed-tabs',
      forwardedRef,
      theme
    } = this.props;

    const { activeTab } = this.state;

    // Find active tab content
    const activeTabContent = tabs.find(tab => tab.key === activeTab)?.content;

    // Determine layout based on position
    const isVertical = position === 'left' || position === 'right';

    return (
      <div
        ref={forwardedRef}
        className={cx('composed-tabs', className)}
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'row' : 'column'
        }}
        data-testid={testId}
      >
        {/* Tabs navigation */}
        <div style={{
          ...this.getContainerStyles(),
          ...(isVertical ? { flex: '0 0 auto' } : {})
        }}>
          {/* Tabs list */}
          <div style={this.getTabsListStyles()}>
            {tabs.map(tab => this.renderTabButton(tab))}
          </div>
        </div>

        {/* Content panel */}
        <div style={{
          ...this.getContentPanelStyles(),
          ...(isVertical ? { flex: 1 } : {})
        }}>
          {activeTabContent}
        </div>
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedTabs.displayName = 'ComposedTabs';

export default ComposedTabs;
export { ComposedTabsComponent as Tabs };
