/**
 * SearchBar Component Interface
 * 
 * Enterprise-grade interface for search bar component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * SearchBar variant types
 */
export type SearchBarVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * SearchBar size types
 */
export type SearchBarSize = ComponentSize;

/**
 * SearchBar suggestion interface
 */
export interface ISearchBarSuggestion {
  /** Suggestion key */
  key: string;
  /** Suggestion value */
  value: string;
  /** Suggestion label */
  label: ReactNode;
  /** Suggestion description */
  description?: ReactNode;
  /** Suggestion icon */
  icon?: ReactNode;
  /** Suggestion category */
  category?: string;
  /** Suggestion is highlighted */
  highlighted?: boolean;
  /** Suggestion onClick handler */
  onClick?: (suggestion: ISearchBarSuggestion) => void;
}

/**
 * SearchBar component props interface
 */
export interface ISearchBarProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Search placeholder text */
  placeholder?: string;
  /** Search value */
  value?: string;
  /** Default search value */
  defaultValue?: string;
  /** SearchBar variant for visual styling */
  variant?: SearchBarVariant;
  /** SearchBar size for responsive design */
  size?: SearchBarSize;
  /** SearchBar is disabled */
  disabled?: boolean;
  /** SearchBar is loading */
  loading?: boolean;
  /** Show clear button */
  showClear?: boolean;
  /** Show search button */
  showSearch?: boolean;
  /** Show suggestions dropdown */
  showSuggestions?: boolean;
  /** Auto focus search input */
  autoFocus?: boolean;
  /** Debounce search input */
  debounce?: number;
  /** Maximum suggestions to show */
  maxSuggestions?: number;
  /** Search suggestions */
  suggestions?: ISearchBarSuggestion[];
  /** Search icon */
  searchIcon?: ReactNode;
  /** Clear icon */
  clearIcon?: ReactNode;
  /** Loading icon */
  loadingIcon?: ReactNode;
  /** No results message */
  noResultsMessage?: ReactNode;
  /** Search change handler */
  onChange?: (value: string) => void;
  /** Search submit handler */
  onSearch?: (value: string) => void;
  /** Clear handler */
  onClear?: () => void;
  /** Suggestion select handler */
  onSuggestionSelect?: (suggestion: ISearchBarSuggestion) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Key press handler */
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Suggestion render */
  suggestionRender?: (suggestion: ISearchBarSuggestion, index: number) => ReactNode;
  /** Input render */
  inputRender?: (props: any) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom search bar ID */
  id?: string;
  /** Search bar aria label for accessibility */
  ariaLabel?: string;
  /** Search bar aria described by */
  ariaDescribedBy?: string;
  /** Search bar aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * SearchBar style configuration interface
 */
export interface ISearchBarStyleConfig {
  /** SearchBar variant */
  variant?: SearchBarVariant;
  /** SearchBar size */
  size?: SearchBarSize;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show clear modifier */
  showClear?: boolean;
  /** Show search modifier */
  showSearch?: boolean;
  /** Show suggestions modifier */
  showSuggestions?: boolean;
}

/**
 * SearchBar component state interface
 */
export interface ISearchBarState {
  /** Whether search bar is mounted */
  isMounted: boolean;
  /** Current search value */
  value: string;
  /** Whether suggestions are visible */
  suggestionsVisible: boolean;
  /** Highlighted suggestion index */
  highlightedIndex: number;
  /** Debounced value */
  debouncedValue: string;
}

export default ISearchBarProps;
