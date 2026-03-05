/**
 * Interactive Breadcrumb Component
 * 
 * Revolutionary atomic component with single responsibility for interactive breadcrumb display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveBreadcrumbProps } from './interfaces/IBreadcrumb.interactive';
import type { IBaseBreadcrumbProps, IBreadcrumbItem } from './interfaces/IBreadcrumb.base';

/**
 * Interactive Breadcrumb Component State
 */
interface IInteractiveBreadcrumbState extends IBaseComponentState {
  /** Current active item index */
  activeIndex?: number;

  /** Current breadcrumb path */
  currentPath?: string[];

  /** Whether breadcrumb is collapsed */
  collapsed?: boolean;

  /** Breadcrumb width */
  width?: number;

  /** Scroll position */
  scrollPosition?: number;

  /** Dragged item */
  draggedItem?: IBreadcrumbItem | null;

  /** Drag over index */
  dragOverIndex?: number | null;

  /** Hovered item index */
  hoveredIndex?: number | null;

  /** Focused item index */
  focusedIndex?: number | null;
}

/**
 * Interactive Breadcrumb Component - Single Responsibility: Interactive Breadcrumb Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (activeIndex, currentPath, collapsed, width, scrollPosition, draggedItem, dragOverIndex, hoveredIndex, focusedIndex)
 * - Has side effects (event handling, keyboard navigation, drag and drop, resize, scroll)
 * - Follows proper base class component decision logic
 */
export class InteractiveBreadcrumb extends BaseClassComponent<IInteractiveBreadcrumbProps, IInteractiveBreadcrumbState> {
  static displayName = 'InteractiveBreadcrumb';

  private breadcrumbRef = React.createRef<HTMLDivElement>();
  private scrollContainerRef = React.createRef<HTMLDivElement>();

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveBreadcrumbState> {
    const { items = [], collapsed = false } = this.props;

    return {
      activeIndex: items.findIndex(item => item.active),
      currentPath: items.map(item => item.key),
      collapsed,
      width: undefined,
      scrollPosition: 0,
      draggedItem: null,
      dragOverIndex: null,
      hoveredIndex: null,
      focusedIndex: null,
    };
  }

  /**
   * Handle breadcrumb item click
   */
  private handleItemClick = (item: IBreadcrumbItem, index: number): void => {
    const {
      onChange,
      onBreadcrumbClick,
      onNavigation,
      keyboardNavigable = false,
      clickable = true
    } = this.props;

    if (!clickable || item.disabled) return;

    this.safeSetState({ activeIndex: index });

    // Trigger change handlers
    onChange?.(item, index);
    onBreadcrumbClick?.(item, index);

    // Update navigation path
    const newPath = this.state.currentPath?.slice(0, index + 1) || [item.key];
    this.safeSetState({ currentPath: newPath });
    onNavigation?.(newPath);

    // Handle navigation
    if (item.href) {
      window.location.href = item.href;
    }
  };

  /**
   * Handle home click
   */
  private handleHomeClick = (): void => {
    const { onHomeClick, onNavigation, homeHref = '/' } = this.props;

    this.safeSetState({ activeIndex: -1 });
    onHomeClick?.();

    // Update navigation path
    const newPath = [homeHref];
    this.safeSetState({ currentPath: newPath });
    onNavigation?.(newPath);

    // Handle navigation
    if (homeHref) {
      window.location.href = homeHref;
    }
  };

  /**
   * Handle item hover
   */
  private handleItemHover = (item: IBreadcrumbItem, index: number): void => {
    const { hoverable = false, onItemHover } = this.props;

    if (!hoverable) return;

    this.safeSetState({ hoveredIndex: index });
    onItemHover?.(item, index);
  };

