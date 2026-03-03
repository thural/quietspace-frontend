/**
 * FeedSection Organism - Content feed with CardGrid molecules
 * 
 * Provides comprehensive feed display with filtering, sorting,
 * and pagination. Built using CardGrid molecules and atomic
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
import { CardGrid } from '../../../molecules/layout/CardGrid';

/**
 * Feed item interface
 */
export interface IFeedItem {
  /** Item unique identifier */
  id: string;

  /** Item title */
  title: string;

  /** Item description */
  description?: string;

  /** Item image */
  image?: string;

  /** Item author */
  author?: string;

  /** Item date */
  date?: string;

  /** Item category */
  category?: string;

  /** Item tags */
  tags?: string[];

  /** Item engagement metrics */
  metrics?: {
    likes?: number;
    comments?: number;
    shares?: number;
    views?: number;
  };

  /** Item featured status */
  featured?: boolean;

  /** Item click handler */
  onClick?: () => void;
}

/**
 * Feed filter configuration
 */
export interface IFeedFilter {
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
 * FeedSection props interface
 */
export interface IFeedSectionProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Feed items */
  items: IFeedItem[];

  /** Available filters */
  filters?: IFeedFilter[];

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

  /** Show item metrics */
  showMetrics?: boolean;

  /** Show item author */
  showAuthor?: boolean;

  /** Show item date */
  showDate?: boolean;

  /** Show item category */
  showCategory?: boolean;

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
 * FeedSection state interface
 */
export interface IFeedSectionState {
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
 * FeedSection Organism Component
 * 
 * Enterprise-grade feed section organism with molecular composition
 * and comprehensive interaction patterns.
 */
export class FeedSection extends PureComponent<IFeedSectionProps, IFeedSectionState> {
  static displayName = 'FeedSection';

  static defaultProps: Partial<IFeedSectionProps> = {
    size: 'md',
    columns: 3,
    showMetrics: true,
    showAuthor: true,
    showDate: true,
    showCategory: true,
    loading: false,
    emptyMessage: 'No items found',
    hasMore: false
  };

  constructor(props: IFeedSectionProps) {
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
   * Get feed container styles
   */
  private getFeedStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      padding: currentTheme.spacing.lg,
      backgroundColor: currentTheme.colors.neutral[50],
      borderRadius: currentTheme.radius.lg,
      border: `1px solid ${currentTheme.colors.neutral[200]}`
    };
  };

