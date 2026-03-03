/**
 * Table of Contents Interfaces
 * 
 * TypeScript interfaces for table of contents components
 * with document navigation and scroll spy functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * TOC item types
 */
export type TOCItemType = 'heading' | 'section' | 'subsection' | 'anchor';

/**
 * TOC item levels
 */
export type TOCItemLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * TOC variants
 */
export type TOCVariant = 'default' | 'minimal' | 'detailed' | 'sidebar' | 'floating';

/**
 * TOC sizes
 */
export type TOCSize = 'sm' | 'md' | 'lg';

/**
 * TOC position
 */
export type TOCPosition = 'left' | 'right' | 'top' | 'bottom' | 'floating';

/**
 * TOC item interface
 */
export interface TOCItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item level */
  level: TOCItemLevel;
  /** Item type */
  type?: TOCItemType;
  /** Item URL/anchor */
  anchor?: string;
  /** Item children */
  children?: TOCItem[];
  /** Item is active */
  active?: boolean;
  /** Item is visible */
  visible?: boolean;
  /** Item progress percentage */
  progress?: number;
  /** Custom icon */
  icon?: ReactNode;
  /** Custom badge */
  badge?: string | number;
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * TOC configuration
 */
export interface TOCConfig {
  /** Show progress indicators */
  showProgress?: boolean;
  /** Show item numbers */
  showNumbers?: boolean;
  /** Show icons */
  showIcons?: boolean;
  /** Show badges */
  showBadges?: boolean;
  /** Show expand/collapse */
  showExpandCollapse?: boolean;
  /** Show search */
  showSearch?: boolean;
  /** Show back to top */
  showBackToTop?: boolean;
  /** Scroll offset */
  scrollOffset?: number;
  /** Smooth scrolling */
  smoothScroll?: boolean;
  /** Auto update active item */
  autoUpdateActive?: boolean;
  /** Highlight active item */
  highlightActive?: boolean;
  /** Collapse inactive sections */
  collapseInactive?: boolean;
  /** Max depth */
  maxDepth?: number;
  /** Min depth */
  minDepth?: number;
  /** Filter by level */
  filterByLevel?: TOCItemLevel[];
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Debounce time for search */
  searchDebounce?: number;
}

/**
 * Table of contents props
 */
export interface ITableOfContentsProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** TOC items */
  items: TOCItem[];
  
  /** TOC variant */
  variant?: TOCVariant;
  
  /** TOC size */
  size?: TOCSize;
  
  /** TOC position */
  position?: TOCPosition;
  
  /** TOC configuration */
  config?: TOCConfig;
  
  /** Current active item ID */
  activeId?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onItemClick?: (item: TOCItem) => void;
  
  /** Item expand handler */
  onItemExpand?: (item: TOCItem) => void;
  
  /** Item collapse handler */
  onItemCollapse?: (item: TOCItem) => void;
  
  /** Search handler */
  onSearch?: (query: string) => void;
  
  /** Back to top handler */
  onBackToTop?: () => void;
}

/**
 * Table of contents state
 */
export interface ITableOfContentsState {
  /** Search query */
  searchQuery: string;
  /** Search results */
  searchResults: TOCItem[];
  /** Expanded items */
  expandedItems: Set<string>;
  /** Active item ID */
  activeId: string;
  /** Scroll position */
  scrollPosition: number;
  /** Is search active */
  isSearchActive: boolean;
  /** Is back to top visible */
  isBackToTopVisible: boolean;
}

/**
 * TOC item component props
 */
export interface ITOCItemProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** TOC item data */
  item: TOCItem;
  
  /** Item level */
  level: TOCItemLevel;
  
  /** Is active */
  active?: boolean;
  
  /** Is expanded */
  expanded?: boolean;
  
  /** Show progress */
  showProgress?: boolean;
  
  /** Show numbers */
  showNumbers?: boolean;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show badges */
  showBadges?: boolean;
  
  /** Show expand/collapse */
  showExpandCollapse?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onClick?: (item: TOCItem) => void;
  
  /** Expand handler */
  onExpand?: (item: TOCItem) => void;
  
  /** Collapse handler */
  onCollapse?: (item: TOCItem) => void;
}

/**
 * TOC search component props
 */
export interface ITOCSearchProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Search query */
  value: string;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Search results */
  results?: TOCItem[];
  
  /** Is active */
  active?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Search change handler */
  onChange: (query: string) => void;
  
  /** Result click handler */
  onResultClick?: (item: TOCItem) => void;
  
  /** Clear handler */
  onClear?: () => void;
}

/**
 * TOC progress indicator props
 */
export interface ITOCProgressProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Progress percentage */
  progress: number;
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Progress size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Progress color */
  color?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Scroll spy configuration
 */
export interface ScrollSpyConfig {
  /** Root element selector */
  root?: string;
  /** Root margin */
  rootMargin?: string;
  /** Threshold for intersection */
  threshold?: number | number[];
  /** Auto update active item */
  autoUpdate?: boolean;
  /** Scroll offset */
  offset?: number;
  /** Smooth scrolling */
  smoothScroll?: boolean;
}

/**
 * Scroll spy props
 */
export interface IScrollSpyProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** TOC items */
  items: TOCItem[];
  
  /** Scroll spy configuration */
  config?: ScrollSpyConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Active item change handler */
  onActiveChange?: (item: TOCItem) => void;
  
  /** Scroll handler */
  onScroll?: (position: number) => void;
}

/**
 * Scroll spy state
 */
export interface IScrollSpyState {
  /** Active item ID */
  activeId: string;
  /** Scroll position */
  scrollPosition: number;
  /** Intersection observers */
  observers: Map<string, IntersectionObserver>;
  /** Item positions */
  itemPositions: Map<string, { top: number; bottom: number }>;
}

/**
 * Navigation tree props
 */
export interface INavigationTreeProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navigation items */
  items: TOCItem[];
  
  /** Tree configuration */
  config?: {
    showProgress?: boolean;
    showNumbers?: boolean;
    showIcons?: boolean;
    showBadges?: boolean;
    maxDepth?: number;
    minDepth?: number;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onItemClick?: (item: TOCItem) => void;
  
  /** Item expand handler */
  onItemExpand?: (item: TOCItem) => void;
  
  /** Item collapse handler */
  onItemCollapse?: (item: TOCItem) => void;
}
