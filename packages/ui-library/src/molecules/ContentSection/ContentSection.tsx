/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IContentSectionProps,
  IContentSectionState,
  ContentSectionItem,
  ContentSectionCategory,
  ContentSectionFilter,
  ContentSectionSortOption,
  ContentSectionPagination,
  ContentSectionAction
} from './interfaces/IContentSection';
import {
  createContentSectionStyles,
  createResponsiveStyles,
  createContentSectionAnimations
} from './styles/ContentSection.styles';

/**
 * ContentSection Component
 * 
 * Enterprise-grade content section component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class ContentSection extends React.PureComponent<IContentSectionProps, IContentSectionState> {
  static defaultProps: Partial<IContentSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading content...',
    showHeader: true,
    showFilters: false,
    showSort: false,
    showPagination: false,
    showActions: false,
    emptyMessage: 'No content available',
    ariaLive: 'polite'
  };

  private contentSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: IContentSectionProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      activeCategory: undefined,
      activeSortOption: undefined,
      currentFilters: [],
      currentPage: 1,
      error: undefined
    };
  }

  /**
   * Component did mount - set up content section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IContentSectionProps): void {
    const { loading, categories, filters, sortOptions, pagination } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.categories !== categories) {
      this.setState({
        activeCategory: categories?.find(category => category.active)
      });
    }

    if (prevProps.filters !== filters) {
      this.setState({
        currentFilters: filters || []
      });
    }

    if (prevProps.sortOptions !== sortOptions) {
      this.setState({
        activeSortOption: sortOptions?.find(option => option.active)
      });
    }

    if (prevProps.pagination !== pagination) {
      this.setState({
        currentPage: pagination?.currentPage || 1
      });
    }
  }

  /**
   * Component will unmount - clean up content section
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
   * Handle item click
   */
  private handleItemClick = (item: ContentSectionItem): void => {
    const { disabled, readonly, onItemClick } = this.props;

    if (disabled || readonly) return;

    onItemClick?.(item);

    if (item.onClick) {
      item.onClick();
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (category: ContentSectionCategory): void => {
    const { disabled, readonly, onCategoryClick } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeCategory: category });
    onCategoryClick?.(category);

    if (category.onClick) {
      category.onClick();
    }
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (filter: ContentSectionFilter, value: any): void => {
    const { disabled, readonly, onFilterChange } = this.props;

    if (disabled || readonly) return;

    const updatedFilter = { ...filter, value };
    const updatedFilters = this.state.currentFilters.map(f =>
      f.id === filter.id ? updatedFilter : f
    );

    this.setState({ currentFilters: updatedFilters });
    onFilterChange?.(updatedFilters);

    if (filter.onChange) {
      filter.onChange(value);
    }
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (sortOption: ContentSectionSortOption): void => {
    const { disabled, readonly, onSortChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeSortOption: sortOption });
    onSortChange?.(sortOption);

    if (sortOption.onClick) {
      sortOption.onClick();
    }
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const { disabled, readonly, pagination } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentPage: page });
    pagination?.onPageChange?.(page);
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({
      activeCategory: undefined,
      activeSortOption: undefined
    });
  };

  /**
   * Render content item
   */
  private renderItem = (item: ContentSectionItem, index: number): ReactNode => {
    const { itemRender } = this.props;

    if (itemRender) {
      return itemRender(item, index);
    }

    return (
      <div
        key={item.id}
        className={`content-section-item ${item.featured ? 'featured' : ''} ${item.disabled ? 'disabled' : ''}`}
        onClick={() => !item.disabled && this.handleItemClick(item)}
        role="button"
        aria-label={item.title}
        aria-disabled={item.disabled}
      >
        {item.image && (
          <img
            src={item.image}
            alt={item.title}
            className="content-item-image"
          />
        )}

        {item.icon && !item.image && (
          <div className="content-item-icon">
            {item.icon}
          </div>
        )}

        <h3 className="content-item-title">
          {item.title}
        </h3>

        {item.description && (
          <p className="content-item-description">
            {item.description}
          </p>
        )}

        {item.content && (
          <div className="content-item-content">
            {item.content}
          </div>
        )}

        {item.badge && (
          <div className="content-item-badge">
            {item.badge}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render category
   */
  private renderCategory = (category: ContentSectionCategory, index: number): ReactNode => {
    const { categoryRender } = this.props;
    const { activeCategory } = this.state;
    const isActive = activeCategory?.id === category.id;

    if (categoryRender) {
      return categoryRender(category, index);
    }

    return (
      <div
        key={category.id}
        className={`content-section-category ${isActive ? 'active' : ''} ${category.disabled ? 'disabled' : ''}`}
        onClick={() => !category.disabled && this.handleCategoryClick(category)}
        role="button"
        aria-label={category.name}
        aria-pressed={isActive}
        aria-disabled={category.disabled}
      >
        {category.icon && (
          <div className="content-category-icon">
            {category.icon}
          </div>
        )}

        <span className="content-category-name">
          {category.name}
        </span>
      </div>
    );
  };

  /**
   * Render filter
   */
  private renderFilter = (filter: ContentSectionFilter, index: number): ReactNode => {
    const { filterRender, theme } = this.props;
    const { currentFilters } = this.state;
    const currentFilter = currentFilters.find(f => f.id === filter.id);

    if (filterRender) {
      return filterRender([filter]);
    }

    return (
      <div
        key={filter.id}
        className="content-section-filter"
      >
        <label className={css`
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          margin-right: ${theme.spacing.xs};
        `}>
          {filter.label}
        </label>

        {filter.type === 'select' ? (
          <select
            value={currentFilter?.value || filter.value}
            onChange={(e) => this.handleFilterChange(filter, e.target.value)}
            disabled={filter.disabled}
            className={css`
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              background: ${theme.colors.background.primary};
              border: 1px solid ${theme.colors.border.light};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.primary};
            `}
          >
            {filter.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : filter.type === 'text' ? (
          <input
            type="text"
            value={currentFilter?.value || filter.value}
            onChange={(e) => this.handleFilterChange(filter, e.target.value)}
            placeholder={filter.placeholder}
            disabled={filter.disabled}
            className={css`
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              background: ${theme.colors.background.primary};
              border: 1px solid ${theme.colors.border.light};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.primary};
            `}
          />
        ) : null}
      </div>
    );
  };
      <div className={css`
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.semibold};
        margin-bottom: ${theme.spacing.sm};
      `}>
  🚨 Content Section Error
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
      </div >
    );
  };

  public override render(): ReactNode {
  const {
    theme,
    variant = 'default',
    size = 'md',
    layout = 'default',
    bordered = false,
    disabled = false,
    readonly = false,
    loading = false,
    showHeader = true,
    showFilters = false,
    showSort = false,
    showPagination = false,
    showActions = false,
    title,
    subtitle,
    items,
    categories,
    filters,
    sortOptions,
    pagination,
    actions,
    emptyMessage,
    errorMessage,
    className,
    testId,
    id,
    ariaLabel,
    ariaDescribedBy,
    ariaLive = 'polite'
  } = this.props;

  const { isMounted, activeCategory, activeSortOption, currentFilters, currentPage } = this.state;

  if (!isMounted) {
    return null;
  }

  if (loading) {
    return this.renderLoading();
  }

  const contentSectionStyles = createContentSectionStyles(theme, {
    variant,
    size,
    layout,
    bordered,
    disabled,
    loading,
    hasHeader: showHeader,
    hasFilters: showFilters,
    hasSort: showSort,
    hasPagination: showPagination,
    hasActions: showActions
  });
  const responsiveStyles = createResponsiveStyles(theme);
  const animations = createContentSectionAnimations();

  return (
    <div
      className={css`${contentSectionStyles} ${responsiveStyles} ${animations}`}
      ref={this.contentSectionRef}
      role="region"
      aria-label={ariaLabel || 'Content Section'}
      aria-live={ariaLive}
      data-testid={testId}
      id={id}
    >
      {showHeader && (
        <div className="content-section-header">
          <div>
            <h2 className="content-section-title">
              {title}
            </h2>
            {subtitle && (
              <p className="content-section-subtitle">
                {subtitle}
              </p>
            )}
          </div>

          <div className="content-section-controls">
            {showFilters && filters && filters.map((filter, index) => this.renderFilter(filter, index))}
            {showSort && sortOptions && sortOptions.map((sortOption, index) => this.renderSortOption(sortOption, index))}
          </div>
        </div>
      )}

      {categories && categories.length > 0 && (
        <div className="content-section-categories">
          {categories.map((category, index) => this.renderCategory(category, index))}
        </div>
      )}

      {showFilters && filters && filters.length > 0 && (
        <div className="content-section-filters">
          {filters.map((filter, index) => this.renderFilter(filter, index))}
        </div>
      )}

      <div className="content-section-content">
        {items && items.length > 0 ? (
          items.map((item, index) => this.renderItem(item, index))
        ) : (
          <div className="content-section-empty">
            <div className="content-empty-icon">📭</div>
            <div className="content-empty-text">
              {emptyMessage}
            </div>
          </div>
        )}
      </div>
}

      export default ContentSection;
