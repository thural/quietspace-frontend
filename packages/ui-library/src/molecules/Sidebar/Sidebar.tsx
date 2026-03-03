import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  ISidebarProps,
  ISidebarState,
  SidebarItem,
  SidebarSection
} from './interfaces/ISidebar';
import {
  createSidebarStyles,
  createResponsiveStyles,
  createSidebarAnimations
} from './styles/Sidebar.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Sidebar Component
 * 
 * Enterprise-grade sidebar component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */
class Sidebar extends React.PureComponent<ISidebarProps, ISidebarState> {
  static defaultProps: Partial<ISidebarProps> = {
    variant: 'default',
    size: 'md',
    layout: 'vertical',
    position: 'left',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading sidebar...',
    showHeader: true,
    showFooter: false,
    showSearch: false,
    showToggle: true,
    showCollapse: true,
    collapsed: false,
    fixed: false,
    sticky: false,
    width: 280,
    searchPlaceholder: 'Search...',
    emptyMessage: 'No items found',
    ariaLive: 'polite'
  };

  private sidebarRef = React.createRef<HTMLDivElement>();

  constructor(props: ISidebarProps) {
    super(props);

    this.state = {
      isMounted: false,
      sections: props.sections || props.defaultSections || [],
      items: props.items || props.defaultItems || [],
      collapsed: props.collapsed || false,
      loading: false,
      searchQuery: '',
      activeItem: undefined,
      activeSection: undefined,
      error: undefined
    };
  }

  /**
   * Component did mount - set up sidebar
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ISidebarProps): void {
    const { sections, items, collapsed } = this.props;
    const { sections: stateSections, items: stateItems, collapsed: stateCollapsed } = this.state;

    if (prevProps.sections !== sections) {
      this.setState({ sections: sections || [] });
    }

    if (prevProps.items !== items) {
      this.setState({ items: items || [] });
    }

    if (prevProps.collapsed !== collapsed) {
      this.setState({ collapsed: collapsed || false });
    }
  }

  /**
   * Component will unmount - clean up sidebar
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Handle sidebar toggle
   */
  private handleSidebarToggle = (): void => {
    const { disabled, readonly, onToggle } = this.props;
    const { collapsed } = this.state;

    if (disabled || readonly) return;

    const newCollapsed = !collapsed;
    this.setState({ collapsed: newCollapsed });
    onToggle?.(newCollapsed);
  };

