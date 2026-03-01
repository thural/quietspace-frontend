/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IListProps, IListState, IListItem } from './interfaces/IList';
import {
  createListStyles,
  createResponsiveStyles,
  createListAnimations
} from './styles/List.styles';

/**
 * List Component
 * 
 * Enterprise-grade list component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class List extends React.PureComponent<IListProps, IListState> {
  static defaultProps: Partial<IListProps> = {
    variant: 'default',
    size: 'md',
    layout: 'vertical',
    bordered: false,
    striped: false,
    hoverable: true,
    loading: false,
    loadingMessage: 'Loading list...',
    emptyMessage: 'No items to display',
    showHeader: false,
    showFooter: false,
    disabled: false,
    gridColumns: 1,
    gridGap: '16px',
    virtual: false,
    virtualHeight: 400,
    ariaLive: 'polite'
  };

  constructor(props: IListProps) {
    super(props);
    
    const pagination = props.pagination === false ? null : props.pagination;
    
    this.state = {
      isMounted: false,
      selectedKeys: new Set(),
      currentPage: pagination?.current || 1,
      pageSize: pagination?.pageSize || 10
    };
  }

  /**
   * Component did mount - set up list
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IListProps): void {
    const { pagination } = this.props;
    const { currentPage, pageSize } = this.state;

    const prevPagination = prevProps.pagination === false ? null : prevProps.pagination;
    const currentPagination = pagination === false ? null : pagination;

    if (prevPagination?.current !== currentPagination?.current) {
      this.setState({ currentPage: currentPagination?.current || 1 });
    }

    if (prevPagination?.pageSize !== currentPagination?.pageSize) {
      this.setState({ pageSize: currentPagination?.pageSize || 10 });
    }
  }

  /**
   * Component will unmount - clean up list
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle item click
   */
  private handleItemClick = (item: IListItem): void => {
    const { disabled, onItemClick } = this.props;

    if (disabled || item.disabled) return;

    // Update selected state
    const newSelectedKeys = new Set(this.state.selectedKeys);
    if (newSelectedKeys.has(item.key)) {
      newSelectedKeys.delete(item.key);
    } else {
      newSelectedKeys.add(item.key);
    }
    
    this.setState({ selectedKeys: newSelectedKeys });

    // Call callbacks
    item.onClick?.(item);
    onItemClick?.(item);
  };

  /**
   * Handle item action
   */
  private handleItemAction = (action: ReactNode, item: IListItem): void => {
    const { disabled, onItemAction } = this.props;

    if (disabled || item.disabled) return;

    item.onAction?.(action, item);
    onItemAction?.(action, item);
  };

  /**
   * Handle pagination change
   */
  private handlePaginationChange = (page: number, pageSize: number): void => {
    const { pagination } = this.props;

    this.setState({ currentPage: page, pageSize });
    pagination?.onChange?.(page, pageSize);
  };

  /**
   * Paginate items
   */
  private paginateItems = (items: IListItem[]): IListItem[] => {
    const { pagination } = this.props;
    const { currentPage, pageSize } = this.state;

    if (!pagination) return items;

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return items.slice(startIndex, endIndex);
  };

  /**
   * Render avatar
   */
  private renderAvatar = (item: IListItem): ReactNode => {
    const { avatarRender } = this.props;

    if (!item.avatar) return null;

    if (avatarRender) {
      return avatarRender(item.avatar, item);
    }

    return (
      <div className="list-item-avatar">
        {item.avatar}
      </div>
    );
  };

  /**
   * Render title
   */
  private renderTitle = (item: IListItem): ReactNode => {
    const { titleRender } = this.props;

    if (!item.title) return null;

    if (titleRender) {
      return titleRender(item.title, item);
    }

    return (
      <div className="list-item-title">
        {item.title}
      </div>
    );
  };

  /**
   * Render description
   */
  private renderDescription = (item: IListItem): ReactNode => {
    const { descriptionRender } = this.props;

    if (!item.description) return null;

    if (descriptionRender) {
      return descriptionRender(item.description, item);
    }

    return (
      <p className="list-item-description">
        {item.description}
      </p>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (item: IListItem): ReactNode => {
    const { actionsRender } = this.props;

    if (!item.actions || item.actions.length === 0) return null;

    if (actionsRender) {
      return actionsRender(item.actions, item);
    }

    return (
      <div className="list-item-actions">
        {item.actions.map((action, index) => (
          <button
            key={index}
            type="button"
            className="list-item-action"
            onClick={() => this.handleItemAction(action, item)}
          >
            {action}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render list item
   */
  private renderListItem = (item: IListItem, index: number): ReactNode => {
    const { itemRender, disabled } = this.props;
    const { selectedKeys } = this.state;
    const isSelected = selectedKeys.has(item.key);
    const isDisabled = disabled || item.disabled;

    if (itemRender) {
      return itemRender(item, index);
    }

    return (
      <div
        key={item.key}
        className={`list-item ${item.className || ''} ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
        onClick={() => this.handleItemClick(item)}
      >
        {this.renderAvatar(item)}
        
        <div className="list-item-content">
          {this.renderTitle(item)}
          {this.renderDescription(item)}
          {item.content}
        </div>
        
        {this.renderActions(item)}
      </div>
    );
  };

  /**
   * Render list header
   */
  private renderListHeader = (): ReactNode => {
    const { showHeader, header } = this.props;

    if (!showHeader || !header) return null;

    return (
      <div className="list-header">
        {header}
      </div>
    );
  };

  /**
   * Render list footer
   */
  private renderListFooter = (): ReactNode => {
    const { showFooter, footer } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <div className="list-footer">
        {footer}
      </div>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { pagination } = this.props;
    const { currentPage, pageSize } = this.state;

    if (!pagination) return null;

    const totalPages = Math.ceil(pagination.total / pageSize);
    const hasPrevious = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
      <div className="list-pagination">
        <div className="pagination-info">
          {pagination.showTotal && (
            <span>
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.total)} of {pagination.total} items
            </span>
          )}
        </div>
        
        <div className="pagination-controls">
          <button
            className="pagination-button"
            disabled={!hasPrevious}
            onClick={() => this.handlePaginationChange(currentPage - 1, pageSize)}
          >
            Previous
          </button>
          
          <div className="pagination-pages">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`pagination-button ${page === currentPage ? 'active' : ''}`}
                onClick={() => this.handlePaginationChange(page, pageSize)}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button
            className="pagination-button"
            disabled={!hasNext}
            onClick={() => this.handlePaginationChange(currentPage + 1, pageSize)}
          >
            Next
          </button>
          
          {pagination.showSizeChanger && (
            <select
              className="pagination-select"
              value={pageSize}
              onChange={(e) => this.handlePaginationChange(1, parseInt(e.target.value))}
            >
              {(pagination.pageSizeOptions || [10, 20, 50, 100]).map(size => (
                <option key={size} value={size}>
                  {size} / page
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="list-loading">
        <div className="list-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render empty state
   */
  private renderEmpty = (): ReactNode => {
    const { emptyMessage } = this.props;

    return (
      <div className="list-empty">
        {emptyMessage}
      </div>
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
          🚨 List Error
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
      variant = 'default',
      size = 'md',
      layout = 'vertical',
      bordered = false,
      striped = false,
      hoverable = true,
      loading = false,
      disabled = false,
      gridColumns = 1,
      gridGap = '16px',
      virtual = false,
      virtualHeight = 400,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    if (!items || items.length === 0) {
      return this.renderEmpty();
    }

    const processedItems = this.paginateItems(items);

    const listStyles = createListStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      striped,
      hoverable,
      loading,
      showHeader: this.props.showHeader,
      showFooter: this.props.showFooter,
      gridColumns,
      gridGap,
      hasPagination: !!this.props.pagination,
      hasVirtual: virtual
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createListAnimations();

    return (
      <div
        className={css`${listStyles} ${responsiveStyles} ${animations}`}
        role="list"
        aria-label={ariaLabel || 'List'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {this.renderListHeader()}
        
        <div className={`list-container ${className || ''}`}>
          <div className="list-content" layout={layout}>
            {processedItems.map((item, index) => this.renderListItem(item, index))}
          </div>
        </div>
        
        {this.renderListFooter()}
        {this.renderPagination()}
      </div>
    );
  }
}

export default List;
