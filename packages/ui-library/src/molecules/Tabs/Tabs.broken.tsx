/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITabsProps, ITabsState, TabItem } from './interfaces/ITabs';
import {
  createTabsStyles,
  createTabsContainerStyles,
  createTabsListStyles,
  createTabItemStyles,
  createTabsContentStyles,
  createTabPanelStyles,
  createScrollIndicatorStyles,
  createResponsiveStyles
} from './styles/Tabs.styles';

/**
 * Tabs Component
 * 
 * Enterprise-grade tabs navigation component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Tabs extends PureComponent<ITabsProps, ITabsState> {
  static defaultProps: Partial<ITabsProps> = {
    size: 'md',
    variant: 'default',
    orientation: 'horizontal',
    position: 'top',
    showContent: true,
    animated: true,
    centered: false,
    grow: false,
    justify: false,
    showBorder: true,
    showIcons: true,
    showBadges: true,
    showTooltips: true,
    scrollable: false,
    showOverflowIndicators: false
  };

  private tabsListRef = createRef<HTMLDivElement>();
  private containerRef = createRef<HTMLDivElement>();

  constructor(props: ITabsProps) {
    super(props);

    const initialActiveKey = props.activeKey || props.defaultActiveKey || props.items[0]?.key || '';

    this.state = {
      activeKey: initialActiveKey,
      isScrolling: false,
      scrollPosition: 0,
      canScrollLeft: false,
      canScrollRight: false,
      overflowTabs: [],
      visibleTabs: props.items || []
    };
  }

  /**
   * Component did mount - set up initial state
   */
  public override componentDidMount(): void {
    this.updateScrollState();
    window.addEventListener('resize', this.handleResize);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ITabsProps, prevState: ITabsState): void => {
  if (prevProps.activeKey !== this.props.activeKey && this.props.activeKey) {
    this.setState({ activeKey: this.props.activeKey });
  }

  if (prevProps.items !== this.props.items) {
    this.setState({
      visibleTabs: this.props.items || [],
      overflowTabs: []
    }, () => {
      this.updateScrollState();
    });
  }

  if (prevState.activeKey !== this.state.activeKey) {
    this.scrollToActiveTab();
  }
}

  /**
   * Component will unmount - clean up event listeners
   */
  public override componentWillUnmount(): void {
  window.removeEventListener('resize', this.handleResize);
}

  /**
   * Handle window resize
   */
  private handleResize = (): void => {
  this.updateScrollState();
};

  /**
   * Update scroll state
   */
  private updateScrollState = (): void => {
  if (!this.tabsListRef.current) return;

  const { scrollWidth, scrollLeft, clientWidth } = this.tabsListRef.current;
  const canScrollLeft = scrollLeft > 0;
  const canScrollRight = scrollLeft < scrollWidth - clientWidth;

  this.setState({
    canScrollLeft,
    canScrollRight
  });
};

  /**
   * Scroll to active tab
   */
  private scrollToActiveTab = (): void => {
  if (!this.tabsListRef.current) return;

  const activeTab = this.tabsListRef.current.querySelector(`[data-tab-key="${this.state.activeKey}"]`) as HTMLElement;
  if (activeTab) {
    const { offsetLeft, offsetWidth } = activeTab;
    const { scrollLeft, clientWidth } = this.tabsListRef.current;

    if (offsetLeft < scrollLeft) {
      this.tabsListRef.current.scrollTo({ left: offsetLeft, behavior: 'smooth' });
    } else if (offsetLeft + offsetWidth > scrollLeft + clientWidth) {
      this.tabsListRef.current.scrollTo({ left: offsetLeft + offsetWidth - clientWidth, behavior: 'smooth' });
    }
  }
};

  /**
   * Handle tab click
   */
  private handleTabClick = (item: TabItem): void => {
  if (item.disabled) return;

  const { controlled, onChange, onTabClick } = this.props;

  if (!controlled) {
    this.setState({ activeKey: item.key });
  }

  if (onChange) {
    onChange(item.key, item);
  }

  if (onTabClick) {
    onTabClick(item);
  }

  if (item.onClick) {
    item.onClick(item);
  }
};

  /**
   * Handle scroll left
   */
  private handleScrollLeft = (): void => {
  if (!this.tabsListRef.current) return;

  const { scrollLeft } = this.tabsListRef.current;
  this.tabsListRef.current.scrollTo({
    left: Math.max(0, scrollLeft - 200),
    behavior: 'smooth'
  });
};

  /**
   * Handle scroll right
   */
  private handleScrollRight = (): void => {
  if (!this.tabsListRef.current) return;

  const { scrollLeft, scrollWidth, clientWidth } = this.tabsListRef.current;
  this.tabsListRef.current.scrollTo({
    left: Math.min(scrollWidth - clientWidth, scrollLeft + 200),
    behavior: 'smooth'
  });
};

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
  const { theme } = this.props;

  return (
    <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
      <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
        🚨 Tabs Error
      </div>

      <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
        {error.message}
      </p>

      <button
        onClick={() => window.location.reload()}
        className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
      >
        🔄 Reload
      </button>
    </div>
  );
};

  public override render(): ReactNode {
  const {
    theme,
    items,
    size = 'md',
    variant = 'default',
    orientation = 'horizontal',
    position = 'top',
    showContent = true,
    animated = true,
    centered = false,
    grow = false,
    justify = false,
    showBorder = true,
    showIcons = true,
    showBadges = true,
    showTooltips = true,
    scrollable = false,
    showOverflowIndicators = false,
    className,
    testId,
    width,
    height,
    contentHeight,
    minTabWidth,
    maxTabWidth,
    tabPadding,
    contentPadding
  } = this.props;

  const { activeKey, canScrollLeft, canScrollRight } = this.state;

  const containerStyles = createTabsContainerStyles(theme, {
    orientation,
    position,
    showContent,
    animated,
    centered,
    grow,
    justify,
    showBorder,
    scrollable,
    showOverflowIndicators
  });
  const tabsListStyles = createTabsListStyles(theme, {
    orientation,
    position,
    showContent,
    animated,
    centered,
    grow,
    justify,
    showBorder,
    scrollable,
    showOverflowIndicators
  });
  const tabItemStyles = createTabItemStyles(theme, {
    size,
    variant,
    orientation,
    position,
    showContent,
    animated,
    centered,
    grow,
    justify,
    showBorder,
    scrollable,
    showOverflowIndicators
  });
  const tabsContentStyles = createTabsContentStyles(theme, {
    orientation,
    position,
    showContent,
    animated,
    centered,
    grow,
    justify,
    showBorder,
    scrollable,
    showOverflowIndicators
  });
  const tabPanelStyles = createTabPanelStyles(theme);
  const scrollIndicatorStyles = createScrollIndicatorStyles(theme);
  const responsiveStyles = createResponsiveStyles(theme);

  const activeItem = items.find(item => item.key === activeKey);

  return (
    <div
      className={css`
          ${containerStyles}
          ${responsiveStyles}
          ${className || ''}
        `}
      data-testid={testId}
      ref={this.containerRef}
      style={{ width, height }}
    >
      <div className={tabsListStyles} ref={this.tabsListRef}>
        {items.map((item) => {
          const isActive = item.key === activeKey;
          const isDisabled = item.disabled;
          const hasIcon = showIcons && item.icon;
          const hasBadge = showBadges && item.badge;
          const hasTooltip = showTooltips && item.tooltip;

          return (
            <button
              key={item.key}
              data-tab-key={item.key}
              className={css`
                  ${tabItemStyles}
                  ${isActive ? 'active' : ''}
                  ${isDisabled ? 'disabled' : ''}
                `}
              onClick={() => this.handleTabClick(item)}
              disabled={isDisabled}
              title={hasTooltip ? item.tooltip : undefined}
              style={{
                minWidth: minTabWidth,
                maxWidth: maxTabWidth,
                padding: tabPadding
              }}
              aria-selected={isActive}
              aria-disabled={isDisabled}
              role="tab"
            >
              {hasIcon && (
                <span className="tab-icon">
                  {item.icon}
                </span>
              )}

              <span>{item.label}</span>

              {hasBadge && (
                <span className="tab-badge">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {showOverflowIndicators && scrollable && (
        <>
          {canScrollLeft && (
            <button
              className={css`
                  ${scrollIndicatorStyles}
                  left
                `}
              onClick={this.handleScrollLeft}
              aria-label="Scroll left"
            >
              ←
            </button>
          )}

          {canScrollRight && (
            <button
              className={css`
                  ${scrollIndicatorStyles}
                  right
                `}
              onClick={this.handleScrollRight}
              aria-label="Scroll right"
            >
              →
            </button>
          )}
        </>
      )}

      {showContent && (
        <div
          className={tabsContentStyles}
          style={{ height: contentHeight, padding: contentPadding }}
          role="tabpanel"
        >
          {activeItem && (
            <div className={tabPanelStyles}>
              {activeItem.render ? activeItem.render(activeItem, true) : activeItem.content}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
}

export default Tabs;
