/**
 * Unified Tabs Component - Consolidated Implementation
 * 
 * Consolidates all tabs implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Tabs.tsx (components/navigation/Tabs) - Pure component implementation
 * - Tabs.tsx (molecules/Tabs) - BaseClassComponent implementation with enhanced features
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import React, { PureComponent, forwardRef, ReactNode, RefObject, Children, isValidElement } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Tab color options
 */
export type TabColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Tab variant type
 */
export type TabVariant = 'default' | 'outlined' | 'filled' | 'pills';

/**
 * Tab justification type
 */
export type TabJustify = 'center' | 'start' | 'end';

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
  justify?: TabJustify;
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
 * Enhanced Tabs component props interface
 * Consolidated from all implementations
 */
export interface ITabsProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Current active tab value (controlled mode) */
  value?: string;

  /** Default active tab value (uncontrolled mode) */
  defaultValue?: string;

  /** Theme color for active tabs and indicators */
  color?: TabColor;

  /** Tab variant */
  variant?: TabVariant;

  /** Tab size */
  size?: ComponentSize;

  /** Horizontal alignment of tabs */
  justify?: TabJustify;

  /** Whether tabs should grow to fill available space */
  grow?: boolean;

  /** Whether tabs are vertical */
  vertical?: boolean;

  /** Whether to show tab indicators */
  showIndicator?: boolean;

  /** Whether tabs are animated */
  animated?: boolean;

  /** Tab items and panels */
  children: ReactNode;

  /** Whether component is disabled */
  disabled?: boolean;

  /** Whether component is loading */
  loading?: boolean;

  /** Ref for component */
  ref?: RefObject<HTMLDivElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Change handler */
  onValueChange?: (value: string) => void;

  /** Focus handlers */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Tabs component state interface
 */
export interface ITabsState {
  /** Internal active tab value */
  internalValue?: string;

  /** Whether component is mounted */
  mounted?: boolean;

  /** Whether component has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Tabs Component - Forward Ref Wrapper
 */
const UnifiedTabs = React.forwardRef<HTMLDivElement, ITabsProps>(
  (
    {
      value,
      defaultValue = '',
      color = 'primary',
      variant = 'default',
      size = 'md',
      justify = 'start',
      grow = false,
      vertical = false,
      showIndicator = true,
      animated = true,
      disabled = false,
      loading = false,
      className = '',
      testId = 'tabs',
      onValueChange,
      onFocus,
      onBlur,
      ariaLabel,
      ariaDescribedBy,
      theme,
      children,
      ...rest
    },
    ref
  ) => {
    return (
      <TabsComponent
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        color={color}
        variant={variant}
        size={size}
        justify={justify}
        grow={grow}
        vertical={vertical}
        showIndicator={showIndicator}
        animated={animated}
        disabled={disabled}
        loading={loading}
        className={className}
        testId={testId}
        onValueChange={onValueChange}
        onFocus={onFocus}
        onBlur={onBlur}
        ariaLabel={ariaLabel}
        ariaDescribedBy={ariaDescribedBy}
        theme={theme}
        children={children}
        {...rest}
      />
    );
  }
);

/**
 * Unified Tabs Component Class
 * 
 * Enterprise-grade tabs component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class TabsComponent extends PureComponent<ITabsProps, ITabsState> {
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
   * Renders Tab component
   * @param {ITabProps} props - Tab props
   * @returns {ReactNode} Rendered tab
   */
  private renderTab = (props: ITabProps): ReactNode => {
    const { value, label, leftSection, rightSection, disabled, active, onClick } = props;

    return (
      <button
        className={this.getTabButtonStyles(active || false)}
        disabled={disabled}
        onClick={() => onClick?.(value)}
        role="tab"
        aria-selected={active}
        aria-disabled={disabled}
      >
        {leftSection}
        {label}
        {rightSection}
      </button>
    );
  };

