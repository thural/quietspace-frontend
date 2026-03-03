/**
 * FAQ Components Interfaces
 * 
 * TypeScript interfaces for FAQ components with accordion Q&A sections
 * and comprehensive search functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * FAQ item types
 */
export type FAQItemType = 'question' | 'answer' | 'category' | 'section';

/**
 * FAQ item status
 */
export type FAQItemStatus = 'open' | 'closed' | 'expanded' | 'collapsed';

/**
 * FAQ variants
 */
export type FAQVariant = 'default' | 'minimal' | 'detailed' | 'sidebar' | 'card';

/**
 * FAQ sizes
 */
export type FAQSize = 'sm' | 'md' | 'lg';

/**
 * FAQ search modes
 */
export type FAQSearchMode = 'instant' | 'debounced' | 'manual';

/**
 * FAQ item interface
 */
export interface FAQItem {
  /** Item ID */
  id: string;
  /** Item type */
  type: FAQItemType;
  /** Item title/question */
  title: string;
  /** Item content/answer */
  content?: string | ReactNode;
  /** Item category */
  category?: string;
  /** Item tags */
  tags?: string[];
  /** Item status */
  status?: FAQItemStatus;
  /** Item is featured */
  featured?: boolean;
  /** Item is pinned */
  pinned?: boolean;
  /** Item has helpful votes */
  helpfulVotes?: number;
  /** Item has not helpful votes */
  notHelpfulVotes?: number;
  /** Item view count */
  viewCount?: number;
  /** Item last updated */
  lastUpdated?: string | Date;
  /** Item author */
  author?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  /** Item children */
  children?: FAQItem[];
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * FAQ category interface
 */
export interface FAQCategory {
  /** Category ID */
  id: string;
  /** Category name */
  name: string;
  /** Category description */
  description?: string;
  /** Category icon */
  icon?: ReactNode;
  /** Category color */
  color?: string;
  /** Category item count */
  itemCount?: number;
  /** Category is expanded */
  expanded?: boolean;
}

/**
 * FAQ configuration
 */
export interface FAQConfig {
  /** Show search */
  showSearch?: boolean;
  /** Show categories */
  showCategories?: boolean;
  /** Show tags */
  showTags?: boolean;
  /** Show helpful voting */
  showHelpfulVoting?: boolean;
  /** Show view counts */
  showViewCounts?: boolean;
  /** Show authors */
  showAuthors?: boolean;
  /** Show last updated */
  showLastUpdated?: boolean;
  /** Show expand all */
  showExpandAll?: boolean;
  /** Show collapse all */
  showCollapseAll?: boolean;
  /** Allow multiple open */
  allowMultipleOpen?: boolean;
  /** Auto close others */
  autoCloseOthers?: boolean;
  /** Search mode */
  searchMode?: FAQSearchMode;
  /** Search debounce time */
  searchDebounce?: number;
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Highlight search terms */
  highlightSearchTerms?: boolean;
  /** Sort by */
  sortBy?: 'relevance' | 'popularity' | 'recent' | 'alphabetical';
  /** Sort order */
  sortOrder?: 'asc' | 'desc';
  /** Max items per category */
  maxItemsPerCategory?: number;
  /** Show load more */
  showLoadMore?: boolean;
  /** Collapsible categories */
  collapsibleCategories?: boolean;
}

/**
 * FAQ component props
 */
export interface IFAQProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** FAQ items */
  items: FAQItem[];
  
  /** FAQ categories */
  categories?: FAQCategory[];
  
  /** FAQ variant */
  variant?: FAQVariant;
  
  /** FAQ size */
  size?: FAQSize;
  
  /** FAQ configuration */
  config?: FAQConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onItemClick?: (item: FAQItem) => void;
  
  /** Item expand handler */
  onItemExpand?: (item: FAQItem) => void;
  
  /** Item collapse handler */
  onItemCollapse?: (item: FAQItem) => void;
  
