/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IFeatureSectionProps, 
  IFeatureSectionState, 
  FeatureItem,
  FeatureCategory,
  FeatureSectionAction
} from './interfaces/IFeatureSection';
import {
  createFeatureSectionStyles,
  createResponsiveStyles,
  createFeatureSectionAnimations
} from './styles/FeatureSection.styles';

/**
 * FeatureSection Component
 * 
 * Enterprise-grade feature section component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class FeatureSection extends React.PureComponent<IFeatureSectionProps, IFeatureSectionState> {
  static defaultProps: Partial<IFeatureSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading features...',
    showHeader: true,
    showCategories: false,
    showActions: false,
    emptyMessage: 'No features available',
    ariaLive: 'polite'
  };

  private featureSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: IFeatureSectionProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      loading: false,
      activeCategory: undefined,
      selectedItems: [],
      error: undefined
    };
  }

  /**
   * Component did mount - set up feature section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IFeatureSectionProps): void {
    const { loading, categories, items } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.categories !== categories) {
      this.setState({ 
        activeCategory: categories?.find(category => category.active) 
      });
    }

    if (prevProps.items !== items) {
      this.setState({ 
        selectedItems: items?.filter(item => item.featured) || []
      });
    }
  }

  /**
   * Component will unmount - clean up feature section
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
  private handleItemClick = (item: FeatureItem): void => {
    const { disabled, readonly, onItemClick } = this.props;

    if (disabled || readonly) return;

    // Toggle selection
    this.setState(prevState => ({
      selectedItems: prevState.selectedItems.some(selected => selected.id === item.id)
        ? prevState.selectedItems.filter(selected => selected.id !== item.id)
        : [...prevState.selectedItems, item]
    }));

    onItemClick?.(item);
    
    if (item.onClick) {
      item.onClick();
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (category: FeatureCategory): void => {
    const { disabled, readonly, onCategoryClick } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeCategory: category });
    onCategoryClick?.(category);
    
    if (category.onClick) {
      category.onClick();
    }
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: FeatureSectionAction): void => {
    const { disabled, readonly, onActionClick } = this.props;

    if (disabled || readonly) return;

    onActionClick?.(action);
    
    if (action.onClick) {
      action.onClick();
    }
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({ 
      activeCategory: undefined,
      selectedItems: []
    });
  };

  /**
   * Render item
   */
  private renderItem = (item: FeatureItem, index: number): ReactNode => {
    const { itemRender } = this.props;
    const { selectedItems } = this.state;
    const isSelected = selectedItems.some(selected => selected.id === item.id);

    if (itemRender) {
      return itemRender(item, index);
    }

    return (
      <div
        key={item.id}
        className={`feature-item ${item.featured ? 'featured' : ''} ${item.disabled ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
        onClick={() => !item.disabled && this.handleItemClick(item)}
        role="button"
        aria-label={item.title}
        aria-pressed={isSelected}
        aria-disabled={item.disabled}
      >
        {item.image && (
          <img
            src={item.image}
            alt={item.title}
            className="feature-item-image"
          />
        )}
        
        {item.icon && !item.image && (
          <div className="feature-item-icon">
            {item.icon}
          </div>
        )}
        
        <h3 className="feature-item-title">
          {item.title}
        </h3>
        
        {item.description && (
          <p className="feature-item-description">
            {item.description}
          </p>
        )}
      </div>
    );
  };

  /**
   * Render category
   */
  private renderCategory = (category: FeatureCategory, index: number): ReactNode => {
    const { categoryRender } = this.props;
    const { activeCategory } = this.state;
    const isActive = activeCategory?.id === category.id;

    if (categoryRender) {
      return categoryRender(category, index);
    }

    return (
      <div
        key={category.id}
        className={`feature-category ${isActive ? 'active' : ''} ${category.disabled ? 'disabled' : ''}`}
        onClick={() => !category.disabled && this.handleCategoryClick(category)}
        role="button"
        aria-label={category.name}
        aria-pressed={isActive}
        aria-disabled={category.disabled}
      >
        {category.icon && (
          <div className="feature-category-icon">
            {category.icon}
          </div>
        )}
        
        <span className="feature-category-name">
          {category.name}
        </span>
      </div>
    );
  };

  /**
   * Render action
   */
  private renderAction = (action: FeatureSectionAction, index: number): ReactNode => {
    const { actionsRender } = this.props;

    if (actionsRender) {
      return actionsRender([action]);
    }

    return (
      <a
        key={action.id}
        href={action.url}
        className={`feature-action ${action.variant || 'default'} ${action.disabled ? 'disabled' : ''} ${action.loading ? 'loading' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          if (!action.disabled && !action.loading) {
            this.handleActionClick(action);
          }
        }}
        role="button"
        aria-label={action.label}
        aria-disabled={action.disabled}
      >
        {action.icon && (
          <div className="feature-action-icon">
            {action.icon}
          </div>
        )}
        
        <span>
          {action.loading ? '⏳' : action.label}
        </span>
        
        {action.badge && (
          <div className="feature-action-badge">
            {action.badge}
          </div>
        )}
      </a>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="feature-section-loading">
        <div className="feature-spinner">⏳</div>
        {loadingMessage}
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
          🚨 Feature Section Error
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
      variant = 'default',
      size = 'md',
      layout = 'default',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showHeader = true,
      showCategories = false,
      showActions = false,
      title,
      subtitle,
      description,
      items,
      categories,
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

    const { isMounted, activeCategory } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const featureSectionStyles = createFeatureSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasHeader: showHeader,
      hasCategories: showCategories,
      hasActions: showActions
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createFeatureSectionAnimations();

    // Filter items by active category
    const filteredItems = activeCategory 
      ? items?.filter(item => activeCategory.items?.some(categoryItem => categoryItem.id === item.id))
      : items;

    return (
      <div
        className={css`${featureSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.featureSectionRef}
        role="region"
        aria-label={ariaLabel || 'Feature Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showHeader && (
          <div className="feature-header">
            {title && (
              <h2 className="feature-title">
                {title}
              </h2>
            )}
            
            {subtitle && (
              <h3 className="feature-subtitle">
                {subtitle}
              </h3>
            )}
            
            {description && (
              <p className="feature-description">
                {description}
              </p>
            )}
          </div>
        )}
        
        {showCategories && categories && categories.length > 0 && (
          <div className="feature-categories">
            {categories.map((category, index) => this.renderCategory(category, index))}
          </div>
        )}
        
        <div className="feature-content">
          {filteredItems && filteredItems.length > 0 ? (
            filteredItems.map((item, index) => this.renderItem(item, index))
          ) : (
            <div className="feature-section-empty">
              <div className="feature-empty-icon">📭</div>
              <div className="feature-empty-text">
                {emptyMessage}
              </div>
            </div>
          )}
        </div>
        
        {showActions && actions && actions.length > 0 && (
          <div className="feature-actions">
            {actions.map((action, index) => this.renderAction(action, index))}
          </div>
        )}
      </div>
    );
  }
}

export default FeatureSection;