  /**
   * Renders TabPanel component
   * @param {ITabPanelProps} props - TabPanel props
   * @returns {ReactNode} Rendered tab panel
   */
  private renderTabPanel = (props: ITabPanelProps): ReactNode => {
    const { children, active } = props;

    if (!active) {
      return null;
    }

    return (
      <div
        role="tabpanel"
        className={this.getTabPanelStyles()}
        tabIndex={0}
      >
        {children}
      </div>
    );
  };

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Tabs component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Tabs component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '16px',
      sm: '20px',
      md: '24px',
      lg: '28px',
      xl: '32px'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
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
   * Handles tab click
   * @param {string} tabValue - Tab value
   */
  private handleTabClick = (tabValue: string): void => {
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
   * Processes children to extract tabs and panels
   * @returns {{ tabs: ReactNode[]; panels: ReactNode[] }} Processed children
   */
  private processChildren = (): { tabs: ReactNode[]; panels: ReactNode[] } => {
    const { children } = this.props;
    const activeValue = this.getActiveValue();
    const tabs: ReactNode[] = [];
    const panels: ReactNode[] = [];

    Children.forEach(children, (child) => {
      if (isValidElement(child)) {
        const childType = (child.type as any).name || child.type.displayName;

        if (childType === 'Tab') {
          const tabProps = child.props as ITabProps;
          const isActive = tabProps.value === activeValue;
          tabs.push(
            this.renderTab({
              ...tabProps,
              active: isActive,
              onClick: this.handleTabClick,
              theme: this.getTheme()
            })
          );
        } else if (childType === 'TabPanel') {
          const panelProps = child.props as ITabPanelProps;
          const isActive = panelProps.value === activeValue;
          panels.push(
            this.renderTabPanel({
              ...panelProps,
              active: isActive,
              theme: this.getTheme()
            })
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

    const variantMap: Record<TabVariant, string> = {
      default: css`
        background-color: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
      `,

      outlined: css`
        background-color: transparent;
        border: 2px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
      `,

      filled: css`
        background-color: ${theme.colors.background.secondary};
        border: 1px solid transparent;
        border-radius: ${theme.radius.md};
      `,

      pills: css`
        background-color: transparent;
        border: none;
        border-radius: ${theme.radius.full};
      `
    };

    return css`
      display: flex;
      flex-direction: ${vertical ? 'column' : 'row'};
      ${variantMap[variant]}
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
      
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border: 2px solid currentColor;
      }
    `;
  };

  /**
   * Gets tabs list styles
   * @returns {string} CSS styles for tabs list
   */
  private getTabsListStyles = (): string => {
    const theme = this.getTheme();
    const { justify = 'start', grow, vertical } = this.props;

    const justifyMap: Record<TabJustify, string> = {
      start: css`justify-content: flex-start;`,
      center: css`justify-content: center;`,
      end: css`justify-content: flex-end;`
    };

    return css`
      display: flex;
      flex-direction: ${vertical ? 'column' : 'row'};
      ${justifyMap[justify]}
      ${grow && css`flex: 1;`}
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm};
      border-bottom: 1px solid ${theme.colors.border.light};
      
      /* Responsive design */
      @media (max-width: 768px) {
        flex-wrap: wrap;
      }
    `;
  };

  /**
   * Gets tab button styles
   * @param {boolean} active - Whether tab is active
   * @returns {string} CSS styles for tab button
   */
  private getTabButtonStyles = (active: boolean): string => {
    const theme = this.getTheme();
    const { color = 'primary', variant = 'default', size = 'md', disabled } = this.props;

    const colorMap: Record<TabColor, string> = {
      primary: theme.colors.brand[500],
      secondary: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.semantic.info
    };

    const sizeMap: Record<ComponentSize, string> = {
      xs: '12px 16px',
      sm: '14px 18px',
      md: '16px 20px',
      lg: '18px 24px',
      xl: '20px 28px'
    };

    const variantMap: Record<TabVariant, string> = {
      default: css`
        border: none;
        border-radius: ${theme.radius.sm};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.secondary};
        }
        
        ${active && css`
          background-color: ${colorMap[color]}20;
          color: ${colorMap[color]};
          border-bottom: 2px solid ${colorMap[color]};
        `}
      `,

      outlined: css`
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.sm};
        
        &:hover:not(:disabled) {
          border-color: ${colorMap[color]};
        }
        
        ${active && css`
          border-color: ${colorMap[color]};
          background-color: ${colorMap[color]}10;
        `}
      `,

      filled: css`
        border: none;
        border-radius: ${theme.radius.sm};
        background-color: ${theme.colors.background.secondary};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.tertiary};
        }
        
        ${active && css`
          background-color: ${colorMap[color]};
          color: ${theme.colors.text.inverse};
        `}
      `,

      pills: css`
        border: none;
        border-radius: ${theme.radius.full};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.secondary};
        }
        
        ${active && css`
          background-color: ${colorMap[color]};
          color: ${theme.colors.text.inverse};
        `}
      `
    };

    return css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      padding: ${sizeMap[size || 'md']};
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${active ? colorMap[color] : theme.colors.text.primary};
      background: none;
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      ${variantMap[variant]}
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      
      &:focus-visible {
        outline: 2px solid ${colorMap[color]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Gets tab panel styles
   * @returns {string} CSS styles for tab panel
   */
  private getTabPanelStyles = (): string => {
    const theme = this.getTheme();
    const { animated = true } = this.props;

    return css`
      padding: ${theme.spacing.md};
      min-height: 200px;
      
      ${animated && css`
        animation: fadeIn ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      `}
      
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
  };

  /**
   * Renders Tab component
   * @param {ITabProps} props - Tab props
   * @returns {ReactNode} Rendered tab
   */
  private renderTab = (props: ITabProps): ReactNode => {
    const { value, label, leftSection, rightSection, disabled, active, onClick } = props;

    return (
      <button
        className={this.getTabButtonStyles(active || false)}
        disabled={disabled}
        onClick={() => onClick?.(value)}
        role="tab"
        aria-selected={active}
        aria-disabled={disabled}
      >
        {leftSection}
        {label}
        {rightSection}
      </button>
    );
  };

  /**
   * Renders TabPanel component
   * @param {ITabPanelProps} props - TabPanel props
   * @returns {ReactNode} Rendered tab panel
   */
  private renderTabPanel = (props: ITabPanelProps): ReactNode => {
    const { children, active } = props;

    if (!active) {
      return null;
    }

    return (
      <div
        role="tabpanel"
        className={this.getTabPanelStyles()}
        tabIndex={0}
      >
        {children}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered tabs element
   */
  render(): React.ReactNode {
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
    const tabsListStyles = this.getTabsListStyles();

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

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-label={ariaLabel}
        {...rest}
      >
        {/* Tabs List */}
        <div className={tabsListStyles} role="tablist">
          {tabs}
        </div>

        {/* Tab Panels */}
        <div className="tab-panels">
          {panels}
        </div>
      </div>
    );
  }
}

// Set display names for debugging
UnifiedTabs.displayName = 'Tabs';
TabsComponent.displayName = 'Tabs';

export default UnifiedTabs;
export { UnifiedTabs as Tabs };
