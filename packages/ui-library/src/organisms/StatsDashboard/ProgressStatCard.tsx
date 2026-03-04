/**
 * Progress Stat Card Component
 * 
 * Enterprise-grade progress stat card with visual progress indicators
 * and comprehensive theming for dashboard displays.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IProgressStatCardProps, ExtendedStatCardSize } from '../interfaces/ExtendedStats.types';
import { createProgressStatCardStyles } from '../styles/ExtendedStats.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Button from '../../atoms/Button';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Progress Stat Card Component
 * 
 * A comprehensive progress stat card that provides visual progress
 * indicators with percentage display and flexible configuration.
 * Follows atomic design principles as an organism component.
 */
export class ProgressStatCard extends React.PureComponent<IProgressStatCardProps> {
  static defaultProps: Partial<IProgressStatCardProps> = {
    max: 100,
    showPercentage: true,
    size: 'md',
    testId: 'progress-stat-card'
  };

  /**
   * Calculate progress percentage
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
  private validateProps = (props: IProgressStatCardProps): boolean => {
    if (!props.title) {
      console.warn('ProgressStatCard: title prop is required');
      return false;
    }
    
    if (typeof props.value !== 'number') {
      console.warn('ProgressStatCard: value prop must be a number');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('ProgressStatCard component requires a theme prop');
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
    const cardStyles = createProgressStatCardStyles(cardTheme, {
      size,
      showPercentage
    });

    // Combine class names
    const combinedClassName = [
      cardStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${title}: ${percentage.toFixed(1)}% complete`}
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
        
        {/* Progress Container */}
        <Container variant="default" className="progress-container">
          <Container 
            variant="default"
            className="progress-fill"
            style={{ 
              width: `${percentage}%`,
              backgroundColor: color || cardTheme.colors.brand?.['500']
            }}
          />
        </Container>
        
        {/* Progress Label */}
        <Container variant="default" className="progress-label">
          <Text variant="body2">{label || this.formatValue()}</Text>
          <Text variant="body2">{percentage.toFixed(1)}%</Text>
        </Container>
        
        {/* Percentage Display */}
        {showPercentage && (
          <Container variant="default" className="progress-percentage">
            <Text variant="body2">{percentage.toFixed(1)}%</Text>
          </Container>
        )}
      </Container>
    );
  }
}

export default ProgressStatCard;
