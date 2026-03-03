/**
 * Sidebar Table of Contents Component
 * 
 * Enterprise-grade sidebar-style table of contents with sticky positioning,
 * collapsible sections, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createTableOfContentsStyles,
  createTOCItemStyles,
  createNavigationTreeStyles
} from './styles/TableOfContents.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * TOC Item
 */
export interface ISidebarTOCItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item level (1-6) */
  level: number;
  /** Item href */
  href?: string;
  /** Item children */
  children?: ISidebarTOCItem[];
  /** Item active state */
  active?: boolean;
  /** Item expanded state */
  expanded?: boolean;
  /** On toggle handler */
  onToggle?: (item: ISidebarTOCItem) => void;
}

/**
 * Sidebar TOC Props
 */
export interface ISidebarTOCProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** TOC items */
  items: ISidebarTOCItem[];
  
  /** TOC title */
  title?: string;
  
  /** Sidebar position */
  position?: 'left' | 'right';
  
  /** Sidebar width */
  width?: number;
  
  /** Sticky positioning */
  sticky?: boolean;
  
  /** Top offset for sticky positioning */
  topOffset?: number;
  
  /** Show progress indicator */
  showProgress?: boolean;
  
  /** Show expand/collapse all */
  showExpandCollapseAll?: boolean;
  
  /** Show item counts */
  showItemCounts?: boolean;
  
  /** Collapsible sections */
  collapsible?: boolean;
  
  /** Default expanded items */
  defaultExpanded?: string[];
  
  /** Animation duration */
  animationDuration?: number;
  
  /** TOC size */
  size?: 'sm' | 'md' | 'lg';
  
  /** TOC variant */
  variant?: 'default' | 'minimal' | 'detailed';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On item click */
  onItemClick?: (item: ISidebarTOCItem) => void;
  
  /** On expand all */
  onExpandAll?: () => void;
  
  /** On collapse all */
  onCollapseAll?: () => void;
}

