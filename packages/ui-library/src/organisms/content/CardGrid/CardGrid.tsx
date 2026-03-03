/**
 * CardGrid Organism - Grid layout with Card molecules
 * 
 * Provides comprehensive card grid functionality with responsive design,
 * filtering, and pagination. Built using Card molecules and atomic
 * components for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';
import Card from '../../Card/Card';

/**
 * Card grid item interface
 */
export interface ICardGridItem {
  /** Item unique identifier */
  id: string;

  /** Card title */
  title: string;

  /** Card subtitle */
  subtitle?: string;

  /** Card description */
  description?: string;

  /** Card image */
  image?: string;

  /** Card footer content */
  footer?: ReactNode;

  /** Card click handler */
  onClick?: () => void;

  /** Whether card is featured */
  featured?: boolean;

  /** Card badge */
  badge?: string | number;

  /** Card variant */
  variant?: 'default' | 'featured' | 'compact';
}

/**
 * Card grid filter configuration
 */
export interface ICardGridFilter {
  /** Filter unique identifier */
  id: string;

  /** Filter label */
  label: string;

  /** Filter options */
  options: { label: string; value: string }[];

  /** Current filter value */
  value: string;

  /** Filter change handler */
  onChange?: (value: string) => void;
}

/**
 * CardGrid props interface
 */
export interface ICardGridProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Grid items */
  items: ICardGridItem[];

  /** Available filters */
  filters?: ICardGridFilter[];

  /** Component size */
  size?: ComponentSize;

  /** Grid columns */
  columns?: number;

  /** Responsive columns */
  responsiveColumns?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };

  /** Grid gap */
  gap?: 'sm' | 'md' | 'lg' | 'xl';

  /** Show item badges */
  showBadges?: boolean;

  /** Loading state */
  loading?: boolean;

  /** Empty state message */
  emptyMessage?: string;

  /** Load more handler */
  onLoadMore?: () => void;

  /** Has more items */
  hasMore?: boolean;

  /** Theme tokens */
  theme?: ThemeTokens;
}

/**
 * CardGrid state interface
 */
export interface ICardGridState {
  /** Component loading state */
  isLoading?: boolean;

  /** Component error state */
  hasError?: boolean;

  /** Error information */
  error?: Error | null;

  /** Active filters */
  activeFilters: Record<string, string>;
}

/**
 * CardGrid Organism Component
 * 
 * Enterprise-grade card grid organism with molecular composition
 * and comprehensive interaction patterns.
 */
export class CardGrid extends PureComponent<ICardGridProps, ICardGridState> {
  static displayName = 'CardGrid';

  static defaultProps: Partial<ICardGridProps> = {
    size: 'md',
    columns: 3,
    gap: 'md',
    showBadges: true,
    loading: false,
    emptyMessage: 'No cards found',
    hasMore: false
  };

  constructor(props: ICardGridProps) {
    super(props);

    // Initialize active filters
    const activeFilters: Record<string, string> = {};
    props.filters?.forEach(filter => {
      if (filter.value) {
        activeFilters[filter.id] = filter.value;
      }
    });

    this.state = {
      isLoading: props.loading,
      hasError: false,
      error: null,
      activeFilters
    };
  }

