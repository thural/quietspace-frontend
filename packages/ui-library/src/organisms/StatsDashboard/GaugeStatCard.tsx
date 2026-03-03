/**
 * Gauge Stat Card Component
 * 
 * Enterprise-grade gauge stat card with circular gauge visualization
 * and comprehensive theming for dashboard displays.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IGaugeStatCardProps, ExtendedStatCardSize } from '../interfaces/ExtendedStats.types';
import { createGaugeStatCardStyles } from '../styles/ExtendedStats.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Gauge Stat Card Component
 * 
 * A comprehensive gauge stat card that provides circular gauge
 * visualization with percentage display and flexible configuration.
 * Follows atomic design principles as an organism component.
 */
export class GaugeStatCard extends React.PureComponent<IGaugeStatCardProps> {
  static defaultProps: Partial<IGaugeStatCardProps> = {
    max: 100,
    showPercentage: true,
    size: 'md',
    testId: 'gauge-stat-card'
  };

  /**
   * Calculate gauge percentage
   */
  private calculatePercentage = (): number => {
    const { value, max = 100 } = this.props;
    return Math.min((value / max) * 100, 100);
  };

  /**
   * Format value display
   */
  private formatValue = (): string => {
    const { value, max = 100 } = this.props;
    return `${value.toLocaleString()}/${max.toLocaleString()}`;
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IGaugeStatCardProps): boolean => {
    if (!props.title) {
      console.warn('GaugeStatCard: title prop is required');
      return false;
    }
    
    if (typeof props.value !== 'number') {
      console.warn('GaugeStatCard: value prop must be a number');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('GaugeStatCard component requires a theme prop');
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
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      title,
      value,
      max = 100,
      label,
      color,
      showPercentage = true,
      size = 'md',
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const cardTheme = this.getTheme();

    // Calculate percentage
    const percentage = this.calculatePercentage();

    // Generate styles
    const cardStyles = createGaugeStatCardStyles(cardTheme, {
      size,
      showPercentage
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
        role="meter"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${title}: ${percentage.toFixed(1)}%`}
      >
        {/* Title */}
        <Text 
          theme={cardTheme}
          variant="h4"
          weight="semibold"
          color="primary"
        >
          {title}
        </Text>
        
        {/* Gauge Container */}
        <div className="gauge-container">
          <div 
            className="gauge-circle"
            style={{ 
              '--percentage': percentage,
              background: color 
                ? `conic-gradient(${color} 0deg, ${color} calc(${percentage} * 3.6deg), ${cardTheme.colors.background.secondary} calc(${percentage} * 3.6deg), ${cardTheme.colors.background.secondary} 360deg)`
                : `conic-gradient(${cardTheme.colors.brand?.['500']} 0deg, ${cardTheme.colors.brand?.['500']} calc(${percentage} * 3.6deg), ${cardTheme.colors.background.secondary} calc(${percentage} * 3.6deg), ${cardTheme.colors.background.secondary} 360deg)`
            } as React.CSSProperties}
          >
            <div className="gauge-value">
              {value.toLocaleString()}
            </div>
          </div>
        </div>
        
        {/* Label */}
        {label && (
          <Text 
            theme={cardTheme}
            variant="body2"
            color="secondary"
          >
            {label}
          </Text>
        )}
        
        {/* Percentage Display */}
        {showPercentage && (
          <div className="gauge-percentage">
            {percentage.toFixed(1)}%
          </div>
        )}
      </div>
    );
  }
}

export default GaugeStatCard;
