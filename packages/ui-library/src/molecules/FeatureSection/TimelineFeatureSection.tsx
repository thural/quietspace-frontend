/**
 * Timeline Feature Section Component
 * 
 * Enterprise-grade timeline-style feature section with chronological layout,
 * milestone markers, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createFeatureSectionStyles,
  createResponsiveStyles,
  createFeatureSectionAnimations
} from './styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Timeline Feature Item
 */
export interface ITimelineFeatureItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item description */
  description: string;
  /** Item date */
  date?: string;
  /** Item icon */
  icon?: React.ReactNode;
  /** Item image */
  image?: string;
  /** Item status */
  status?: 'completed' | 'in-progress' | 'upcoming';
  /** Item category */
  category?: string;
  /** Item tags */
  tags?: string[];
  /** Item link */
  link?: string;
  /** On click handler */
  onClick?: (item: ITimelineFeatureItem) => void;
}

/**
 * Timeline Feature Section Props
 */
export interface ITimelineFeatureSectionProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Feature items */
  items: ITimelineFeatureItem[];
  
  /** Timeline orientation */
  orientation?: 'vertical' | 'horizontal';
  
  /** Timeline alignment */
  alignment?: 'left' | 'center' | 'right';
  
  /** Show dates */
  showDates?: boolean;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show images */
  showImages?: boolean;
  
  /** Show status */
  showStatus?: boolean;
  
  /** Show categories */
  showCategories?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Alternating layout */
  alternating?: boolean;
  
  /** Animated timeline */
  animated?: boolean;
  
  /** Section size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Section variant */
  variant?: 'default' | 'minimal' | 'detailed';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On item click */
  onItemClick?: (item: ITimelineFeatureItem) => void;
  
  /** On section click */
  onSectionClick?: () => void;
}