  /** Search handler */
  onSearch?: (query: string) => void;
  
  /** Category click handler */
  onCategoryClick?: (category: FAQCategory) => void;
  
  /** Helpful vote handler */
  onHelpfulVote?: (item: FAQItem, helpful: boolean) => void;
  
  /** Load more handler */
  onLoadMore?: (category?: string) => void;
}

/**
 * FAQ component state
 */
export interface IFAQState {
  /** Search query */
  searchQuery: string;
  /** Search results */
  searchResults: FAQItem[];
  /** Expanded items */
  expandedItems: Set<string>;
  /** Expanded categories */
  expandedCategories: Set<string>;
  /** Active category */
  activeCategory?: string;
  /** Is search active */
  isSearchActive: boolean;
  /** Voting state */
  votingState: Map<string, boolean>;
  /** Loading state */
  isLoading: boolean;
}

/**
 * FAQ item component props
 */
export interface IFAQItemProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** FAQ item data */
  item: FAQItem;
  
  /** Item is expanded */
  expanded?: boolean;
  
  /** Show helpful voting */
  showHelpfulVoting?: boolean;
  
  /** Show view counts */
  showViewCounts?: boolean;
  
  /** Show authors */
  showAuthors?: boolean;
  
  /** Show last updated */
  showLastUpdated?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onClick?: (item: FAQItem) => void;
  
  /** Expand handler */
  onExpand?: (item: FAQItem) => void;
  
  /** Collapse handler */
  onCollapse?: (item: FAQItem) => void;
  
  /** Helpful vote handler */
  onHelpfulVote?: (item: FAQItem, helpful: boolean) => void;
}

/**
 * FAQ search component props
 */
export interface IFAQSearchProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Search query */
  value: string;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Search results */
  results?: FAQItem[];
  
  /** Search mode */
  mode?: FAQSearchMode;
  
  /** Debounce time */
  debounce?: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Search change handler */
  onChange: (query: string) => void;
  
  /** Result click handler */
  onResultClick?: (item: FAQItem) => void;
  
  /** Clear handler */
  onClear?: () => void;
}

/**
 * FAQ category component props
 */
export interface IFAQCategoryProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Category data */
  category: FAQCategory;
  
  /** Category items */
  items: FAQItem[];
  
  /** Category is expanded */
  expanded?: boolean;
  
  /** Show item count */
  showItemCount?: boolean;
  
  /** Show description */
  showDescription?: boolean;
  
  /** Collapsible */
  collapsible?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Category click handler */
  onClick?: (category: FAQCategory) => void;
  
  /** Expand handler */
  onExpand?: (category: FAQCategory) => void;
  
  /** Collapse handler */
  onCollapse?: (category: FAQCategory) => void;
}

/**
 * FAQ accordion component props
 */
export interface IFAQAccordionProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** FAQ items */
  items: FAQItem[];
  
  /** Allow multiple open */
  allowMultipleOpen?: boolean;
  
  /** Auto close others */
  autoCloseOthers?: boolean;
  
  /** Default open items */
  defaultOpen?: string[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item change handler */
  onChange?: (openItems: string[]) => void;
  
  /** Item expand handler */
  onItemExpand?: (item: FAQItem) => void;
  
  /** Item collapse handler */
  onItemCollapse?: (item: FAQItem) => void;
}

/**
 * FAQ accordion state
 */
export interface IFAQAccordionState {
  /** Open items */
  openItems: Set<string>;
}

/**
 * FAQ filter component props
 */
export interface IFAQFilterProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Available categories */
  categories?: FAQCategory[];
  
  /** Available tags */
  tags?: string[];
  
  /** Selected categories */
  selectedCategories?: string[];
  
  /** Selected tags */
  selectedTags?: string[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Category filter change handler */
  onCategoryChange?: (categories: string[]) => void;
  
  /** Tag filter change handler */
  onTagChange?: (tags: string[]) => void;
  
  /** Clear filters handler */
  onClear?: () => void;
}
