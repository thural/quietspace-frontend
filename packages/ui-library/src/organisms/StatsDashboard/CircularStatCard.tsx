/**
 * Circular Stat Card Component
 * 
 * Enterprise-grade circular stat card with circular progress visualization
 * and comprehensive theming for dashboard displays.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICircularStatCardProps, ExtendedStatCardSize } from '../interfaces/ExtendedStats.types';
import { createCircularStatCardStyles } from '../styles/ExtendedStats.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Circular Stat Card Component
 * 
 * A comprehensive circular stat card that provides circular progress
 * visualization with percentage display and flexible configuration.
 * Follows atomic design principles as an organism component.
 */
export class CircularStatCard extends React.PureComponent<ICircularStatCardProps> {
  static defaultProps: Partial<ICircularStatCardProps> = {
    max: 100,
    showPercentage: true,
    size: 'md',
    testId: 'circular-stat-card'
  };

  /**
   * Calculate circular progress
   */
  private calculateProgress = (): number => {
    const { value, max = 100 } = this.props;
    return Math.min((value / max) * 100, 100);
  };

  /**
   * Calculate stroke dash offset
   */
  private calculateStrokeDashOffset = (): number => {
    const progress = this.calculateProgress();
    const radius = 45; // SVG circle radius
    const circumference = 2 * Math.PI * radius;
    return circumference - (progress / 100) * circumference;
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
  private validateProps = (props: ICircularStatCardProps): boolean => {
    if (!props.title) {
      console.warn('CircularStatCard: title prop is required');
      return false;
    }
    
    if (typeof props.value !== 'number') {
      console.warn('CircularStatCard: value prop must be a number');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('CircularStatCard component requires a theme prop');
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

    // Calculate progress and stroke dash offset
    const progress = this.calculateProgress();
    const strokeDashOffset = this.calculateStrokeDashOffset();

    // Generate styles
    const cardStyles = createCircularStatCardStyles(cardTheme, {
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
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${title}: ${progress.toFixed(1)}% complete`}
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
        
        {/* Circular Progress */}
        <div className="circular-progress">
          <svg className="progress-circle" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              className="progress-bg"
              cx="50"
              cy="50"
              r="45"
            />
            
            {/* Progress circle */}
            <circle
              className="progress-fill"
              cx="50"
              cy="50"
              r="45"
              stroke={color || cardTheme.colors.brand?.['500']}
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={strokeDashOffset}
            />
          </svg>
          
          <div className="progress-value">
            {value.toLocaleString()}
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
          <div className="circular-percentage">
            {progress.toFixed(1)}%
          </div>
        )}
      </div>
    );
  }
}

export default CircularStatCard;
