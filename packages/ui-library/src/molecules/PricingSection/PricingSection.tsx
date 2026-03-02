import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IPricingSectionProps,
  IPricingSectionState,
  PricingPlan,
  PricingCategory,
  PricingSectionAction
} from './interfaces/IPricingSection';
import {
  createPricingSectionStyles,
  createResponsiveStyles,
  createPricingSectionAnimations
} from './styles/PricingSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * PricingSection Component
 * 
 * Enterprise-grade pricing section component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class PricingSection extends React.PureComponent<IPricingSectionProps, IPricingSectionState> {
  static defaultProps: Partial<IPricingSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading pricing plans...',
    showHeader: true,
    showCategories: false,
    showActions: false,
    showPopular: true,
    showFeatured: true,
    showOriginalPrice: true,
    showBillingToggle: false,
    emptyMessage: 'No pricing plans available',
    ariaLive: 'polite'
  };

  private pricingSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: IPricingSectionProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      activeCategory: undefined,
      selectedPlans: [],
      billingPeriod: 'monthly',
      currentPage: 0,
      error: undefined
    };
  }

  /**
   * Component did mount - set up pricing section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IPricingSectionProps): void {
    const { loading, categories, plans } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.categories !== categories) {
      this.setState({
        activeCategory: categories?.find(category => category.active)
      });
    }

    if (prevProps.plans !== plans) {
      this.setState({
        selectedPlans: plans?.filter(plan => plan.featured) || []
      });
    }
  }

  /**
   * Component will unmount - clean up pricing section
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

    // Arrow keys for carousel navigation
    if (this.props.layout === 'carousel') {
      if (e.key === 'ArrowLeft') {
        this.previousPage();
      } else if (e.key === 'ArrowRight') {
        this.nextPage();
      }
    }
  };

  /**
   * Handle plan click
   */
  private handlePlanClick = (plan: PricingPlan): void => {
    const { disabled, readonly, onPlanClick } = this.props;

    if (disabled || readonly) return;

    // Toggle selection
    this.setState(prevState => ({
      selectedPlans: prevState.selectedPlans.some(selected => selected.id === plan.id)
        ? prevState.selectedPlans.filter(selected => selected.id !== plan.id)
        : [...prevState.selectedPlans, plan]
    }));

    onPlanClick?.(plan);

    if (plan.onClick) {
      plan.onClick();
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (category: PricingCategory): void => {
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
  private handleActionClick = (action: PricingSectionAction): void => {
    const { disabled, readonly, onActionClick } = this.props;

    if (disabled || readonly) return;

    onActionClick?.(action);

    if (action.onClick) {
      action.onClick();
    }
  };

  /**
   * Handle billing toggle
   */
  private handleBillingToggle = (billingPeriod: 'monthly' | 'yearly'): void => {
    const { disabled, readonly, onBillingToggle } = this.props;

    if (disabled || readonly) return;

    this.setState({ billingPeriod });
    onBillingToggle?.(billingPeriod);
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({
      activeCategory: undefined,
      selectedPlans: []
    });
  };

  /**
   * Navigate to next page (carousel)
   */
  private nextPage = (): void => {
    const { plans } = this.props;
    const { currentPage } = this.state;

    if (plans && plans.length > 0) {
      const maxPage = Math.ceil(plans.length / 3) - 1;
      this.setState({
        currentPage: Math.min(currentPage + 1, maxPage)
      });
    }
  };

  /**
   * Navigate to previous page (carousel)
   */
  private previousPage = (): void => {
    const { currentPage } = this.state;

    this.setState({
      currentPage: Math.max(currentPage - 1, 0)
    });
  };

  /**
   * Render price
   */
  private renderPrice = (price: number, currency?: string): ReactNode => {
    const { priceRender } = this.props;

    if (priceRender) {
      return priceRender(price, currency);
    }

    return (
      <div className="pricing-plan-price">
        <div className="pricing-price-amount">
          <span className="pricing-price-currency">{currency || '$'}</span>
          {price}
        </div>
      </div>
    );
  };

  /**
   * Render feature
   */
  private renderFeature = (feature: string, index: number): ReactNode => {
    const { featureRender } = this.props;

    if (featureRender) {
      return featureRender(feature, index);
    }

    return (
      <div key={index} className="pricing-feature">
        <span className="pricing-feature-icon">✓</span>
        <span className="pricing-feature-text">{feature}</span>
      </div>
    );
  };

  /**
   * Render plan
   */
  private renderPlan = (plan: PricingPlan, index: number): ReactNode => {
    const {
      planRender,
      showPopular,
      showFeatured,
      showOriginalPrice
    } = this.props;
    const { selectedPlans } = this.state;
    const isSelected = selectedPlans.some(selected => selected.id === plan.id);

    if (planRender) {
      return planRender(plan, index);
    }

    return (
      <div
        key={plan.id}
        className={`pricing-plan ${plan.popular ? 'popular' : ''} ${plan.featured ? 'featured' : ''} ${plan.disabled ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
        onClick={() => !plan.disabled && this.handlePlanClick(plan)}
        role="button"
        aria-label={`Pricing plan: ${plan.name}`}
        aria-pressed={isSelected}
        aria-disabled={plan.disabled}
      >
        {showPopular && plan.popular && (
          <div className="pricing-plan-popular">
            Popular
          </div>
        )}

        {showFeatured && plan.featured && (
          <div className="pricing-plan-featured">
            Featured
          </div>
        )}

        <div className="pricing-plan-header">
          <h3 className="pricing-plan-name">
            {plan.name}
          </h3>

          {plan.description && (
            <p className="pricing-plan-description">
              {plan.description}
            </p>
          )}
        </div>

        <div className="pricing-plan-price">
          {showOriginalPrice && plan.originalPrice && (
            <div className="pricing-price-original">
              {plan.currency || '$'}{plan.originalPrice}
            </div>
          )}

          {this.renderPrice(plan.price, plan.currency)}

          {plan.billingPeriod && (
            <div className="pricing-price-period">
              /{plan.billingPeriod}
            </div>
          )}
        </div>

        {plan.features && plan.features.length > 0 && (
          <div className="pricing-plan-features">
            {plan.features.map((feature, featureIndex) => this.renderFeature(feature, featureIndex))}
          </div>
        )}

        <button
          className={`pricing-plan-button ${plan.popular ? 'primary' : ''} ${plan.disabled ? 'disabled' : ''}`}
          disabled={plan.disabled}
          onClick={(e) => {
            e.stopPropagation();
            if (!plan.disabled) {
              this.handlePlanClick(plan);
            }
          }}
        >
          {plan.buttonText || 'Select Plan'}
        </button>

        {plan.badge && (
          <div className="pricing-plan-badge">
            {plan.badge}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render category
   */
  private renderCategory = (category: PricingCategory, index: number): ReactNode => {
    const { categoryRender } = this.props;
    const { activeCategory } = this.state;
    const isActive = activeCategory?.id === category.id;

    if (categoryRender) {
      return categoryRender(category, index);
    }

    return (
      <Button
        key={category.id}
        variant={isActive ? 'primary' : 'ghost'}
        size="sm"
        theme={this.props.theme}
        className={`pricing-category ${isActive ? 'active' : ''} ${category.disabled ? 'disabled' : ''}`}
        disabled={category.disabled}
        onClick={() => !category.disabled && this.handleCategoryClick(category)}
        aria-label={category.name}
        aria-pressed={isActive}
      >
        {category.icon && (
          <Container variant="default" className="pricing-category-icon">
            <Text variant="body2">{category.icon}</Text>
          </Container>
        )}

        <Text variant="body2" className="pricing-category-name">
          {category.name}
        </Text>
      </Button>
    );
  };

  /**
   * Render action
   */
  private renderAction = (action: PricingSectionAction, index: number): ReactNode => {
    const { actionsRender } = this.props;

    if (actionsRender) {
      return actionsRender([action]);
    }

    return (
      <Button
        key={action.id}
        variant={action.variant === 'primary' ? 'primary' : 'secondary'}
        size="sm"
        theme={this.props.theme}
        href={action.url}
        className={`pricing-action ${action.variant || 'default'} ${action.disabled ? 'disabled' : ''} ${action.loading ? 'loading' : ''}`}
        disabled={action.disabled || action.loading}
        onClick={(e) => {
          e.preventDefault();
          if (!action.disabled && !action.loading) {
            this.handleActionClick(action);
          }
        }}
        aria-label={action.label}
      >
        {action.icon && (
          <Container variant="default" className="pricing-action-icon">
            <Text variant="body2">{action.icon}</Text>
          </Container>
        )}

        <Text variant="body2">
          {action.loading ? '⏳' : action.label}
        </Text>

        {action.badge && (
          <Container variant="default" className="pricing-action-badge">
            <Text variant="caption">{action.badge}</Text>
          </Container>
        )}
      </Button>
    );
  };

  /**
   * Render billing toggle
   */
  private renderBillingToggle = (): ReactNode => {
    const { billingPeriod } = this.state;

    return (
      <Container variant="default" className="pricing-billing-toggle">
        <Button
          variant={billingPeriod === 'monthly' ? 'primary' : 'ghost'}
          size="sm"
          theme={this.props.theme}
          className={`billing-option ${billingPeriod === 'monthly' ? 'active' : ''}`}
          onClick={() => this.handleBillingToggle('monthly')}
        >
          <Text variant="body2">Monthly</Text>
        </Button>

        <Button
          variant={billingPeriod === 'yearly' ? 'primary' : 'ghost'}
          size="sm"
          theme={this.props.theme}
          className={`billing-option ${billingPeriod === 'yearly' ? 'active' : ''}`}
          onClick={() => this.handleBillingToggle('yearly')}
        >
          <Text variant="body2">Yearly (Save 20%)</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="pricing-section-loading">
        <Container variant="default" className="pricing-spinner">
          <Text variant="body1">⏳</Text>
        </Container>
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
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h3" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Pricing Section Error
        </Text>

        <Text variant="body1" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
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
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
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
      showBillingToggle = false,
      title,
      subtitle,
      description,
      plans,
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

    const pricingSectionStyles = createPricingSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasHeader: showHeader,
      hasCategories: showCategories,
      hasActions: showActions,
      hasPopular: this.props.showPopular,
      hasFeatured: this.props.showFeatured,
      hasOriginalPrice: this.props.showOriginalPrice,
      hasBillingToggle: showBillingToggle
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createPricingSectionAnimations();

    // Filter plans by active category
    const filteredPlans = activeCategory
      ? plans?.filter(plan => activeCategory.plans?.some(categoryPlan => categoryPlan.id === plan.id))
      : plans;

    return (
      <div
        className={css`${pricingSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.pricingSectionRef}
        role="region"
        aria-label={ariaLabel || 'Pricing Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showHeader && (
          <Container variant="default" className="pricing-header">
            {title && (
              <Text variant="h2" className="pricing-title">
                {title}
              </Text>
            )}

            {subtitle && (
              <Text variant="h3" className="pricing-subtitle">
                {subtitle}
              </Text>
            )}

            {description && (
              <Text variant="body1" className="pricing-description">
                {description}
              </Text>
            )}
          </Container>
        )}

        {showBillingToggle && this.renderBillingToggle()}

        {showCategories && categories && categories.length > 0 && (
          <Container variant="default" className="pricing-categories">
            {categories.map((category, index) => this.renderCategory(category, index))}
          </Container>
        )}

        <Container variant="default" className="pricing-content">
          {filteredPlans && filteredPlans.length > 0 ? (
            filteredPlans.map((plan, index) => this.renderPlan(plan, index))
          ) : (
            <Container variant="default" className="pricing-section-empty">
              <Container variant="default" className="pricing-empty-icon">
                <Text variant="body1">💰</Text>
              </Container>
              <Container variant="default" className="pricing-empty-text">
                <Text variant="body2">{emptyMessage}</Text>
              </Container>
            </Container>
          )}
        </Container>

        {showActions && actions && actions.length > 0 && (
          <Container variant="default" className="pricing-actions">
            {actions.map((action, index) => this.renderAction(action, index))}
          </Container>
        )}
      </div>
    );
  }
}

export default PricingSection;
