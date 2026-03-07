/**
 * Base component props interface
 */
import { ThemeTokens } from '@quiet-space/core-theming';

export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Search Suggestion interface
 */
export interface ISearchSuggestion {
  id: string;
  text: string;
  type: 'page' | 'user' | 'content' | 'tag';
  url?: string;
  metadata?: any;
}

/**
 * Search Input Props
 */
export interface ISearchInputProps extends BaseComponentProps {
  placeholder?: string;
  disabled?: boolean;
  debounceMs?: number;
  minQueryLength?: number;
  maxSuggestions?: number;
  onSearch?: (query: string) => Promise<ISearchSuggestion[]>;
  onSuggestionClick?: (suggestion: ISearchSuggestion) => void;
  onQueryChange?: (query: string) => void;
  showSuggestions?: boolean;
  autoFocus?: boolean;
  clearOnSelect?: boolean;
}

/**
 * Search Input State
 */
export interface ISearchInputState {
  query: string;
  suggestions: ISearchSuggestion[];
  isLoading: boolean;
  errorMessage: string | null;
  isDropdownOpen: boolean;
  selectedIndex: number;
  showSuggestions: boolean;
  mounted: boolean;
  error?: Error | null;
  errorInfo?: any;
}
