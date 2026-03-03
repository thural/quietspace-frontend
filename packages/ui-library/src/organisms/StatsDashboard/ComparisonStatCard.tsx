/**
 * Comparison Stat Card Component
 * 
 * Enterprise-grade comparison stat card with multiple item comparison
 * and comprehensive theming for dashboard displays.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IComparisonStatCardProps, ExtendedStatCardSize } from '../interfaces/ExtendedStats.types';
import { createComparisonStatCardStyles } from '../styles/ExtendedStats.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Comparison Stat Card Component
 * 
 * A comprehensive comparison stat card that provides multiple item
 * comparison with visual indicators and flexible configuration.
 * Follows atomic design principles as an organism component.
 */
export class ComparisonStatCard extends React.PureComponent<IComparisonStatCardProps> {
  static defaultProps: Partial<IComparisonStatCardProps> = {
    size: 'md',
    showIcons: true,
    testId: 'comparison-stat-card'
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IComparisonStatCardProps): boolean => {
    if (!props.title) {
      console.warn('ComparisonStatCard: title prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('ComparisonStatCard: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('ComparisonStatCard component requires a theme prop');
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
   * Render comparison item
   */
  private renderComparisonItem = (item: any, index: number): React.ReactNode => {
    const { theme, showIcons, size } = this.props;
    
    const itemStyles = {
      backgroundColor: item.color || theme.colors.background.secondary,
      color: item.color ? '#ffffff' : theme.colors.text.primary
    };
    
    return (
      <div key={index} className="comparison-item">
        <div className="item-label">
          {showIcons && item.icon && (
            <span>{item.icon}</span>
          )}
          <span>{item.label}</span>
        </div>
        <div className="item-value">
          {item.value.toLocaleString()}
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      title,
      items,
      size = 'md',
      showIcons = true,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const cardTheme = this.getTheme();

    // Generate styles
    const cardStyles = createComparisonStatCardStyles(cardTheme, {
      showIcons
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
        role="region"
        aria-label={`${title} comparison`}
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
        
        {/* Comparison Items */}
        <div className="comparison-items">
          {items.map((item, index) => this.renderComparisonItem(item, index))}
        </div>
      </div>
    );
  }
}

export default ComparisonStatCard;
