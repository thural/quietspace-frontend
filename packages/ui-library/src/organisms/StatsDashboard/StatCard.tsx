/**
 * Stat Card Component
 * 
 * Enterprise-grade stat card with KPI display, trend indicators,
 * sparklines, and comprehensive theming support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IStatCardProps,
  IStatCardState,
  KPIValue,
  StatCardVariant,
  StatCardType
} from './interfaces/StatsDashboard.types';

// Import atoms for composition
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Stat Card Component
 * 
 * A comprehensive stat card component with atomic composition.
 * Refactored to use StatusIndicator atoms for trend indicators
 * and Container atoms for better structure.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export default class StatCard extends React.PureComponent<IStatCardProps, IStatCardState> {
  static defaultProps: Partial<IStatCardProps> = {
    variant: 'primary',
    type: 'default',
    size: 'md',
    config: {
      showTrend: true,
      showChange: true,
      clickable: false,
      loading: false,
      error: false
    },
    testId: 'stat-card'
  };

  constructor(props: IStatCardProps) {
    super(props);

    this.state = {
      isHovered: false,
      isFocused: false,
      isLoading: false,
      hasError: false
    };
  }

  /**
   * Component did mount - initialize state
   */
  public componentDidMount(): void {
    this.updateStateFromProps();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IStatCardProps): void => {
  if (prevProps.config?.loading !== this.props.config?.loading ||
    prevProps.config?.error !== this.props.config?.error) {
    this.updateStateFromProps();
  }
}

  /**
   * Update state from props
   */
  private updateStateFromProps = (): void => {
  const { config } = this.props;

  this.setState({
    isLoading: config?.loading || false,
    hasError: config?.error || false
  });
};

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
  this.setState({ isHovered: true });
};

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
  this.setState({ isHovered: false });
};

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
  this.setState({ isFocused: true });
};

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
  this.setState({ isFocused: false });
};

  /**
   * Handle click
   */
  private handleClick = (): void => {
  const { onClick, config } = this.props;

  if (onClick && config?.clickable) {
    onClick();
  }
};

  /**
   * Format KPI value for display
   */
  private formatKPIValue = (value: KPIValue): string => {
  if (typeof value === 'number') {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toString();
  }
  return String(value);
};

  /**
   * Get trend direction from value
   */
  private getTrendDirection = (value: KPIValue): 'up' | 'down' | 'neutral' => {
  if (typeof value === 'object' && value !== null && 'trend' in value) {
    const trendValue = (value as any).trend;
    return trendValue > 0 ? 'up' : trendValue < 0 ? 'down' : 'neutral';
  }
  return 'neutral';
};

  /**
   * Get change percentage
   */
  private getChangePercentage = (value: KPIValue): number => {
  if (typeof value === 'object' && value !== null && 'trend' in value && 'previousValue' in value) {
    const trendValue = (value as any).trend;
    const previousValue = (value as any).previousValue;
    if (previousValue && previousValue > 0) {
      return Math.abs((trendValue / previousValue) * 100);
    }
  }
  return 0;
};

  /**
   * Validate component props
   */
  private validateProps = (props: IStatCardProps): boolean => {
  return !!(props.theme && props.value);
};

  /**
   * Validate theme
   */
  private validateTheme = (): void => {
  if (!this.props.theme) {
    throw new Error('StatCard: theme prop is required');
  }
};

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
  this.validateTheme();
  return this.props.theme!;
};

  /**
   * Render trend indicator
   */
  private renderTrendIndicator = (value: KPIValue): React.ReactNode => {
  const theme = this.getTheme();
  const direction = this.getTrendDirection(value);
  const changePercentage = this.getChangePercentage(value);

  // Map trend direction to status indicator variant
  const statusVariant = direction === 'up' ? 'solid' : direction === 'down' ? 'outline' : 'subtle';

  return (
    <Container variant="default" style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.xs }}>
      <StatusIndicator
        theme={theme}
        variant={statusVariant}
        size="sm"
      />
      <Text
        variant="caption"
        style={{
          color: direction === 'up' ? (theme.colors.semantic?.success || '#10b981') :
            direction === 'down' ? (theme.colors.semantic?.error || '#ef4444') :
              (theme.colors.text.secondary || '#6b7280')
        }}
      >
        {changePercentage.toFixed(1)}%
      </Text>
    </Container>
  );
};

  /**
   * Main render method
   */
  public render(): React.ReactNode {
  const {
    theme,
    title,
    subtitle,
    value,
    variant,
    type,
    config,
    icon,
    className,
    testId
  } = this.props;

  const { isHovered, isFocused, isLoading, hasError } = this.state;

  if (!this.validateProps(this.props)) {
    return null;
  }

  const cardTheme = this.getTheme();
  const combinedClassName = className ? `stat-card ${className}` : 'stat-card';

  return (
    <Container
      variant="default"
      className={combinedClassName}
      testId={testId || 'stat-card'}
      onClick={this.handleClick}
      onMouseEnter={this.handleMouseEnter}
      onMouseLeave={this.handleMouseLeave}
      onFocus={this.handleFocus}
      onBlur={this.handleBlur}
      role="button"
      tabIndex={config?.clickable ? 0 : -1}
      aria-label={title ? `${title} stat card` : 'stat card'}
      style={{
        padding: cardTheme.spacing.md,
        backgroundColor: cardTheme.colors.background.primary,
        border: `1px solid ${cardTheme.colors.border.light}`,
        borderRadius: cardTheme.spacing.sm,
        cursor: config?.clickable ? 'pointer' : 'default',
        transition: 'all 0.2s ease',
        opacity: isLoading || hasError ? 0.7 : 1
      }}
    >
      {/* Loading State */}
      {isLoading && (
        <Container
          variant="default"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        >
          <Text variant="body2" style={{ color: cardTheme.colors.text.secondary }}>
            Loading...
          </Text>
        </Container>
      )}

      {/* Error State */}
      {hasError && !isLoading && (
        <Container
          variant="default"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        >
          <Text variant="body2" style={{ color: cardTheme.colors.semantic?.error }}>
            Error loading data
          </Text>
        </Container>
      )}

      {/* Main Content */}
      <Container variant="default">
        {/* Header */}
        <Container
          variant="default"
          style={{
            marginBottom: cardTheme.spacing.sm,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start'
          }}
        >
          <Container variant="default">
            <Text
              variant="h3"
              style={{
                color: cardTheme.colors.text.primary,
                fontWeight: 'bold'
              }}
            >
              {title}
            </Text>
            {subtitle && (
              <Text
                variant="caption"
                style={{
                  color: cardTheme.colors.text.secondary,
                  marginTop: cardTheme.spacing.xs
                }}
              >
                {subtitle}
              </Text>
            )}
          </Container>

          {icon && (
            <Container
              variant="default"
              style={{
                marginRight: cardTheme.spacing.sm,
                fontSize: '24px'
              }}
            >
              {icon}
            </Container>
          )}
        </Container>

        {/* KPI Value */}
        <Container variant="default" style={{ marginBottom: cardTheme.spacing.sm }}>
          <Text
            variant="h1"
            style={{
              color: cardTheme.colors.text.primary,
              fontWeight: 'bold',
              fontSize: '2rem'
            }}
          >
            {this.formatKPIValue(value)}
          </Text>
        </Container>

        {/* Trend and Change */}
        {config?.showTrend && (
          <Container
            variant="default"
            style={{
              marginTop: cardTheme.spacing.sm,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            {this.renderTrendIndicator(value)}
            {config?.showChange && typeof value === 'object' && value !== null && 'previousValue' in value && (
              <Text variant="caption" style={{ color: cardTheme.colors.text.secondary }}>
                vs {this.formatKPIValue((value as any).previousValue)}
              </Text>
            )}
          </Container>
        )}
      </Container>
    </Container>
  );
}
}
