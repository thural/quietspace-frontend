/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITabsProps, ITabsState, TabItem, TabColor, TabVariant, TabOrientation, TabJustify } from './interfaces/ITabs';
import {
  createUnifiedTabsStyles,
  createTabsContainerStyles,
  createResponsiveStyles
} from './styles/Tabs.styles';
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
    showOverflowIndicators: false,
    color: 'primary',
    showIndicator: true,
    disabled: false,
    loading: false
  };

  private tabsListRef = createRef<HTMLDivElement>();
  private containerRef = createRef<HTMLDivElement>();

  constructor(props: ITabsProps) {
    super(props);

    const items = props.items || [];
    const initialActiveKey = props.activeKey || props.defaultActiveKey || props.value || props.defaultValue || items[0]?.key || items[0]?.value || '';

    this.state = {
      activeKey: initialActiveKey,
      isScrolling: false,
      scrollPosition: 0,
      canScrollLeft: false,
      canScrollRight: false,
      overflowTabs: [],
      visibleTabs: items,
      internalValue: props.value || props.defaultValue || '',
      mounted: false,
      hasError: false,
      error: null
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
  public override componentDidUpdate(prevProps: ITabsProps, prevState: ITabsState): void {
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
      items = [],
      children,
      size = 'md',
      variant = 'default',
      orientation = 'horizontal',
      position = 'top',
      activeKey,
      value,
      defaultActiveKey,
      defaultValue,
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
      color = 'primary',
      showIndicator = true,
      disabled = false,
      loading = false,
      onChange,
      onValueChange,
      onTabClick,
      onFocus,
      onBlur,
      className,
      testId,
      width,
      height,
      contentHeight,
      minTabWidth,
      maxTabWidth,
      tabPadding,
      contentPadding,
      ariaLabel,
      ariaDescribedBy
    } = this.props;

    const { activeKey: currentActiveKey, isScrolling, scrollPosition, canScrollLeft, canScrollRight, overflowTabs, visibleTabs } = this.state;

    if (!items && !children) {
      return null;
    }

    const tabsStyles = createUnifiedTabsStyles(theme, {
      size,
      variant,
      orientation,
      position,
      color,
      showIndicator,
      animated,
      centered,
      grow,
      justify,
      showBorder,
      scrollable,
      disabled,
      loading
    });

    const containerStyles = createTabsContainerStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);

    const activeItem = items.find(item => item.key === currentActiveKey || item.value === currentActiveKey);

    return (
      <div
        className={css`${tabsStyles} ${containerStyles} ${responsiveStyles} ${className || ''}`}
        data-testid={testId}
        ref={this.containerRef}
        style={{ width, height }}
        role="tablist"
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
      >
        <div className="tabs-list" ref={this.tabsListRef}>
          {items.map((item) => {
            const isActive = item.key === currentActiveKey || item.value === currentActiveKey;
            const isDisabled = item.disabled;
            const hasIcon = showIcons && item.icon;
            const hasBadge = showBadges && item.badge;
            const hasTooltip = showTooltips && item.tooltip;

            return (
              <button
                key={item.key}
                data-tab-key={item.key}
                className={css`tab-item ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
                onClick={() => this.handleTabClick(item)}
                disabled={isDisabled}
                title={hasTooltip ? item.tooltip : undefined}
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

        {showContent && (
          <div
            className="tabs-content"
            style={{ height: contentHeight }}
            role="tabpanel"
          >
            {activeItem && (
              <div>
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
