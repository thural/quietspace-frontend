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
import { createStatCardStyles, createKPIValueStyles } from './styles/StatsDashboard.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import StatusIndicator from '../../atoms/StatusIndicator';
import LoadingState from '../../molecules/LoadingState/LoadingState';
import ErrorState from '../../molecules/ErrorState/ErrorState';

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
export class StatCard extends React.PureComponent<IStatCardProps, IStatCardState> {
  static defaultProps: Partial<IStatCardProps> = {
    variant: 'default',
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
    
    if (config?.clickable && onClick) {
      onClick();
    }
  };

  /**
   * Format KPI value
   */
  private formatKPIValue = (value: KPIValue): string => {
    if (value.formatted) {
      return value.formatted;
    }
    
    // Format with unit if provided
    if (value.unit) {
      return `${value.current.toLocaleString()} ${value.unit}`;
    }
    
    return value.current.toLocaleString();
  };

  /**
   * Get trend direction
   */
  private getTrendDirection = (value: KPIValue): 'up' | 'down' | 'neutral' => {
    if (!value.previous || value.previous === value.current) {
      return 'neutral';
    }
    
    return value.current > value.previous ? 'up' : 'down';
  };

  /**
   * Get change percentage
   */
  private getChangePercentage = (value: KPIValue): number => {
    if (!value.previous || value.previous === 0) {
      return 0;
    }
    
    return ((value.current - value.previous) / value.previous) * 100;
  };

  /**
   * Get target achievement
   */
  private getTargetAchievement = (value: KPIValue): number => {
    if (!value.target) {
      return 0;
    }
    
    return (value.current / value.target) * 100;
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IStatCardProps): boolean => {
    if (!props.value) {
      console.warn('StatCard: value prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('StatCard component requires a theme prop');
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
    const { theme, config, trendIcon } = this.props;
    
    if (!config?.showTrend) return null;
    
    const direction = this.getTrendDirection(value);
    const change = this.getChangePercentage(value);
    
    return (
      <Container variant="default" className="kpi-trend">
        <StatusIndicator
          theme={theme}
          status={direction === 'up' ? 'success' : direction === 'down' ? 'error' : 'info'}
          text={`${change >= 0 ? '+' : ''}${Math.abs(change).toFixed(1)}%`}
          position="inline"
          size="xs"
          variant="subtle"
          icon={trendIcon || (direction === 'up' ? '↑' : direction === 'down' ? '↓' : '→')}
        />
      </Container>
    );
  };

  /**
   * Render sparkline
   */
  private renderSparkline = (value: KPIValue): React.ReactNode => {
    const { theme, config, sparklineData } = this.props;
    
    if (!config?.showSparkline || !sparklineData || sparklineData.length < 2) return null;
    
    const width = 60;
    const height = 20;
    const points = sparklineData.slice(-10);
    const maxValue = Math.max(...points);
    const minValue = Math.min(...points);
    const range = maxValue - minValue;
    
    return (
      <Container variant="default" className="kpi-sparkline">
        <svg width={width} height={height} style={{ overflow: 'visible' }}>
          <polyline
            fill="none"
            stroke={theme.colors.brand?.['500'] || '#3b82f6'}
            strokeWidth="2"
            points={points.map((point, index) => {
              const x = (index / (points.length - 1)) * width;
            const y = height - ((point - minValue) / range) * height;
            return `${x},${y}`;
          }).join(' ')}
        />
      </svg>
    );
  };

  /**
   * Render target indicator
   */
  private renderTargetIndicator = (value: KPIValue): React.ReactNode => {
    const { theme, config } = this.props;
    
    if (!config?.showTarget || !value.target) return null;
    
    const achievement = this.getTargetAchievement(value);
    
    return (
      <Container variant="default" className="kpi-target">
        <Container variant="default" style={{ 
          width: '100px', 
          height: '8px', 
          background: theme.colors.background.secondary, 
          borderRadius: theme.radius.full,
          overflow: 'hidden' 
        }}>
          <Container variant="default" 
            style={{ 
              width: `${achievement}%`, 
              height: '100%', 
              background: theme.colors.semantic?.success || '#10b981' 
            }} 
          />
        </Container>
        <Text variant="caption" style={{ marginLeft: theme.spacing.xs }}>
          {achievement.toFixed(0)}% of target
        </Text>
      </Container>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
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

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const cardTheme = this.getTheme();

    // Generate styles
    const cardStyles = createStatCardStyles(cardTheme, {
      variant,
      type,
      size: config?.size,
      clickable: config?.clickable,
      loading: isLoading,
      error: hasError,
      hovered: isHovered,
      focused: isFocused
    });
    
    const kpiStyles = createKPIValueStyles(cardTheme, {
      size: config?.size,
      variant,
      showTrend: config?.showTrend,
      showChange: config?.showChange,
      showTarget: config?.showTarget
    });

    // Combine class names
    const combinedClassName = [
      cardStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleClick}
        role={config?.clickable ? 'button' : 'article'}
        tabIndex={config?.clickable ? 0 : undefined}
        aria-label={title}
      >
        {/* Loading state */}
        {isLoading && (
          <LoadingState
            theme={cardTheme}
            message="Loading stats..."
            variant="subtle"
            size="lg"
            className="statcard-loading"
            style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}
        
        {/* Error state */}
        {hasError && (
          <ErrorState
            theme={cardTheme}
            message="Failed to load statistics"
            variant="subtle"
            size="md"
            className="statcard-error"
            style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}
        
        {/* Card content */}
        <Container variant="default" style={{ opacity: isLoading || hasError ? 0.5 : 1 }}>
          {/* Header */}
          {(title || subtitle) && (
            <Container variant="default" style={{ marginBottom: cardTheme.spacing.md }}>
              {title && (
                <Text 
                  theme={cardTheme}
                  variant="h3"
                  weight="semibold"
                  color={variant ? 'inverse' : 'primary'}
                >
                  {title}
                </Text>
              )}
              {subtitle && (
                <Text 
                  theme={cardTheme}
                  variant="body2"
                  color={variant ? 'inverse' : 'secondary'}
                  style={{ marginTop: cardTheme.spacing.xs }}
                >
                  {subtitle}
                </Text>
              )}
            </Container>
          )}
          
          {/* KPI Value */}
          <Container variant="default" className={kpiStyles}>
            {icon && (
              <Container variant="default" style={{ marginRight: cardTheme.spacing.sm, fontSize: '1.5rem' }}>
                {icon}
              </Container>
            )}
            
            <Container variant="default" className="kpi-value">
              <Text variant="h2" weight="bold">
                {this.formatKPIValue(value)}
              </Text>
            </Container>
            
            {this.renderTrendIndicator(value)}
            {config?.showChange && (
              <Container variant="default" className="kpi-change">
                <Text variant="caption">
                  {this.getChangePercentage(value) >= 0 ? '+' : ''}{Math.abs(this.getChangePercentage(value)).toFixed(1)}%
                </Text>
              </Container>
            )}
            
            {this.renderTargetIndicator(value)}
          </Container>
          
          {/* Sparkline */}
          {this.renderSparkline(value)}
        </Container>
      </div>
    );
  }
}

export default StatCard;