/**
 * Timeline Feature Section Component
 * 
 * A comprehensive timeline-style feature section that provides chronological layout,
 * milestone markers, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class TimelineFeatureSection extends React.PureComponent<ITimelineFeatureSectionProps> {
  static defaultProps: Partial<ITimelineFeatureSectionProps> = {
    orientation: 'vertical',
    alignment: 'left',
    showDates: true,
    showIcons: true,
    showImages: false,
    showStatus: true,
    showCategories: false,
    showTags: false,
    alternating: false,
    animated: true,
    size: 'md',
    variant: 'default',
    testId: 'timeline-feature-section'
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: ITimelineFeatureItem): void => {
    const { onItemClick } = this.props;
    
    if (onItemClick) {
      onItemClick(item);
    }
    
    if (item.onClick) {
      item.onClick(item);
    }
    
    if (item.link) {
      window.open(item.link, '_blank');
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITimelineFeatureSectionProps): boolean => {
    if (!props.theme) {
      console.warn('TimelineFeatureSection: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('TimelineFeatureSection: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get section styles
   */
  private getSectionStyles = (): React.CSSProperties => {
    const { theme, size, variant } = this.props;
    
    const baseStyles = createFeatureSectionStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    return {
      ...baseStyles,
      backgroundColor: theme.colors.background.primary,
      padding: `${theme.spacing.xl} 0`
    };
  };

  /**
   * Get timeline container styles
   */
  private getTimelineContainerStyles = (): React.CSSProperties => {
    const { theme, orientation, alignment } = this.props;
    
    if (orientation === 'horizontal') {
      return {
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: `0 ${theme.spacing.lg}`,
        position: 'relative'
      };
    }
    
    return {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: `0 ${theme.spacing.lg}`,
      position: 'relative'
    };
  };

  /**
   * Get timeline line styles
   */
  private getTimelineLineStyles = (): React.CSSProperties => {
    const { theme, orientation } = this.props;
    
    if (orientation === 'horizontal') {
      return {
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        height: '2px',
        backgroundColor: theme.colors.border.primary,
        transform: 'translateY(-50%)',
        zIndex: 1
      };
    }
    
    return {
      position: 'absolute',
      left: orientation === 'vertical' && this.props.alignment === 'center' ? '50%' : 
                 this.props.alignment === 'right' ? 'auto' : '30px',
      right: this.props.alignment === 'right' ? '30px' : 'auto',
      top: 0,
      bottom: 0,
      width: orientation === 'vertical' ? '2px' : '100%',
      backgroundColor: theme.colors.border.primary,
      transform: this.props.alignment === 'center' ? 'translateX(-50%)' : 'none',
      zIndex: 1
    };
  };

  /**
   * Get timeline item styles
   */
  private getTimelineItemStyles = (index: number): React.CSSProperties => {
    const { theme, orientation, alignment, alternating } = this.props;
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      marginBottom: theme.spacing.xl,
      position: 'relative',
      zIndex: 2
    };
    
    if (orientation === 'horizontal') {
      return {
        ...baseStyles,
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        flex: 1
      };
    }
    
    // Vertical orientation
    const itemAlignment = alternating && index % 2 === 1 ? 'right' : alignment;
    
    if (itemAlignment === 'right') {
      return {
        ...baseStyles,
        justifyContent: 'flex-end',
        textAlign: 'right'
      };
    } else if (itemAlignment === 'center') {
      return {
        ...baseStyles,
        justifyContent: 'center',
        textAlign: 'center'
      };
    }
    
    return {
      ...baseStyles,
      justifyContent: 'flex-start',
      textAlign: 'left'
    };
  };

  /**
   * Get timeline marker styles
   */
  private getTimelineMarkerStyles = (item: ITimelineFeatureItem): React.CSSProperties => {
    const { theme, orientation, alignment, showStatus } = this.props;
    
    const statusColors: Record<string, string> = {
      completed: theme.colors.semantic?.success || '#10b981',
      'in-progress': theme.colors.brand?.['500'] || '#3b82f6',
      upcoming: theme.colors.text.tertiary || '#6b7280'
    };
    
    const baseStyles: React.CSSProperties = {
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      backgroundColor: statusColors[item.status || 'completed'],
      border: '3px solid white',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      position: 'absolute',
      zIndex: 3
    };
    
    if (orientation === 'horizontal') {
      return {
        ...baseStyles,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)'
      };
    }
    
    const markerPosition = alignment === 'center' ? '50%' : 
                          alignment === 'right' ? 'auto' : '30px';
    
    return {
      ...baseStyles,
      top: '24px',
      left: markerPosition,
      right: alignment === 'right' ? '30px' : 'auto',
      transform: alignment === 'center' ? 'translateX(-50%)' : 'none'
    };
  };

  /**
   * Get content card styles
   */
  private getContentCardStyles = (index: number): React.CSSProperties => {
    const { theme, orientation, alignment, alternating } = this.props;
    
    const baseStyles: React.CSSProperties = {
      backgroundColor: theme.colors.background.primary,
      border: `1px solid ${theme.colors.border.primary}`,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.lg,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      flex: 1
    };
    
    if (orientation === 'horizontal') {
      return {
        ...baseStyles,
        marginTop: theme.spacing.xl,
        minWidth: '200px'
      };
    }
    
    // Vertical orientation with alternating layout
    const itemAlignment = alternating && index % 2 === 1 ? 'right' : alignment;
    const marginLeft = itemAlignment === 'left' ? '60px' : '0';
    const marginRight = itemAlignment === 'right' ? '60px' : '0';
    
    return {
      ...baseStyles,
      marginLeft,
      marginRight,
      ':hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)'
      }
    };
  };

  /**
   * Render header
   */
  private renderHeader = (): React.ReactNode => {
    const { theme, title, subtitle } = this.props;
    
    if (!title && !subtitle) return null;
    
    return (
      <div style={{
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
        padding: `0 ${theme.spacing.lg}`
      }}>
        {title && (
          <Text
            theme={theme}
            variant="h2"
            weight="bold"
            color="primary"
            style={{ marginBottom: theme.spacing.md }}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ lineHeight: 1.6 }}
          >
            {subtitle}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render timeline item
   */
  private renderTimelineItem = (item: ITimelineFeatureItem, index: number): React.ReactNode => {
    const { theme, showDates, showIcons, showImages, showStatus, showCategories, showTags, orientation } = this.props;
    
    return (
      <div key={item.id} style={this.getTimelineItemStyles(index)}>
        {/* Timeline Marker */}
        <div style={this.getTimelineMarkerStyles(item)} />
        
        {/* Content Card */}
        <div
          style={this.getContentCardStyles(index)}
          onClick={() => this.handleItemClick(item)}
        >
          {/* Date */}
          {showDates && item.date && (
            <Text
              theme={theme}
              variant="caption"
              color="tertiary"
              weight="medium"
              style={{
                marginBottom: theme.spacing.sm,
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {item.date}
            </Text>
          )}
          
          {/* Icon or Image */}
          {(showIcons || showImages) && (
            <div style={{
              display: 'flex',
              marginBottom: theme.spacing.md,
              height: '48px',
              alignItems: 'center'
            }}>
              {showImages && item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '48px',
                    height: '48px',
                    objectFit: 'cover',
                    borderRadius: theme.radius.md
                  }}
                />
              ) : showIcons && item.icon ? (
                <div style={{
                  fontSize: theme.typography.fontSize['2xl'],
                  color: theme.colors.brand?.['500'] || '#3b82f6'
                }}>
                  {item.icon}
                </div>
              ) : null}
            </div>
          )}
          
          {/* Title */}
          <Text
            theme={theme}
            variant="h5"
            weight="semibold"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            {item.title}
          </Text>
          
          {/* Description */}
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
            style={{ lineHeight: 1.6, marginBottom: theme.spacing.md }}
          >
            {item.description}
          </Text>
          
          {/* Status */}
          {showStatus && item.status && (
            <div style={{ marginBottom: theme.spacing.md }}>
              <span style={{
                background: item.status === 'completed' ? (theme.colors.semantic?.success || '#10b981') :
                           item.status === 'in-progress' ? (theme.colors.brand?.['500'] || '#3b82f6') :
                           (theme.colors.text.tertiary || '#6b7280'),
                color: 'white',
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                borderRadius: theme.radius.sm,
                fontSize: theme.typography.fontSize.xs,
                fontWeight: theme.typography.fontWeight.semibold
              }}>
                {item.status.replace('-', ' ').toUpperCase()}
              </span>
            </div>
          )}
          
          {/* Category */}
          {showCategories && item.category && (
            <div style={{ marginBottom: theme.spacing.sm }}>
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
                weight="medium"
              >
                {item.category}
              </Text>
            </div>
          )}
          
          {/* Tags */}
          {showTags && item.tags && item.tags.length > 0 && (
            <div style={{
              display: 'flex',
              gap: theme.spacing.xs,
              flexWrap: 'wrap'
            }}>
              {item.tags.slice(0, 2).map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  style={{
                    background: theme.colors.background.secondary,
                    color: theme.colors.text.secondary,
                    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    borderRadius: theme.radius.sm,
                    fontSize: theme.typography.fontSize.xs
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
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
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const sectionTheme = this.getTheme();

    // Generate styles
    const sectionStyles = this.getSectionStyles();
    const timelineContainerStyles = this.getTimelineContainerStyles();
    const timelineLineStyles = this.getTimelineLineStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <section
        className={combinedClassName}
        data-testid={testId}
        style={sectionStyles}
      >
        {/* Header */}
        {this.renderHeader()}
        
        {/* Timeline */}
        <div style={timelineContainerStyles}>
          {/* Timeline Line */}
          <div style={timelineLineStyles} />
          
          {/* Timeline Items */}
          {this.props.items.map((item, index) => 
            this.renderTimelineItem(item, index)
          )}
        </div>
      </section>
    );
  }
}

export default TimelineFeatureSection;
