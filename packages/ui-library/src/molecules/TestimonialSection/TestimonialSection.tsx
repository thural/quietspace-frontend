import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  ITestimonialSectionProps,
  ITestimonialSectionState,
  TestimonialItem,
  TestimonialCategory,
  TestimonialSectionAction
} from './interfaces/ITestimonialSection';
import {
  createTestimonialSectionStyles,
  createResponsiveStyles,
  createTestimonialSectionAnimations
} from './styles/TestimonialSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Avatar from '../../atoms/Avatar';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';
import { BadgeStatus } from '../BadgeStatus';

/**
 * TestimonialSection Component
 * 
 * Enterprise-grade testimonial section component with atomic composition.
 * Refactored to use Avatar, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class TestimonialSection extends React.PureComponent<ITestimonialSectionProps, ITestimonialSectionState> {
  static defaultProps: Partial<ITestimonialSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading testimonials...',
    showHeader: true,
    showCategories: false,
    showActions: false,
    showRatings: true,
    showAuthorInfo: true,
    showVerification: true,
    showDates: true,
    emptyMessage: 'No testimonials available',
    ariaLive: 'polite'
  };

  private testimonialSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: ITestimonialSectionProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      activeCategory: undefined,
      selectedTestimonials: [],
      currentPage: 0,
      error: undefined
    };
  }

  /**
   * Component did mount - set up testimonial section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ITestimonialSectionProps): void {
    const { loading, categories, testimonials } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.categories !== categories) {
      this.setState({
        activeCategory: categories?.find(category => category.active)
      });
    }

    if (prevProps.testimonials !== testimonials) {
      this.setState({
        selectedTestimonials: testimonials?.filter(testimonial => testimonial.featured) || []
      });
    }
  }

  /**
   * Component will unmount - clean up testimonial section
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
   * Handle testimonial click
   */
  private handleTestimonialClick = (testimonial: TestimonialItem): void => {
    const { disabled, readonly, onTestimonialClick } = this.props;

    if (disabled || readonly) return;

    // Toggle selection
    this.setState(prevState => ({
      selectedTestimonials: prevState.selectedTestimonials.some(selected => selected.id === testimonial.id)
        ? prevState.selectedTestimonials.filter(selected => selected.id !== testimonial.id)
        : [...prevState.selectedTestimonials, testimonial]
    }));

    onTestimonialClick?.(testimonial);

    if (testimonial.onClick) {
      testimonial.onClick();
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (category: TestimonialCategory): void => {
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
  private handleActionClick = (action: TestimonialSectionAction): void => {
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
      selectedTestimonials: []
    });
  };

  /**
   * Navigate to next page (carousel)
   */
  private nextPage = (): void => {
    const { testimonials } = this.props;
    const { currentPage } = this.state;

    if (testimonials && testimonials.length > 0) {
      const maxPage = Math.ceil(testimonials.length / 3) - 1;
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
   * Render rating stars
   */
  private renderRating = (rating?: number): ReactNode => {
    const { showRatings, ratingRender, theme } = this.props;

    if (!showRatings || !rating) {
      return null;
    }

    if (ratingRender) {
      return ratingRender(rating);
    }

    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Text key={`star-${i}`} variant="body2" className="testimonial-star">
          ⭐
        </Text>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Text key="half-star" variant="body2" className="testimonial-star">
          ⭐
        </Text>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Text key={`empty-star-${i}`} variant="body2" className="testimonial-star-empty">
          ⭐
        </Text>
      );
    }

    return (
      <Container variant="default" className="testimonial-rating">
        {stars}
        <Text variant="caption" className="testimonial-rating-text">
          {rating.toFixed(1)}
        </Text>
      </Container>
    );
  };

  /**
   * Render testimonial
   */
  private renderTestimonial = (testimonial: TestimonialItem, index: number): ReactNode => {
    const {
      testimonialRender,
      showAuthorInfo,
      showVerification,
      showDates,
      theme
    } = this.props;
    const { selectedTestimonials } = this.state;
    const isSelected = selectedTestimonials.some(selected => selected.id === testimonial.id);

    if (testimonialRender) {
      return testimonialRender(testimonial, index);
    }

    return (
      <Container
        key={testimonial.id}
        variant="default"
        className={`testimonial-item ${testimonial.featured ? 'featured' : ''} ${isSelected ? 'selected' : ''}`}
        onClick={() => this.handleTestimonialClick(testimonial)}
        role="button"
        aria-label={`Testimonial by ${testimonial.author}`}
        aria-pressed={isSelected}
      >
        <Container variant="default" className="testimonial-quote">
          <Text variant="body1" className="testimonial-content">
            {testimonial.content}
          </Text>
        </Container>

        {this.renderRating(testimonial.rating)}

        {showAuthorInfo && (
          <Container variant="default" className="testimonial-author">
            {testimonial.authorAvatar && (
              <Avatar
                theme={theme}
                src={testimonial.authorAvatar}
                alt={testimonial.author}
                size="md"
                shape="circle"
                className="testimonial-author-avatar"
              />
            )}

            <Container variant="default" className="testimonial-author-info">
              <Text variant="h4" className="testimonial-author-name">
                {testimonial.author}
              </Text>

              {testimonial.authorTitle && (
                <Text variant="body2" className="testimonial-author-title">
                  {testimonial.authorTitle}
                </Text>
              )}

              {testimonial.authorCompany && (
                <Text variant="caption" color="secondary" className="testimonial-author-company">
                  {testimonial.authorCompany}
                </Text>
              )}
            </Container>

            {showVerification && testimonial.verified && (
              <BadgeStatus
                theme={theme}
                content="Verified"
                type="verified"
                variant="subtle"
                size="xs"
                className="testimonial-verification"
              />
            )}
          </Container>
        )}

        {showDates && testimonial.date && (
          <Text variant="caption" color="secondary" className="testimonial-date">
            {testimonial.date}
          </Text>
        )}

        {testimonial.featured && (
          <BadgeStatus
            theme={theme}
            content="Featured"
            type="featured"
            variant="solid"
            size="xs"
            position="absolute"
            className="testimonial-badge"
          />
        )}
      </Container>
    );
  };

  /**
   * Render category
   */
  private renderCategory = (category: TestimonialCategory, index: number): ReactNode => {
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
        className={`testimonial-category ${isActive ? 'active' : ''} ${category.disabled ? 'disabled' : ''}`}
        disabled={category.disabled}
        onClick={() => !category.disabled && this.handleCategoryClick(category)}
        aria-label={category.name}
        aria-pressed={isActive}
      >
        {category.icon && (
          <Container variant="default" className="testimonial-category-icon">
            <Text variant="body2">{category.icon}</Text>
          </Container>
        )}

        <Text variant="body2" className="testimonial-category-name">
          {category.name}
        </Text>
      </Button>
    );
  };

  /**
   * Render action
   */
  private renderAction = (action: TestimonialSectionAction, index: number): ReactNode => {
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
        className={`testimonial-action ${action.variant || 'default'} ${action.disabled ? 'disabled' : ''} ${action.loading ? 'loading' : ''}`}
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
          <Container variant="default" className="testimonial-action-icon">
            <Text variant="body2">{action.icon}</Text>
          </Container>
        )}

        <Text variant="body2">
          {action.loading ? '⏳' : action.label}
        </Text>

        {action.badge && (
          <Container variant="default" className="testimonial-action-badge">
            <Text variant="caption">{action.badge}</Text>
          </Container>
        )}
      </Button>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="testimonial-section-loading">
        <Container variant="default" className="testimonial-spinner">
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
          🚨 Testimonial Section Error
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
      title,
      subtitle,
      description,
      testimonials,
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

    const testimonialSectionStyles = createTestimonialSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasHeader: showHeader,
      hasCategories: showCategories,
      hasActions: showActions,
      hasRatings: this.props.showRatings,
      hasAuthorInfo: this.props.showAuthorInfo,
      hasVerification: this.props.showVerification,
      hasDates: this.props.showDates
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createTestimonialSectionAnimations();

    // Filter testimonials by active category
    const filteredTestimonials = activeCategory
      ? testimonials?.filter(testimonial => activeCategory.testimonials?.some(categoryTestimonial => categoryTestimonial.id === testimonial.id))
      : testimonials;

    return (
      <div
        className={css`${testimonialSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.testimonialSectionRef}
        role="region"
        aria-label={ariaLabel || 'Testimonial Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showHeader && (
          <Container variant="default" className="testimonial-header">
            {title && (
              <Text variant="h2" className="testimonial-title">
                {title}
              </Text>
            )}

            {subtitle && (
              <Text variant="h3" className="testimonial-subtitle">
                {subtitle}
              </Text>
            )}

            {description && (
              <Text variant="body1" className="testimonial-description">
                {description}
              </Text>
            )}
          </Container>
        )}

        {showCategories && categories && categories.length > 0 && (
          <Container variant="default" className="testimonial-categories">
            {categories.map((category, index) => this.renderCategory(category, index))}
          </Container>
        )}

        <Container variant="default" className="testimonial-content">
          {filteredTestimonials && filteredTestimonials.length > 0 ? (
            filteredTestimonials.map((testimonial, index) => this.renderTestimonial(testimonial, index))
          ) : (
            <Container variant="default" className="testimonial-section-empty">
              <Container variant="default" className="testimonial-empty-icon">
                <Text variant="body1">💬</Text>
              </Container>
              <Container variant="default" className="testimonial-empty-text">
                <Text variant="body2">{emptyMessage}</Text>
              </Container>
            </Container>
          )}
        </Container>

        {showActions && actions && actions.length > 0 && (
          <Container variant="default" className="testimonial-actions">
            {actions.map((action, index) => this.renderAction(action, index))}
          </Container>
        )}
      </div>
    );
  }
}

export default TestimonialSection;