/**
 * Sidebar Table of Contents Component
 * 
 * A comprehensive sidebar-style table of contents that provides sticky positioning,
 * collapsible sections, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class SidebarTOC extends React.PureComponent<ISidebarTOCProps, { 
  expandedItems: Set<string>;
  activeItem: string | null;
  progress: number;
}> {
  static defaultProps: Partial<ISidebarTOCProps> = {
    position: 'left',
    width: 280,
    sticky: true,
    topOffset: 0,
    showProgress: true,
    showExpandCollapseAll: true,
    showItemCounts: false,
    collapsible: true,
    defaultExpanded: [],
    animationDuration: 300,
    size: 'md',
    variant: 'default',
    testId: 'sidebar-toc'
  };

  /**
   * Component state
   */
  public state = {
    expandedItems: new Set(this.props.defaultExpanded || []),
    activeItem: null,
    progress: 0
  };

  private observer: IntersectionObserver | null = null;
  private itemRefs: Map<string, HTMLDivElement> = new Map();

  /**
   * Component did mount - setup scroll spy
   */
  public componentDidMount(): void {
    this.setupScrollSpy();
    this.calculateProgress();
  }

  /**
   * Component did update - update scroll spy
   */
  public componentDidUpdate(prevProps: ISidebarTOCProps): void => {
    if (prevProps.items !== this.props.items) {
      this.setupScrollSpy();
    }
  }

  /**
   * Component will unmount - cleanup observer
   */
  public componentWillUnmount(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  /**
   * Setup scroll spy observer
   */
  private setupScrollSpy = (): void => {
    if (this.observer) {
      this.observer.disconnect();
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.setState({ activeItem: entry.target.id });
          }
        });
      },
      {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
      }
    );

    // Observe all item refs
    this.itemRefs.forEach((ref) => {
      if (ref) {
        this.observer?.observe(ref);
      }
    });
  };

  /**
   * Calculate reading progress
   */
  private calculateProgress = (): void => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    
    this.setState({ progress });
  };

  /**
   * Handle scroll
   */
  private handleScroll = (): void => {
    this.calculateProgress();
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: ISidebarTOCItem): void => {
    const { onItemClick } = this.props;
    
    if (onItemClick) {
      onItemClick(item);
    }
    
    // Scroll to item
    if (item.href) {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  /**
   * Handle item toggle
   */
  private handleItemToggle = (item: ISidebarTOCItem): void => {
    const { expandedItems } = this.state;
    const { collapsible } = this.props;
    
    if (!collapsible) return;
    
    let newExpandedItems: Set<string>;
    
    if (expandedItems.has(item.id)) {
      newExpandedItems = new Set(expandedItems);
      newExpandedItems.delete(item.id);
    } else {
      newExpandedItems = new Set(expandedItems);
      newExpandedItems.add(item.id);
    }
    
    this.setState({ expandedItems: newExpandedItems });
    
    if (item.onToggle) {
      item.onToggle(item);
    }
  };

  /**
   * Handle expand all
   */
  private handleExpandAll = (): void => {
    const { onExpandAll } = this.props;
    
    const allItemIds = this.getAllItemIds(this.props.items);
    this.setState({ expandedItems: new Set(allItemIds) });
    
    if (onExpandAll) {
      onExpandAll();
    }
  };

  /**
   * Handle collapse all
   */
  private handleCollapseAll = (): void => {
    const { onCollapseAll } = this.props;
    
    this.setState({ expandedItems: new Set() });
    
    if (onCollapseAll) {
      onCollapseAll();
    }
  };

  /**
   * Get all item IDs recursively
   */
  private getAllItemIds = (items: ISidebarTOCItem[]): string[] => {
    let ids: string[] = [];
    
    items.forEach(item => {
      if (item.children && item.children.length > 0) {
        ids.push(item.id);
        ids = ids.concat(this.getAllItemIds(item.children));
      }
    });
    
    return ids;
  };

  /**
   * Count items recursively
   */
  private countItems = (items: ISidebarTOCItem[]): number => {
    let count = 0;
    
    items.forEach(item => {
      count++;
      if (item.children) {
        count += this.countItems(item.children);
      }
    });
    
    return count;
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ISidebarTOCProps): boolean => {
    if (!props.theme) {
      console.warn('SidebarTOC: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('SidebarTOC: items prop is required and cannot be empty');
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
   * Get sidebar styles
   */
  private getSidebarStyles = (): React.CSSProperties => {
    const { theme, position, width, sticky, topOffset } = this.props;
    
    const baseStyles = createTableOfContentsStyles(theme, {
      size: this.props.size || 'md',
      variant: this.props.variant || 'default'
    });
    
    const positionStyles: Record<string, React.CSSProperties> = {
      left: {
        [sticky ? 'position' : 'position']: sticky ? 'fixed' : 'relative',
        left: sticky ? 0 : 'auto',
        right: sticky ? 'auto' : 0,
        top: sticky ? topOffset : 'auto'
      },
      right: {
        [sticky ? 'position' : 'position']: sticky ? 'fixed' : 'relative',
        right: sticky ? 0 : 'auto',
        left: sticky ? 'auto' : 0,
        top: sticky ? topOffset : 'auto'
      }
    };
    
    return {
      ...baseStyles,
      ...positionStyles[position || 'left'],
      width: width || 280,
      height: sticky ? 'calc(100vh - ' + (topOffset || 0) + 'px)' : 'auto',
      overflowY: 'auto',
      backgroundColor: theme.colors.background.primary,
      border: `1px solid ${theme.colors.border.primary}`,
      boxShadow: sticky ? '0 2px 8px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  /**
   * Get item styles
   */
  private getItemStyles = (item: ISidebarTOCItem, isActive: boolean): React.CSSProperties => {
    const { theme, variant } = this.props;
    
    const baseStyles = createTOCItemStyles(theme, {
      size: this.props.size || 'md',
      variant: variant || 'default'
    });
    
    const levelPadding = (item.level - 1) * 16;
    
    return {
      ...baseStyles,
      paddingLeft: `${16 + levelPadding}px`,
      paddingRight: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.sm,
      cursor: 'pointer',
      backgroundColor: isActive ? theme.colors.background.secondary : 'transparent',
      color: isActive ? theme.colors.brand?.['500'] || '#3b82f6' : theme.colors.text.primary,
      borderLeft: isActive ? `3px solid ${theme.colors.brand?.['500'] || '#3b82f6'}` : '3px solid transparent',
      transition: 'all 0.2s ease',
      ':hover': {
        backgroundColor: theme.colors.background.secondary
      }
    };
  };

  /**
   * Render expand/collapse buttons
   */
  private renderExpandCollapseButtons = (): React.ReactNode => {
    const { theme, showExpandCollapseAll, collapsible } = this.props;
    const { expandedItems } = this.state;
    
    if (!showExpandCollapseAll || !collapsible) return null;
    
    const allItemIds = this.getAllItemIds(this.props.items);
    const allExpanded = expandedItems.size === allItemIds.length;
    
    return (
      <div style={{
        display: 'flex',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.md,
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.primary}`
      }}>
        <Button
          theme={theme}
          variant="ghost"
          size="xs"
          onClick={this.handleExpandAll}
          disabled={allExpanded}
          style={{
            fontSize: theme.typography.fontSize.xs,
            padding: `${theme.spacing.xs} ${theme.spacing.sm}`
          }}
        >
          Expand All
        </Button>
        
        <Button
          theme={theme}
          variant="ghost"
          size="xs"
          onClick={this.handleCollapseAll}
          disabled={expandedItems.size === 0}
          style={{
            fontSize: theme.typography.fontSize.xs,
            padding: `${theme.spacing.xs} ${theme.spacing.sm}`
          }}
        >
          Collapse All
        </Button>
      </div>
    );
  };

  /**
   * Render progress indicator
   */
  private renderProgressIndicator = (): React.ReactNode => {
    const { theme, showProgress } = this.props;
    const { progress } = this.state;
    
    if (!showProgress) return null;
    
    return (
      <div style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.primary}`
      }}>
        <Text
          theme={theme}
          variant="caption"
          color="tertiary"
          style={{ marginBottom: theme.spacing.xs }}
        >
          Reading Progress
        </Text>
        <div style={{
          height: '4px',
          backgroundColor: theme.colors.background.secondary,
          borderRadius: theme.radius.full,
          overflow: 'hidden'
        }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
              borderRadius: theme.radius.full,
              transition: 'width 0.3s ease'
            }}
          />
        </div>
        <Text
          theme={theme}
          variant="caption"
          color="tertiary"
          style={{ marginTop: theme.spacing.xs }}
        >
          {Math.round(progress)}% complete
        </Text>
      </div>
    );
  };

  /**
   * Render TOC item
   */
  private renderTOCItem = (item: ISidebarTOCItem, depth: number = 0): React.ReactNode => {
    const { theme, showItemCounts, collapsible, animationDuration } = this.props;
    const { expandedItems, activeItem } = this.state;
    
    const isActive = activeItem === item.id;
    const isExpanded = expandedItems.has(item.id);
    const hasChildren = item.children && item.children.length > 0;
    const itemCount = hasChildren ? this.countItems(item.children) : 0;
    
    return (
      <div key={item.id} style={{ position: 'relative' }}>
        {/* Item */}
        <div
          style={this.getItemStyles(item, isActive)}
          onClick={() => this.handleItemClick(item)}
        >
          {/* Toggle Button */}
          {collapsible && hasChildren && (
            <Button
              theme={theme}
              variant="ghost"
              size="xs"
              onClick={(e) => {
                e.stopPropagation();
                this.handleItemToggle(item);
              }}
              style={{
                position: 'absolute',
                left: '4px',
                top: '50%',
                transform: 'translateY(-50%)',
                padding: '2px',
                minWidth: 'auto',
                width: '16px',
                height: '16px',
                fontSize: theme.typography.fontSize.xs
              }}
            >
              {isExpanded ? '−' : '+'}
            </Button>
          )}
          
          {/* Item Content */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%'
          }}>
            <Text
              theme={theme}
              variant="body2"
              weight={isActive ? 'semibold' : 'normal'}
              color="inherit"
              style={{
                fontSize: variant === 'detailed' ? theme.typography.fontSize.sm : theme.typography.fontSize.xs,
                lineHeight: 1.4
              }}
            >
              {item.title}
            </Text>
            
            {/* Item Count */}
            {showItemCounts && hasChildren && (
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
                style={{
                  fontSize: theme.typography.fontSize.xs,
                  opacity: 0.7
                }}
              >
                ({itemCount})
              </Text>
            )}
          </div>
        </div>
        
        {/* Children */}
        {hasChildren && isExpanded && (
          <div style={{
            overflow: 'hidden',
            transition: `max-height ${animationDuration}ms ease-in-out`,
            maxHeight: isExpanded ? '1000px' : '0'
          }}>
            {item.children?.map(child => 
              this.renderTOCItem(child, depth + 1)
            )}
          </div>
        )}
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
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const tocTheme = this.getTheme();

    // Generate styles
    const sidebarStyles = this.getSidebarStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={sidebarStyles}
        onScroll={this.handleScroll}
      >
        {/* Header */}
        {(title || this.props.showProgress || this.props.showExpandCollapseAll) && (
          <div style={{
            padding: theme.spacing.md,
            borderBottom: `1px solid ${theme.colors.border.primary}`
          }}>
            {title && (
              <Text
                theme={theme}
                variant="h6"
                weight="semibold"
                color="primary"
                style={{ marginBottom: theme.spacing.md }}
              >
                {title}
              </Text>
            )}
            
            {this.renderProgressIndicator()}
            {this.renderExpandCollapseButtons()}
          </div>
        )}
        
        {/* TOC Items */}
        <div style={{ padding: theme.spacing.sm }}>
          {this.props.items.map(item => 
            this.renderTOCItem(item)
          )}
        </div>
      </div>
    );
  }
}

export default SidebarTOC;