  /**
   * Get grid container styles
   */
  private getGridStyles = (): React.CSSProperties => {
    const { theme, columns = 3, gap = 'md' } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const gapMap = {
      sm: currentTheme.spacing.sm,
      md: currentTheme.spacing.md,
      lg: currentTheme.spacing.lg,
      xl: currentTheme.spacing.xl
    };

    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gap: gapMap[gap],
      padding: currentTheme.spacing.lg,
      backgroundColor: currentTheme.colors.neutral[50],
      borderRadius: currentTheme.radius.lg
    };
  };

  /**
   * Get responsive grid styles
   */
  private getResponsiveStyles = (): React.CSSProperties => {
    const { theme, responsiveColumns } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    if (!responsiveColumns) {
      return {};
    }

    return {
      '@media (max-width: 576px)': {
        gridTemplateColumns: `repeat(${responsiveColumns.xs || 1}, 1fr)`
      },
      '@media (max-width: 768px)': {
        gridTemplateColumns: `repeat(${responsiveColumns.sm || 2}, 1fr)`
      },
      '@media (max-width: 992px)': {
        gridTemplateColumns: `repeat(${responsiveColumns.md || 3}, 1fr)`
      },
      '@media (max-width: 1200px)': {
        gridTemplateColumns: `repeat(${responsiveColumns.lg || 4}, 1fr)`
      },
      '@media (min-width: 1201px)': {
        gridTemplateColumns: `repeat(${responsiveColumns.xl || 5}, 1fr)`
      }
    };
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (filterId: string, value: string): void => {
    const { filters } = this.props;

    this.setState(prevState => ({
      activeFilters: {
        ...prevState.activeFilters,
        [filterId]: value
      }
    }));

    // Call external Filter Handler
    const filter = filters?.find(f => f.id === filterId);
    filter?.onChange?.(value);
  };

  /**
   * Convert grid items to Card components
   */
  private convertToCards = (): ReactNode[] => {
    const {
      items,
      showBadges = true,
      theme
    } = this.props;
    const { activeFilters } = this.state;

    return items.map(item => (
      <Card
        key={item.id}
        title={item.title}
        subtitle={item.subtitle}
        description={item.description}
        image={item.image}
        footer={item.footer}
        variant={item.variant}
        featured={item.featured}
        badge={showBadges ? item.badge : undefined}
        onClick={item.onClick}
        theme={theme}
      />
    ));
  };

  /**
   * Render filters
   */
  private renderFilters = (): ReactNode => {
    const { filters, theme } = this.props;
    const { activeFilters } = this.state;
    const currentTheme = theme || ({} as ThemeTokens);

    if (!filters || filters.length === 0) {
      return null;
    }

    return (
      <Container variant="default" style={{
        display: 'flex',
        gap: currentTheme.spacing.md,
        marginBottom: currentTheme.spacing.lg,
        flexWrap: 'wrap'
      }}>
        {filters.map(filter => (
          <Container key={filter.id} variant="default">
            <Text variant="body2" style={{
              marginRight: currentTheme.spacing.sm,
              color: currentTheme.colors.text.secondary
            }}>
              {filter.label}:
            </Text>
            <select
              value={activeFilters[filter.id] || ''}
              onChange={(e) => this.handleFilterChange(filter.id, e.target.value)}
              style={{
                padding: currentTheme.spacing.xs,
                border: `1px solid ${currentTheme.colors.neutral[300]}`,
                borderRadius: currentTheme.radius.sm,
                backgroundColor: currentTheme.colors.neutral.white
              }}
            >
              <option value="">All</option>
              {filter.options.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Container>
        ))}
      </Container>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
    const { emptyMessage = 'No cards found', theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{
        textAlign: 'center',
        padding: currentTheme.spacing['2xl'],
        color: currentTheme.colors.text.secondary
      }}>
        <Text variant="h4" style={{
          marginBottom: currentTheme.spacing.md,
          color: currentTheme.colors.text.primary
        }}>
          No Cards Found
        </Text>
        <Text variant="body1" style={{ color: currentTheme.colors.text.secondary }}>
          {emptyMessage}
        </Text>
      </Container>
    );
  };

  /**
   * Render load more button
   */
  private renderLoadMore = (): ReactNode => {
    const { onLoadMore, hasMore = false, theme } = this.props;
    const { isLoading } = this.state;
    const currentTheme = theme || ({} as ThemeTokens);

    if (!onLoadMore || !hasMore) {
      return null;
    }

    return (
      <Container variant="default" style={{
        textAlign: 'center',
        marginTop: currentTheme.spacing.xl
      }}>
        <Button
          variant="secondary"
          size="lg"
          disabled={isLoading}
          onClick={onLoadMore}
          theme={theme}
        >
          {isLoading ? 'Loading...' : 'Load More'}
        </Button>
      </Container>
    );
  };

  /**
   * Render CardGrid organism
   */
  public render(): ReactNode {
    const {
      items,
      size = 'md',
      columns = 3,
      gap = 'md',
      className = '',
      testId,
      theme
    } = this.props;

    const { isLoading } = this.state;

    return (
      <Container
        variant="default"
        className={cx('card-grid', className)}
        style={{ ...this.getGridStyles(), ...this.getResponsiveStyles() }}
        testId={testId}
        theme={theme}
      >
        {this.renderFilters()}

        {isLoading ? (
          <Container variant="default" style={{ textAlign: 'center', padding: theme?.spacing.xl }}>
            <Text variant="h3">Loading cards...</Text>
          </Container>
        ) : items.length === 0 ? (
          this.renderEmptyState()
        ) : (
          <Container variant="default">
            {this.convertToCards()}
          </Container>
        )}

        {this.renderLoadMore()}
      </Container>
    );
  }
}

export default CardGrid;
