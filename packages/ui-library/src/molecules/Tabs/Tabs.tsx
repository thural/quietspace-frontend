/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITabsProps, ITabsState, TabItem } from './interfaces/ITabs';

/**
 * Tabs Component - Simplified Working Version
 * 
 * Enterprise-grade tabs navigation component with theme integration
 * and responsive design. Follows class-based architecture.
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
      className,
      testId,
      width,
      height,
      contentHeight
    } = this.props;

    const { activeKey } = this.state;

    const containerStyles = css`
      display: flex;
      width: 100%;
      height: 100%;
      ${orientation === 'vertical' ? css`flex-direction: row;` : css`flex-direction: column;`}
    `;

    const tabsListStyles = css`
      display: flex;
      ${orientation === 'vertical' ? css`flex-direction: column; border-right: 1px solid ${theme.colors.border.light};` : css`flex-direction: row; border-bottom: 1px solid ${theme.colors.border.light};`}
      ${centered ? css`justify-content: center;` : ''}
      ${grow ? css`.tab-item { flex: 1; }` : ''}
    `;

    const tabItemStyles = css`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
      user-select: none;
      
      &:hover {
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.secondary};
      }
      
      &.active {
        color: ${theme.colors.brand[500]};
        ${variant === 'underline' ? css`border-bottom: 2px solid ${theme.colors.brand[500]};` : ''}
        ${variant === 'pills' ? css`background: ${theme.colors.brand[500]}; color: ${theme.colors.text.inverse};` : ''}
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      
      .tab-icon {
        margin-right: ${theme.spacing.xs};
      }
      
      .tab-badge {
        margin-left: ${theme.spacing.xs};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        font-size: ${theme.typography.fontSize.xs};
        padding: 2px 6px;
        border-radius: ${theme.radius.sm};
      }
    `;

    const tabsContentStyles = css`
      flex: 1;
      padding: ${theme.spacing.lg};
      background: ${theme.colors.background.primary};
      
      ${animated ? css`
        animation: fadeIn 0.3s ease;
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` : ''}
    `;

    const activeItem = items.find(item => item.key === activeKey);

    return (
      <div 
        className={css`${containerStyles} ${className || ''}`}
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
                className={css`${tabItemStyles} ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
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
            className={tabsContentStyles}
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