  /**
   * Handle search
   */
  private handleSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, readonly, onSearch } = this.props;

    if (disabled || readonly) return;

    const query = e.target.value;
    this.setState({ searchQuery: query });
    onSearch?.(query);
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: SidebarItem): void => {
    const { disabled, readonly, onItemClick } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeItem: item });
    onItemClick?.(item);

    if (item.onClick) {
      item.onClick();
    }
  };

  /**
   * Handle section toggle
   */
  private handleSectionToggle = (section: SidebarSection): void => {
    const { disabled, readonly, onSectionToggle } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeSection: section });
    onSectionToggle?.(section);

    if (section.onToggle) {
      section.onToggle();
    }
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({
      activeItem: undefined,
      activeSection: undefined
    });
  };

  /**
   * Filter items by search query
   */
  private filterItems = (items: SidebarItem[]): SidebarItem[] => {
    const { searchQuery } = this.state;

    if (!searchQuery.trim()) {
      return items;
    }

    return items.filter(item =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  /**
   * Render sidebar item
   */
  private renderSidebarItem = (item: SidebarItem, index: number): ReactNode => {
    const { itemRender } = this.props;
    const { activeItem } = this.state;

    if (itemRender) {
      return itemRender(item, index);
    }

    const isActive = activeItem?.id === item.id;

    return (
      <Container
        key={item.id}
        variant="default"
        className={`sidebar-item ${isActive ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
        onClick={() => !item.disabled && this.handleItemClick(item)}
        role="menuitem"
        aria-selected={isActive}
        aria-disabled={item.disabled}
      >
        {item.icon && (
          <Container variant="default" className="sidebar-item-icon">
            {item.icon}
          </Container>
        )}

        <Container variant="default" className="sidebar-item-content">
          <Container variant="default" className="sidebar-item-label">
            <Text variant="body2">{item.label}</Text>
          </Container>

          {item.badge && (
            <Container variant="default" className="sidebar-item-badge">
              <Text variant="caption">{item.badge}</Text>
            </Container>
          )}
        </Container>

        {item.children && item.children.length > 0 && (
          <Container variant="default" className="sidebar-item-children">
            {item.children.map((child, childIndex) => this.renderSidebarItem(child, childIndex))}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render sidebar section
   */
  private renderSidebarSection = (section: SidebarSection, index: number): ReactNode => {
    const { sectionRender } = this.props;
    const { activeSection } = this.state;

    if (sectionRender) {
      return sectionRender(section, index);
    }

    const isActive = activeSection?.id === section.id;
    const isCollapsed = section.collapsed;

    return (
      <Container key={section.id} variant="default" className="sidebar-section">
        {section.title && (
          <Container
            variant="default"
            className="sidebar-section-header"
            onClick={() => section.collapsible && this.handleSectionToggle(section)}
            role="button"
            aria-expanded={!isCollapsed}
            aria-controls={`section-content-${section.id}`}
          >
            <Container variant="default" className="sidebar-section-title">
              {section.icon && (
                <Text variant="body2">{section.icon}</Text>
              )}
              <Text variant="body1">{section.title}</Text>
            </Container>

            {section.collapsible && (
              <Container variant="default" className="sidebar-section-toggle">
                <Text variant="body2">{isCollapsed ? '▶' : '▼'}</Text>
              </Container>
            )}
          </Container>
        )}

        <Container
          variant="default"
          className={`sidebar-section-content ${isCollapsed ? 'collapsed' : ''}`}
          id={`section-content-${section.id}`}
        >
          {section.items && section.items.map((item, itemIndex) =>
            this.renderSidebarItem(item, itemIndex)
          )}
        </Container>
      </Container>
    );
  };

  /**
   * Render header
   */
  private renderHeader = (): ReactNode => {
    const { headerRender, showToggle } = this.props;

    if (headerRender) {
      return headerRender();
    }

    return (
      <Container variant="default" className="sidebar-header">
        <Text variant="h2" className="sidebar-title">Menu</Text>

        {showToggle && (
          <Container variant="default" className="sidebar-actions">
            <Button
              variant="ghost"
              size="sm"
              className="sidebar-button"
              onClick={this.handleSidebarToggle}
              aria-label="Toggle sidebar"
              theme={this.props.theme}
            >
              <Text variant="body2">☰</Text>
            </Button>
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render search
   */
  private renderSearch = (): ReactNode => {
    const { searchRender, searchPlaceholder } = this.props;
    const { searchQuery } = this.state;

    if (searchRender) {
      return searchRender();
    }

    return (
      <Container variant="default" className="sidebar-search">
        <input
          type="text"
          className="sidebar-search-input"
          placeholder={searchPlaceholder}
          value={searchQuery}
          onChange={this.handleSearch}
          aria-label="Search sidebar items"
        />
      </Container>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): ReactNode => {
    const { footerRender } = this.props;

    if (footerRender) {
      return footerRender();
    }

    return (
      <Container variant="default" className="sidebar-footer">
        <Container variant="default" className="sidebar-footer-content">
          <Text variant="caption">© 2024 QuietSpace</Text>
        </Container>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="sidebar-loading">
        <StatusIndicator
          theme={this.props.theme}
          status="loading"
          size="sm"
          variant="subtle"
        />
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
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
          🚨 Sidebar Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          🔄 Reload
        </Button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'vertical',
      position = 'left',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showHeader = true,
      showFooter = false,
      showSearch = false,
      showToggle = true,
      showCollapse = true,
      collapsed = false,
      fixed = false,
      sticky = false,
      width,
      sections,
      items,
      emptyMessage,
      errorMessage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, searchQuery } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const sidebarStyles = createSidebarStyles(theme, {
      variant,
      size,
      layout,
      position,
      bordered,
      disabled,
      loading,
      collapsed,
      fixed,
      sticky,
      hasSections: !!(sections && sections.length === 0),
      hasItems: !!(items && items.length === 0),
      hasSearch: showSearch
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createSidebarAnimations();

    // Filter items based on search query
    const filteredSections = sections ? sections.map(section => ({
      ...section,
      items: section.items ? this.filterItems(section.items) : []
    })) : [];
    const filteredItems = items ? this.filterItems(items) : [];

    return (
      <Container
        variant="default"
        className={css`${sidebarStyles} ${responsiveStyles} ${animations}`}
        ref={this.sidebarRef}
        role="navigation"
        aria-label={ariaLabel || 'Sidebar Navigation'}
        aria-live={ariaLive}
        testId={testId}
        id={id}
      >
        {showHeader && this.renderHeader()}

        {showSearch && this.renderSearch()}

        <Container variant="default" className="sidebar-content">
          {filteredSections.length > 0 ? (
            filteredSections.map((section, index) =>
              this.renderSidebarSection(section, index)
            )
          ) : filteredItems.length > 0 ? (
            filteredItems.map((item, index) =>
              this.renderSidebarItem(item, index)
            )
          ) : (
            <Container variant="default" className="sidebar-empty">
              <Text variant="h1" className="sidebar-empty-icon">📭</Text>
              <Text variant="body1" className="sidebar-empty-text">{emptyMessage}</Text>
            </Container>
          )}
        </Container>

        {showFooter && this.renderFooter()}
      </Container>
    );
  }
}

export default Sidebar;
