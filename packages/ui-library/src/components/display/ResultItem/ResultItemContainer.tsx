/**
 * ResultItem Container Component
 * 
 * Enterprise container component that manages result item state and business logic.
 * Handles hover states, focus management, and user interactions while keeping the
 * ResultItem component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import ResultItem, { IResultItemProps, ResultItemType } from './ResultItem';

/**
 * ResultItem Container Props Interface
 */
export interface IResultItemContainerProps extends Omit<IResultItemProps, 'mounted' | 'isHovered' | 'isFocused' | 'onMouseEnter' | 'onMouseLeave' | 'onFocus' | 'onBlur'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable hover effects */
  enableHover?: boolean;
  /** Enable focus management */
  enableFocus?: boolean;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Keyboard navigation handler */
  onKeyboardNavigation?: (action: string, item: IResultItemProps) => void;
}

/**
 * ResultItem Container State Interface
 */
export interface IResultItemContainerState {
  mounted: boolean;
  isHovered: boolean;
  isFocused: boolean;
  hasError: boolean;
  error: Error | null;
}

/**
 * ResultItem Container Component
 * 
 * Enterprise container component that manages all result item business logic
 * including hover states, focus management, and user interactions.
 */
export class ResultItemContainer extends PureComponent<IResultItemContainerProps, IResultItemContainerState> {

  static defaultProps: Partial<IResultItemContainerProps> = {
    variant: 'default',
    showThumbnail: true,
    showAuthor: true,
    showMetadata: true,
    enableHover: true,
    enableFocus: true,
    testId: 'result-item-container',
    className: '',
  };

  constructor(props: IResultItemContainerProps) {
    super(props);

    this.state = {
      mounted: false,
      isHovered: false,
      isFocused: false,
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    // Add any cleanup logic here
  }

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { enableHover, onAnalytics } = this.props;

    if (enableHover) {
      this.setState({ isHovered: true });

      if (onAnalytics) {
        onAnalytics('hover_start', {
          timestamp: new Date(),
          itemId: this.props.id,
          itemType: this.props.type,
          itemTitle: this.props.title
        });
      }
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { enableHover, onAnalytics } = this.props;

    if (enableHover) {
      this.setState({ isHovered: false });

      if (onAnalytics) {
        onAnalytics('hover_end', {
          timestamp: new Date(),
          itemId: this.props.id,
          itemType: this.props.type,
          itemTitle: this.props.title,
          duration: Date.now() - (this.state.mounted ? Date.now() : Date.now())
        });
      }
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { enableFocus, onAnalytics } = this.props;

    if (enableFocus) {
      this.setState({ isFocused: true });

      if (onAnalytics) {
        onAnalytics('focus_start', {
          timestamp: new Date(),
          itemId: this.props.id,
          itemType: this.props.type,
          itemTitle: this.props.title
        });
      }
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { enableFocus, onAnalytics } = this.props;

    if (enableFocus) {
      this.setState({ isFocused: false });

      if (onAnalytics) {
        onAnalytics('focus_end', {
          timestamp: new Date(),
          itemId: this.props.id,
          itemType: this.props.type,
          itemTitle: this.props.title
        });
      }
    }
  };

  /**
   * Handle click
   */
  private handleClick = (item: IResultItemProps): void => {
    const { onClick, onAnalytics, onKeyboardNavigation } = this.props;

    if (onClick) {
      onClick(item);
    }

    if (onAnalytics) {
      onAnalytics('click', {
        timestamp: new Date(),
        itemId: item.id,
        itemType: item.type,
        itemTitle: item.title,
        itemUrl: item.url
      });
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { onKeyboardNavigation, onAnalytics } = this.props;

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        this.handleClick(this.props);
        break;

      case 'ArrowRight':
        e.preventDefault();
        if (onKeyboardNavigation) {
          onKeyboardNavigation('next', this.props);
        }
        break;

      case 'ArrowLeft':
        e.preventDefault();
        if (onKeyboardNavigation) {
          onKeyboardNavigation('previous', this.props);
        }
        break;

      case 'Home':
        e.preventDefault();
        if (onKeyboardNavigation) {
          onKeyboardNavigation('first', this.props);
        }
        break;

      case 'End':
        e.preventDefault();
        if (onKeyboardNavigation) {
          onKeyboardNavigation('last', this.props);
        }
        break;
    }

    if (onAnalytics) {
      onAnalytics('keyboard_navigation', {
        timestamp: new Date(),
        key: e.key,
        itemId: this.props.id,
        itemType: this.props.type
      });
    }
  };

  /**
   * Get current hover state
   */
  public getHoverState = (): boolean => {
    return this.state.isHovered;
  };

  /**
   * Get current focus state
   */
  public getFocusState = (): boolean => {
    return this.state.isFocused;
  };

  /**
   * Get current error state
   */
  public getErrorState = (): Error | null => {
    return this.state.error;
  };

  /**
   * Focus the result item
   */
  public focus = (): void => {
    const element = document.querySelector(`[data-testid="${this.props.testId}"]`) as HTMLElement;

    if (element) {
      element.focus();
    }
  };

  /**
   * Get item data
   */
  public getItemData = (): IResultItemProps => {
    return {
      id: this.props.id,
      type: this.props.type,
      title: this.props.title,
      description: this.props.description,
      content: this.props.content,
      author: this.props.author,
      metadata: this.props.metadata,
      thumbnail: this.props.thumbnail,
      url: this.props.url,
      variant: this.props.variant,
      showThumbnail: this.props.showThumbnail,
      showAuthor: this.props.showAuthor,
      showMetadata: this.props.showMetadata
    };
  };

  /**
   * Get item type icon
   */
  public getItemTypeIcon = (): string => {
    const icons = {
      user: '👤',
      post: '📝',
      content: '📄',
      page: '📃',
      file: '📁',
      generic: '📎'
    };

    return icons[this.props.type as keyof typeof icons] || icons.generic;
  };

  /**
   * Check if item is interactive
   */
  public isInteractive = (): boolean => {
    return !!(this.props.onClick || this.props.url);
  };

  /**
   * Get item accessibility label
   */
  public getAccessibilityLabel = (): string => {
    const { type, title, author, metadata } = this.props;
    let label = `${type}: ${title}`;

    if (author) {
      label += `, by ${author.name}`;
    }

    if (metadata?.createdAt) {
      label += `, ${metadata.createdAt.toLocaleDateString()}`;
    }

    return label;
  };

  /**
   * Render ResultItem container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableHover, enableFocus, onAnalytics, onKeyboardNavigation, ...resultItemProps } = this.props;
    const { mounted, isHovered, isFocused, hasError, error } = this.state;

    if (!theme) {
      throw new Error('ResultItemContainer component requires a theme prop');
    }

    return (
      <div className="result-item-container-wrapper">
        <ResultItem
          {...resultItemProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          isHovered={isHovered}
          isFocused={isFocused}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onClick={this.handleClick}
        />

        {/* Error Display */}
        {hasError && error && (
          <div className="result-item-error">
            <div className="error-message">
              Error loading result: {error.message}
            </div>
          </div>
        )}

        {/* Interaction Indicators */}
        {enableHover && (
          <div className="interaction-indicators">
            {isHovered && <div className="hover-indicator">👁️ Hovered</div>}
            {isFocused && <div className="focus-indicator">🎯 Focused</div>}
          </div>
        )}
      </div>
    );
  }
}

export default ResultItemContainer;