  /**
   * Get feed header styles
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: currentTheme.spacing.lg,
      paddingBottom: currentTheme.spacing.md,
      borderBottom: `1px solid ${currentTheme.colors.neutral[200]}`
    };
  };

  /**
   * Get card styles for feed items
   */
  private getCardStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      backgroundColor: currentTheme.colors.neutral.white,
      border: `1px solid ${currentTheme.colors.neutral[200]}`,
      borderRadius: currentTheme.radius.md,
      overflow: 'hidden',
      transition: 'all 0.2s ease',
      cursor: 'pointer'
    };
  };

  /**
   * Get metrics styles
   */
  private getMetricsStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      display: 'flex',
      gap: currentTheme.spacing.sm,
      fontSize: currentTheme.typography.fontSize.sm,
      color: currentTheme.colors.text.secondary,
      marginTop: currentTheme.spacing.sm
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

    // Call external filter handler
    const filter = filters?.find(f => f.id === filterId);
    filter?.onChange?.(value);
  };

  /**
   * Convert feed items to CardGrid format
   */
  private convertToCardItems = (): ReactNode[] => {
    const {
      items,
      showMetrics = true,
      showAuthor = true,
      showDate = true,
      showCategory = true,
      theme
    } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return items.map(item => (
      <Container
        key={item.id}
        variant="default"
        style={this.getCardStyles()}
        onClick={() => item.onClick?.()}
      >
        {item.image && (
          <Container variant="default" style={{
            width: '100%',
            height: '200px',
            overflow: 'hidden',
            position: 'relative'
          }}>
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            {item.featured && (
              <Container variant="default" style={{
                position: 'absolute',
                top: currentTheme.spacing.sm,
                left: currentTheme.spacing.sm,
                backgroundColor: currentTheme.colors.semantic.warning,
                color: currentTheme.colors.neutral.white,
                padding: '4px 8px',
                borderRadius: currentTheme.radius.sm,
                fontSize: currentTheme.typography.fontSize.xs,
                fontWeight: 'bold'
              }}>
                Featured
              </Container>
            )}
          </Container>
        )}

        <Container variant="default" style={{ padding: currentTheme.spacing.md }}>
          <Text variant="h3" style={{
            marginBottom: currentTheme.spacing.sm,
            color: currentTheme.colors.text.primary
          }}>
            {item.title}
          </Text>

          {item.description && (
            <Text variant="body2" style={{
              marginBottom: currentTheme.spacing.md,
              color: currentTheme.colors.text.secondary,
              lineHeight: 1.6
            }}>
              {item.description}
            </Text>
          )}

          <Container variant="default" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: currentTheme.spacing.md
          }}>
            <Container variant="default">
              {showAuthor && item.author && (
                <Text variant="caption" style={{ color: currentTheme.colors.text.secondary }}>
                  By {item.author}
                </Text>
              )}

              {showDate && item.date && (
                <Text variant="caption" style={{ color: currentTheme.colors.text.secondary }}>
                  {item.date}
                </Text>
              )}

              {showCategory && item.category && (
                <Container variant="default" style={{
                  backgroundColor: currentTheme.colors.neutral[100],
                  padding: '4px 8px',
                  borderRadius: currentTheme.radius.sm,
                  display: 'inline-block'
                }}>
                  <Text variant="caption" style={{ color: currentTheme.colors.text.primary }}>
                    {item.category}
                  </Text>
                </Container>
              )}
            </Container>

            {showMetrics && item.metrics && (
              <Container variant="default" style={this.getMetricsStyles()}>
                {item.metrics.likes !== undefined && (
                  <Text variant="caption">
                    ❤ {item.metrics.likes}
                  </Text>
                )}
                {item.metrics.comments !== undefined && (
                  <Text variant="caption">
                    💬 {item.metrics.comments}
                  </Text>
                )}
                {item.metrics.shares !== undefined && (
                  <Text variant="caption">
                    🔄 {item.metrics.shares}
                  </Text>
                )}
                {item.metrics.views !== undefined && (
                  <Text variant="caption">
                    👁 {item.metrics.views}
                  </Text>
                )}
              </Container>
            )}
          </Container>

          {item.tags && item.tags.length > 0 && (
            <Container variant="default" style={{
              display: 'flex',
              gap: currentTheme.spacing.xs,
              marginTop: currentTheme.spacing.md,
              flexWrap: 'wrap'
            }}>
              {item.tags.map(tag => (
                <Container
                  key={tag}
                  variant="default"
                  style={{
                    backgroundColor: currentTheme.colors.neutral[100],
                    padding: '4px 8px',
                    borderRadius: currentTheme.radius.sm,
                    fontSize: currentTheme.typography.fontSize.xs
                  }}
                >
                  <Text variant="caption" style={{ color: currentTheme.colors.text.secondary }}>
                    #{tag}
                  </Text>
                </Container>
              ))}
            </Container>
          )}
        </Container>
      </Container>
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
    const { emptyMessage = 'No items found', theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{
        textAlign: 'center',
        padding: currentTheme.spacing['2xl'],
        color: currentTheme.colors.text.secondary
      }}>
        <Text variant="h4" style={{
          marginBottom: currentTheme.spacing.md,
          color: currentTheme.colors.text.secondary
        }}>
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
   * Render FeedSection organism
   */
  public render(): ReactNode {
    const {
      items,
      filters,
      size = 'md',
      columns = 3,
      responsiveColumns,
      loading = false,
      className = '',
      testId,
      theme
    } = this.props;

    const { isLoading } = this.state;

    return (
      <Container
        variant="default"
        className={cx('feed-section', className)}
        style={this.getFeedStyles()}
        testId={testId}
        theme={theme}
      >
        {this.renderFilters()}

        <Container variant="default" style={this.getHeaderStyles()}>
          <Text variant="h2" style={{ color: theme?.colors.text.primary }}>
            Feed ({items.length} items)
          </Text>
        </Container>

        {loading ? (
          <Container variant="default" style={{ textAlign: 'center', padding: theme?.spacing.xl }}>
            <Text variant="body1">Loading feed...</Text>
          </Container>
        ) : items.length === 0 ? (
          this.renderEmptyState()
        ) : (
          <CardGrid
            items={this.convertToCardItems()}
            columns={columns}
            responsiveColumns={responsiveColumns}
            size={size}
            gap="lg"
            theme={theme}
          />
        )}

        {this.renderLoadMore()}
      </Container>
    );
  }
}

export default FeedSection;
