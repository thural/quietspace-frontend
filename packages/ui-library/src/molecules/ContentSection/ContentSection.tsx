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
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * ContentSection Component
 * 
 * Enterprise-grade content section component with atomic composition.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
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
    const { itemRender, theme } = this.props;

    if (itemRender) {
      return itemRender(item, index);
    }

    return (
      <Container
        key={item.id}
        variant="default"
        className={`content-section-item ${item.featured ? 'featured' : ''} ${item.disabled ? 'disabled' : ''}`}
        onClick={() => !item.disabled && this.handleItemClick(item)}
        role="button"
        aria-label={item.title}
        aria-disabled={item.disabled}
      >
        <Container variant="default">
          {item.image && (
            <Image
              theme={theme}
              src={item.image}
              alt={item.title}
              fit="cover"
              className="content-item-image"
            />
          )}

          {item.icon && !item.image && (
            <Text variant="h3" className="content-item-icon">
              {item.icon}
            </Text>
          )}

          <Text variant="h4" className="content-item-title">
            {item.title}
          </Text>

          {item.description && (
            <Text variant="body2" className="content-item-description">
              {item.description}
            </Text>
          )}

          {item.content && (
            <Container variant="default" className="content-item-content">
              {item.content}
            </Container>
          )}

          {item.badge && (
            <Text variant="caption" className="content-item-badge">
              {item.badge}
            </Text>
          )}

          {/* Item Status Indicator */}
          {item.status && (
            <StatusIndicator
              theme={theme}
              status={item.status}
              text={item.statusText}
              position="absolute"
              size="xs"
              variant="subtle"
              className={css`
                top: 8px;
                right: 8px;
              `}
            />
          )}
        </Container>
      </Container>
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
        <Container variant="default">
          {category.icon && (
            <Container variant="default" className="content-category-icon">
              {category.icon}
            </Container>
          )}

          <Text variant="body2" className="content-category-name">
            {category.name}
          </Text>
        </Container>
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
      <Container variant="default"
        key={filter.id}
        className="content-section-filter"
      >
        <Text variant="caption" className={css`
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          margin-right: ${theme.spacing.xs};
        `}>
          {filter.label}
        </Text>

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
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="content-section-loading">
        <Container variant="default" className="content-section-spinner">⏳</Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Handle sort option click
   */
  private handleSortOptionClick = (sortOption: ContentSectionSortOption): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeSortOption: sortOption });
    sortOption.onClick?.();
  };

  /**
   * Render sort option
   */
  private renderSortOption = (sortOption: ContentSectionSortOption, index: number): ReactNode => {
    const { activeSortOption } = this.state;
    const isActive = activeSortOption?.id === sortOption.id;

    return (
      <Button
        key={sortOption.id}
        variant={isActive ? 'primary' : 'ghost'}
        size="sm"
        theme={this.props.theme}
        className={`content-section-sort-option ${isActive ? 'active' : ''}`}
        onClick={() => this.handleSortOptionClick(sortOption)}
      >
        <Text variant="body2">
          {sortOption.label}
        </Text>
      </Button>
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
        className={css`${contentSectionStyles} ${responsiveStyles} ${animations} `}
        ref={this.contentSectionRef}
        role="region"
        aria-label={ariaLabel || 'Content Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <Container variant="default">
          {showHeader && (
            <Container variant="default" className="content-section-header">
              <Container variant="default">
                <Text variant="h2" className="content-section-title">
                  {title}
                </Text>
                {subtitle && (
                  <Text variant="body2" className="content-section-subtitle">
                    {subtitle}
                  </Text>
                )}
              </Container>

              <Container variant="default" className="content-section-controls">
                {showFilters && filters && filters.map((filter, index) => this.renderFilter(filter, index))}
                {showSort && sortOptions && sortOptions.map((sortOption, index) => this.renderSortOption(sortOption, index))}
              </Container>
            </Container>
          )}

          {categories && categories.length > 0 && (
            <Container variant="default" className="content-section-categories">
              {categories.map((category, index) => this.renderCategory(category, index))}
            </Container>
          )}

          {showFilters && filters && filters.length > 0 && (
            <Container variant="default" className="content-section-filters">
              {filters.map((filter, index) => this.renderFilter(filter, index))}
            </Container>
          )}

          <Container variant="default" className="content-section-content">
            {items && items.length > 0 ? (
              items.map((item, index) => this.renderItem(item, index))
            ) : (
              <Container variant="default" className="content-section-empty">
                <Container variant="default" className="content-empty-icon">📭</Container>
                <Text variant="body2" className="content-empty-text">
                  {emptyMessage}
                </Text>
              </Container>
            )}
          </Container>
        </Container>
      </div>
    );
  }
}

export default ContentSection;