  /**
   * Handle item leave
   */
  private handleItemLeave = (item: IBreadcrumbItem, index: number): void => {
    const { hoverable = false, onItemLeave } = this.props;

    if (!hoverable) return;

    this.safeSetState({ hoveredIndex: null });
    onItemLeave?.(item, index);
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const {
      keyboardNavigable = false,
      keyboardStep = 1,
      items = [],
      onNavigation
    } = this.props;

    if (!keyboardNavigable) return;

    const { activeIndex = 0 } = this.state;
    let newIndex = activeIndex;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        newIndex = Math.max(0, activeIndex - keyboardStep);
        break;
      case 'ArrowRight':
        event.preventDefault();
        newIndex = Math.min(items.length - 1, activeIndex + keyboardStep);
        break;
      case 'Home':
        event.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        newIndex = items.length - 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeIndex >= 0 && activeIndex < items.length) {
          this.handleItemClick(items[activeIndex], activeIndex);
        }
        break;
      default:
        return;
    }

    if (newIndex !== activeIndex) {
      this.safeSetState({ activeIndex: newIndex });

      // Update navigation path
      const newPath = items.slice(0, newIndex + 1).map(item => item.key);
      this.safeSetState({ currentPath: newPath });
      onNavigation?.(newPath);
    }
  };

  /**
   * Handle drag start
   */
  private handleDragStart = (item: IBreadcrumbItem, index: number): void => {
    const { draggable = false, onDragStart } = this.props;

    if (!draggable) return;

    this.safeSetState({ draggedItem: item });
    onDragStart?.(item, index);
  };

  /**
   * Handle drag over
   */
  private handleDragOver = (index: number): void => {
    const { droppable = false } = this.props;

    if (!droppable) return;

    this.safeSetState({ dragOverIndex: index });
  };

  /**
   * Handle drop
   */
  private handleDrop = (item: IBreadcrumbItem, targetIndex: number): void => {
    const {
      droppable = false,
      onDrop,
      onDragChange,
      items = []
    } = this.props;

    if (!droppable) return;

    const { draggedItem } = this.state;
    if (!draggedItem) return;

    // Create new items array with dropped item
    const newItems = [...items];
    const draggedIndex = items.findIndex(i => i.key === draggedItem.key);

    if (draggedIndex !== -1) {
      newItems.splice(draggedIndex, 1);
      newItems.splice(targetIndex, 0, draggedItem);
    }

    this.safeSetState({
      draggedItem: null,
      dragOverIndex: null
    });

    onDrop?.(item, targetIndex);
    onDragChange?.(newItems);
  };

  /**
   * Handle scroll
   */
  private handleScroll = (): void => {
    const { scrollable = false, onBreadcrumbResize } = this.props;

    if (!scrollable || !this.scrollContainerRef.current) return;

    const scrollLeft = this.scrollContainerRef.current.scrollLeft;
    this.safeSetState({ scrollPosition: scrollLeft });

    // Calculate visible width
    const containerWidth = this.scrollContainerRef.current.clientWidth;
    onBreadcrumbResize?.(containerWidth);
  };

  /**
   * Handle collapse toggle
   */
  private handleCollapseToggle = (): void => {
    const {
      collapsible = false,
      onNavigation,
      items = []
    } = this.props;

    if (!collapsible) return;

    const { collapsed = false } = this.state;
    const newCollapsed = !collapsed;

    this.safeSetState({ collapsed: newCollapsed });

    // Update navigation path for collapsed state
    const newPath = newCollapsed ? [] : items.map(item => item.key);
    this.safeSetState({ currentPath: newPath });
    onNavigation?.(newPath);
  };

  /**
   * Render breadcrumb item
   */
  private renderBreadcrumbItem = (item: IBreadcrumbItem, index: number): ReactNode => {
    const {
      itemRender,
      separatorRender,
      separator = 'chevron',
      variant = 'default',
      size = 'md',
      disabled = false,
      interactive = false,
      hoverable = false,
      clickable = true,
      focusable = false
    } = this.props;

    const {
      activeIndex = 0,
      hoveredIndex = null,
      focusedIndex = null
    } = this.state;

    const isActive = index === activeIndex;
    const isHovered = index === hoveredIndex;
    const isFocused = index === focusedIndex;

    const itemClasses = [
      'breadcrumb-item',
      `breadcrumb-item-${variant}`,
      `breadcrumb-item-${size}`,
      isActive && 'breadcrumb-item-active',
      item.disabled && 'breadcrumb-item-disabled',
      isHovered && 'breadcrumb-item-hovered',
      isFocused && 'breadcrumb-item-focused',
      interactive && 'breadcrumb-item-interactive',
      hoverable && 'breadcrumb-item-hoverable',
      clickable && 'breadcrumb-item-clickable',
      focusable && 'breadcrumb-item-focusable'
    ].filter(Boolean).join(' ');

    const itemContent = itemRender ? itemRender(item, index) : (
      <span className="breadcrumb-item-content">
        {item.icon && <span className="breadcrumb-item-icon">{item.icon}</span>}
        {item.label}
      </span>
    );

    const itemElement = item.href ? (
      <a
        href={item.href}
        className={itemClasses}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => this.handleItemClick(item, index)}
        onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => this.handleItemHover(item, index)}
        onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => this.handleItemLeave(item, index)}
        draggable={interactive}
        onDragStart={() => this.handleDragStart(item, index)}
        onDragOver={() => this.handleDragOver(index)}
        onDrop={() => this.handleDrop(item, index)}
        aria-current={isActive ? 'page' : undefined}
      >
        {itemContent}
      </a>
    ) : (
      <button
        type="button"
        className={itemClasses}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => this.handleItemClick(item, index)}
        onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => this.handleItemHover(item, index)}
        onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => this.handleItemLeave(item, index)}
        disabled={item.disabled || disabled}
        draggable={interactive}
        onDragStart={() => this.handleDragStart(item, index)}
        onDragOver={() => this.handleDragOver(index)}
        onDrop={() => this.handleDrop(item, index)}
        aria-current={isActive ? 'page' : undefined}
      >
        {itemContent}
      </button>
    );

    return (
      <li key={item.key} className="breadcrumb-item-wrapper">
        {itemElement}
      </li>
    );
  };

  /**
   * Render breadcrumb separator
   */
  private renderSeparator = (index: number): ReactNode => {
    const { separatorRender, separator = 'chevron', variant = 'default' } = this.props;

    if (separatorRender) {
      return separatorRender(index);
    }

    const separatorClasses = [
      'breadcrumb-separator',
      `breadcrumb-separator-${variant}`,
      `breadcrumb-separator-${separator}`
    ].filter(Boolean).join(' ');

    const separatorContent = this.getSeparatorContent(separator);

    return (
      <li key={`separator-${index}`} className="breadcrumb-separator-wrapper">
        <span className={separatorClasses}>
          {separatorContent}
        </span>
      </li>
    );
  };

  /**
   * Get separator content based on separator type
   */
  private getSeparatorContent = (separator: string): ReactNode => {
    switch (separator) {
      case 'arrow':
        return '→';
      case 'slash':
        return '/';
      case 'dot':
        return '•';
      case 'chevron':
        return '›';
      case 'custom':
        return null;
      default:
        return '›';
    }
  };

  /**
   * Render home breadcrumb item
   */
  private renderHomeItem = (): ReactNode => {
    const {
      showHome = false,
      homeIcon,
      homeHref = '/',
      variant = 'default',
      size = 'md',
      disabled = false,
      interactive = false
    } = this.props;

    if (!showHome) return null;

    const { activeIndex = 0 } = this.state;
    const isActive = activeIndex === -1;

    const homeItem: IBreadcrumbItem = {
      key: 'home',
      label: homeIcon || 'Home',
      href: homeHref,
      onClick: () => this.handleHomeClick()
    };

    return this.renderBreadcrumbItem(homeItem, -1);
  };

  /**
   * Render breadcrumb ellipsis
   */
  private renderEllipsis = (items: IBreadcrumbItem[]): ReactNode => {
    const { showEllipsis = true } = this.props;

    if (!showEllipsis) return null;

    return (
      <li key="ellipsis" className="breadcrumb-ellipsis">
        <span className="breadcrumb-ellipsis-content">...</span>
      </li>
    );
  };

  /**
   * Render collapse button
   */
  private renderCollapseButton = (): ReactNode => {
    const {
      collapsible = false,
      collapseText = 'Collapse',
      expandText = 'Expand',
      showCollapseButton = false
    } = this.props;

    if (!collapsible || !showCollapseButton) return null;

    const { collapsed = false } = this.state;

    return (
      <button
        type="button"
        className="breadcrumb-collapse-button"
        onClick={this.handleCollapseToggle}
        aria-expanded={!collapsed}
        aria-label={collapsed ? expandText : collapseText}
      >
        {collapsed ? expandText : collapseText}
      </button>
    );
  };

  /**
   * Get display items after truncation
   */
  private getDisplayItems = (items: IBreadcrumbItem[]): { displayItems: IBreadcrumbItem[], hasOverflow: boolean } => {
    const { maxItems } = this.props;

    if (!maxItems || items.length <= maxItems) {
      return { displayItems: items, hasOverflow: false };
    }

    const displayItems = items.slice(-maxItems);
    return { displayItems, hasOverflow: true };
  };

  /**
   * Render interactive breadcrumb content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      items = [],
      variant = 'default',
      size = 'md',
      disabled = false,
      customSeparator,
      className,
      testId,
      style,
      ariaLabel,
      ariaDescribedBy,
      ariaLive,
      interactive = false,
      keyboardNavigable = false,
      scrollable = false
    } = this.props;

    const { displayItems, hasOverflow } = this.getDisplayItems(items);

    // Build breadcrumb classes based on props
    const breadcrumbClasses = [
      'breadcrumb',
      `breadcrumb-${variant}`,
      `breadcrumb-${size}`,
      disabled && 'breadcrumb-disabled',
      interactive && 'breadcrumb-interactive',
      keyboardNavigable && 'breadcrumb-keyboard-navigable',
      scrollable && 'breadcrumb-scrollable',
      className
    ].filter(Boolean).join(' ');

    // Breadcrumb container styles
    const containerStyle: React.CSSProperties = {
      ...style,
    };

    return (
      <nav
        data-testid={testId || 'interactive-breadcrumb'}
        className={breadcrumbClasses}
        style={containerStyle}
        ref={this.breadcrumbRef}
        aria-label={ariaLabel || 'Breadcrumb navigation'}
        aria-describedby={ariaDescribedBy}
        aria-live={ariaLive}
        role="navigation"
        onKeyDown={keyboardNavigable ? this.handleKeyDown : undefined}
        {...this.getAriaProps()}
      >
        <div className="breadcrumb-header">
          {this.renderHomeItem()}
          {this.renderCollapseButton()}
        </div>
        <div
          className="breadcrumb-content"
          ref={scrollable ? this.scrollContainerRef : undefined}
          onScroll={scrollable ? this.handleScroll : undefined}
        >
          <ol className="breadcrumb-list">
            {hasOverflow && this.renderEllipsis(items)}
            {displayItems.map((item, index) => (
              <React.Fragment key={item.key}>
                {index > 0 && this.renderSeparator(index - 1)}
                {this.renderBreadcrumbItem(item, index)}
              </React.Fragment>
            ))}
          </ol>
        </div>
      </nav>
    );
  }
}

export default InteractiveBreadcrumb;
