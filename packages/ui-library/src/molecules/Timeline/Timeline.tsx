/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITimelineProps, ITimelineState, ITimelineItem, TimelineItemStatus } from './interfaces/ITimeline';
import {
  createTimelineStyles,
  createResponsiveStyles,
  createTimelineAnimations
} from './styles/Timeline.styles';

/**
 * Timeline Component
 * 
 * Enterprise-grade timeline component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Timeline extends React.PureComponent<ITimelineProps, ITimelineState> {
  static defaultProps: Partial<ITimelineProps> = {
    variant: 'default',
    size: 'md',
    orientation: 'vertical',
    alignment: 'left',
    showTimestamps: true,
    showIcons: true,
    showDescriptions: true,
    showLine: true,
    alternate: false,
    disabled: false,
    loading: false,
    loadingMessage: 'Loading timeline...',
    emptyMessage: 'No items to display',
    ariaLive: 'polite'
  };

  constructor(props: ITimelineProps) {
    super(props);

    this.state = {
      isMounted: false,
      activeIndex: 0
    };
  }

  /**
   * Component did mount - set up timeline
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component will unmount - clean up timeline
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Get item status
   */
  private getItemStatus = (item: ITimelineItem, index: number): TimelineItemStatus => {
    // Use explicit status if provided
    if (item.status) {
      return item.status;
    }

    // Determine status based on active index
    const { activeIndex } = this.state;
    if (index < activeIndex) {
      return 'completed';
    } else if (index === activeIndex) {
      return 'active';
    } else {
      return 'pending';
    }
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: ITimelineItem, index: number): void => {
    const { disabled, onItemClick } = this.props;

    if (disabled) return;

    // Update active index
    this.setState({ activeIndex: index });

    // Call item's onClick if provided
    if (item.onClick) {
      item.onClick();
    }

    // Call callback
    onItemClick?.(item, index);
  };

  /**
   * Render item dot
   */
  private renderItemDot = (item: ITimelineItem, index: number): ReactNode => {
    const { disabled, showIcons, iconRender } = this.props;
    const status = this.getItemStatus(item, index);

    let content: ReactNode = null;

    if (iconRender && item.icon) {
      content = iconRender(item.icon, item, index);
    } else if (showIcons && item.icon) {
      content = <span className="timeline-item-icon">{item.icon}</span>;
    } else if (status === 'completed') {
      content = <span className="timeline-item-icon">✓</span>;
    } else if (status === 'error') {
      content = <span className="timeline-item-icon">✕</span>;
    } else {
      content = <span className="timeline-item-icon">•</span>;
    }

    return (
      <div
        className={`timeline-item-dot status-${status} ${item.highlighted ? 'highlighted' : ''}`}
        onClick={() => this.handleItemClick(item, index)}
        aria-current={status === 'active' ? 'step' : undefined}
        aria-disabled={disabled}
      >
        {content}
      </div>
    );
  };

  /**
   * Render item content
   */
  private renderItemContent = (item: ITimelineItem, index: number): ReactNode => {
    const { showTimestamps, showDescriptions, timestampRender } = this.props;

    return (
      <div className="timeline-item-content">
        <div className="timeline-item-title">
          {item.title}
        </div>

        {showDescriptions && item.description && (
          <p className="timeline-item-description">
            {item.description}
          </p>
        )}

        {showTimestamps && item.timestamp && (
          <div className="timeline-item-timestamp">
            {timestampRender ? timestampRender(item.timestamp, item, index) : item.timestamp}
          </div>
        )}

        {item.content && (
          <div className="timeline-item-custom-content">
            {item.content}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render item
   */
  private renderItem = (item: ITimelineItem, index: number): ReactNode => {
    const { itemRender, orientation, alignment } = this.props;

    if (itemRender) {
      return itemRender(item, index);
    }

    return (
      <div
        key={item.key}
        className={`timeline-item ${item.className || ''}`}
      >
        {this.renderItemDot(item, index)}
        {this.renderItemContent(item, index)}
      </div>
    );
  };

  /**
   * Render timeline line
   */
  private renderTimelineLine = (): ReactNode => {
    const { showLine, orientation, alignment } = this.props;
    const { items } = this.props;

    if (!showLine || !items || items.length <= 1) return null;

    return <div className="timeline-line" />;
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="timeline-loading">
        <div className="timeline-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render empty state
   */
  private renderEmpty = (): ReactNode => {
    const { emptyMessage } = this.props;

    return (
      <div className="timeline-empty">
        {emptyMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Timeline Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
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
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      items,
      variant = 'default',
      size = 'md',
      orientation = 'vertical',
      alignment = 'left',
      disabled = false,
      loading = false,
      showTimestamps = true,
      showIcons = true,
      showDescriptions = true,
      showLine = true,
      alternate = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    if (!items || items.length === 0) {
      return this.renderEmpty();
    }

    const timelineStyles = createTimelineStyles(theme, {
      variant,
      size,
      orientation,
      alignment,
      disabled,
      loading,
      showTimestamps,
      showIcons,
      showDescriptions,
      showLine,
      alternate
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createTimelineAnimations();

    return (
      <div
        className={css`${timelineStyles} ${responsiveStyles} ${animations}`}
        role="group"
        aria-label={ariaLabel || 'Timeline'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className={`timeline-container ${className || ''}`}>
          {this.renderTimelineLine()}
          <div className="timeline-list">
            {items.map((item, index) => this.renderItem(item, index))}
          </div>
        </div>
      </div>
    );
  }
}

export default Timeline;
