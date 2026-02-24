import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Search result interface
 */
export interface ISearchResult {
    id: string;
    type: 'user' | 'post';
    title: string;
    description?: string;
    url?: string;
    metadata?: Record<string, any>;
}

/**
 * Search methods interface
 */
export interface ISearchMethods {
    query: string;
    focused: boolean;
    loading: boolean;
    results: ISearchResult[];
    userResults: ISearchResult[];
    postResults: ISearchResult[];
    onQueryChange: (query: string) => void;
    onFocus: () => void;
    onBlur: () => void;
    onSearch: (query: string) => void;
}

/**
 * Props for SearchContainer component
 */
export interface ISearchContainerProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Search service interface */
    searchService?: {
        searchUsers: (query: string) => Promise<ISearchResult[]>;
        searchPosts: (query: string) => Promise<ISearchResult[]>;
        searchAll: (query: string) => Promise<ISearchResult[]>;
    };
    
    /** Initial search query */
    initialQuery?: string;
    
    /** Show user results */
    showUserResults?: boolean;
    
    /** Show post results */
    showPostResults?: boolean;
    
    /** Placeholder text */
    placeholder?: string;
    
    /** Minimum characters before search */
    minSearchLength?: number;
    
    /** Debounce delay in milliseconds */
    debounceDelay?: number;
    
    /** Search callback */
    onSearch?: (query: string, results: ISearchResult[]) => void;
    
    /** Result selection callback */
    onResultSelect?: (result: ISearchResult) => void;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom search bar component */
    SearchBarComponent?: React.ComponentType<ISearchMethods>;
    
    /** Custom results component */
    ResultsComponent?: React.ComponentType<{ results: ISearchResult[]; loading: boolean }>;
    
    /** Custom user results component */
    UserResultsComponent?: React.ComponentType<{ results: ISearchResult[]; loading: boolean }>;
    
    /** Custom post results component */
    PostResultsComponent?: React.ComponentType<{ results: ISearchResult[]; loading: boolean }>;
}

/**
 * State for SearchContainer component
 */
interface ISearchContainerState {
    query: string;
    focused: boolean;
    loading: boolean;
    results: ISearchResult[];
    userResults: ISearchResult[];
    postResults: ISearchResult[];
    error: string | null;
    searchTimeout: NodeJS.Timeout | null;
}

/**
 * Creates styles for SearchContainer component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
const createSearchContainerStyles = (theme: ThemeTokens): { [key: string]: string } => {
    return {
        container: css`
            font-family: ${theme.typography.fontFamily.sans[0]};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            max-width: 800px;
            margin: 0 auto;
            padding: ${theme.spacing.lg};
        `,
        
        searchContainer: css`
            position: relative;
            margin-bottom: ${theme.spacing.lg};
        `,
        
        searchFocused: css`
            box-shadow: 0 4px 8px -4px rgba(0, 0, 0, 0.1);
        `,
        
        resultsContainer: css`
            display: none;
            opacity: 0;
            transition: opacity 0.2s ease-in-out;
        `,
        
        resultsVisible: css`
            display: block;
            opacity: 1;
        `,
        
        loadingSpinner: css`
            display: flex;
            justify-content: center;
            align-items: center;
            padding: ${theme.spacing.lg};
        `,
        
        spinner: css`
            width: 24px;
            height: 24px;
            border: 2px solid ${theme.colors.border.light};
            border-top: 2px solid ${theme.colors.brand[500]};
            border-radius: 50%;
            animation: spin 1s linear infinite;
        `,
        
        errorContainer: css`
            background: ${theme.colors.semantic.error}20;
            border: 1px solid ${theme.colors.semantic.error};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md};
            margin-bottom: ${theme.spacing.lg};
            text-align: center;
        `,
        
        errorText: css`
            color: ${theme.colors.semantic.error};
            margin: 0;
            font-size: ${theme.typography.fontSize.sm};
        `,
        
        noResults: css`
            text-align: center;
            padding: ${theme.spacing.xl};
            color: ${theme.colors.text.secondary};
        `,
        
        noResultsIcon: css`
            font-size: ${theme.typography.fontSize['3xl']};
            margin-bottom: ${theme.spacing.sm};
            opacity: 0.5;
        `,
        
        resultsGrid: css`
            display: grid;
            gap: ${theme.spacing.md};
        `,
        
        resultItem: css`
            padding: ${theme.spacing.md};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.primary};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover {
                border-color: ${theme.colors.brand[500]};
                transform: translateY(-1px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
        `,
        
        resultTitle: css`
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            color: ${theme.colors.text.primary};
            margin: 0 0 ${theme.spacing.xs} 0;
        `,
        
        resultDescription: css`
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
            margin: 0;
            line-height: 1.4;
        `,
        
        resultMeta: css`
            font-size: ${theme.typography.fontSize.xs};
            color: ${theme.colors.text.tertiary};
            margin-top: ${theme.spacing.xs};
        `
    };
};

/**
 * SearchContainer Component - Enterprise Class-Based Implementation
 * 
 * SearchContainer component for search functionality with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class SearchContainer extends PureComponent<ISearchContainerProps, ISearchContainerState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<ISearchContainerProps> = {
        initialQuery: '',
        showUserResults: true,
        showPostResults: true,
        placeholder: 'Search...',
        minSearchLength: 2,
        debounceDelay: 300,
        className: '',
        testId: 'search-container'
    };

    /**
     * Constructor with proper initialization
     * @param {ISearchContainerProps} props - Component props
     */
    constructor(props: ISearchContainerProps) {
        super(props);

        this.state = {
            query: props.initialQuery || '',
            focused: false,
            loading: false,
            results: [],
            userResults: [],
            postResults: [],
            error: null,
            searchTimeout: null
        };

        // Explicit method binding for enterprise patterns
        this.handleQueryChange = this.handleQueryChange.bind(this);
        this.handleFocus = this.handleFocus.bind(this);
        this.handleBlur = this.handleBlur.bind(this);
        this.handleSearch = this.handleSearch.bind(this);
        this.handleResultSelect = this.handleResultSelect.bind(this);
        this.performSearch = this.performSearch.bind(this);
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Component will unmount lifecycle
     */
    public componentWillUnmount(): void {
        if (this.state.searchTimeout) {
            clearTimeout(this.state.searchTimeout);
        }
    }

    /**
     * Component did update lifecycle
     */
    public componentDidUpdate(prevProps: ISearchContainerProps): void {
        if (prevProps.initialQuery !== this.props.initialQuery) {
            this.setState({ query: this.props.initialQuery || '' });
        }
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('SearchContainer: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Handles query input changes
     * @param {string} query - New query string
     */
    private handleQueryChange = (query: string): void => {
        this.setState({ query });

        // Debounce search
        if (this.state.searchTimeout) {
            clearTimeout(this.state.searchTimeout);
        }

        const timeout = setTimeout(() => {
            this.performSearch(query);
        }, this.props.debounceDelay || 300);

        this.setState({ searchTimeout: timeout });
    };

    /**
     * Handles search input focus
     */
    private handleFocus = (): void => {
        this.setState({ focused: true });
    };

    /**
     * Handles search input blur
     */
    private handleBlur = (): void => {
        this.setState({ focused: false });
    };

    /**
     * Handles search submission
     * @param {string} query - Search query
     */
    private handleSearch = (query: string): void => {
        this.setState({ query });
        this.performSearch(query);
    };

    /**
     * Handles result selection
     * @param {ISearchResult} result - Selected result
     */
    private handleResultSelect = (result: ISearchResult): void => {
        const { onResultSelect } = this.props;

        if (onResultSelect) {
            onResultSelect(result);
        }
    };

    /**
     * Performs search with debouncing
     * @param {string} query - Search query
     */
    private performSearch = async (query: string): Promise<void> => {
        const { searchService, minSearchLength, onSearch } = this.props;

        if (query.length < (minSearchLength || 2)) {
            this.setState({
                results: [],
                userResults: [],
                postResults: [],
                loading: false,
                error: null
            });
            return;
        }

        this.setState({ loading: true, error: null });

        try {
            let results: ISearchResult[] = [];
            let userResults: ISearchResult[] = [];
            let postResults: ISearchResult[] = [];

            if (searchService) {
                // Perform actual search
                if (this.props.showUserResults && searchService.searchUsers) {
                    userResults = await searchService.searchUsers(query);
                }
                if (this.props.showPostResults && searchService.searchPosts) {
                    postResults = await searchService.searchPosts(query);
                }
                if (searchService.searchAll) {
                    results = await searchService.searchAll(query);
                }
            } else {
                // Mock search for development
                const mockResults = await this.mockSearch(query);
                results = mockResults;
                userResults = mockResults.filter(r => r.type === 'user');
                postResults = mockResults.filter(r => r.type === 'post');
            }

            this.setState({
                results,
                userResults,
                postResults,
                loading: false,
                error: null
            });

            // Notify parent of search results
            if (onSearch) {
                onSearch(query, results);
            }

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Search failed';
            this.setState({
                loading: false,
                error: errorMessage,
                results: [],
                userResults: [],
                postResults: []
            });
        }
    };

    /**
     * Mock search for development
     * @param {string} query - Search query
     * @returns {Promise<ISearchResult[]>} Mock search results
     */
    private mockSearch = async (query: string): Promise<ISearchResult[]> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Mock data
        const mockResults: ISearchResult[] = [
            {
                id: '1',
                type: 'user',
                title: 'John Doe',
                description: 'Software Developer',
                url: '/users/john-doe',
                metadata: { followers: 1234, following: 567 }
            },
            {
                id: '2',
                type: 'post',
                title: 'Hello World',
                description: 'My first post on the platform',
                url: '/posts/1',
                metadata: { likes: 42, comments: 8, date: '2024-01-01' }
            },
            {
                id: '3',
                type: 'user',
                title: 'Jane Smith',
                description: 'Product Designer',
                url: '/users/jane-smith',
                metadata: { followers: 2345, following: 890 }
            }
        ];

        // Filter mock results based on query
        return mockResults.filter(result =>
            result.title.toLowerCase().includes(query.toLowerCase()) ||
            result.description?.toLowerCase().includes(query.toLowerCase())
        );
    };

    /**
     * Renders search bar
     * @returns {ReactNode} Rendered search bar
     */
    private renderSearchBar = (): ReactNode => {
        const { SearchBarComponent, placeholder } = this.props;
        const { query, focused } = this.state;
        const styles = createSearchContainerStyles(this.props.theme);

        const searchMethods: ISearchMethods = {
            query,
            focused,
            loading: this.state.loading,
            results: this.state.results,
            userResults: this.state.userResults,
            postResults: this.state.postResults,
            onQueryChange: this.handleQueryChange,
            onFocus: this.handleFocus,
            onBlur: this.handleBlur,
            onSearch: this.handleSearch
        };

        if (SearchBarComponent) {
            return (
                <div className={css(styles.searchContainer, focused && styles.searchFocused)}>
                    <SearchBarComponent {...searchMethods} />
                </div>
            );
        }

        return (
            <div className={css(styles.searchContainer, focused && styles.searchFocused)}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => this.handleQueryChange(e.target.value)}
                    onFocus={this.handleFocus}
                    onBlur={this.handleBlur}
                    placeholder={placeholder || 'Search...'}
                    style={{
                        width: '100%',
                        padding: this.props.theme.spacing.md,
                        border: `1px solid ${this.props.theme.colors.border.medium}`,
                        borderRadius: this.props.theme.radius.md,
                        fontSize: this.props.theme.typography.fontSize.base,
                        background: this.props.theme.colors.background.primary,
                        color: this.props.theme.colors.text.primary,
                        boxSizing: 'border-box'
                    }}
                />
            </div>
        );
    };

    /**
     * Renders loading state
     * @returns {ReactNode} Loading component
     */
    private renderLoading = (): ReactNode => {
        const styles = createSearchContainerStyles(this.props.theme);

        return (
            <div className={styles.loadingSpinner}>
                <div className={styles.spinner} />
                <span>Searching...</span>
            </div>
        );
    };

    /**
     * Renders error state
     * @returns {ReactNode} Error component
     */
    private renderError = (): ReactNode => {
        const { error } = this.state;
        const styles = createSearchContainerStyles(this.props.theme);

        if (!error) return null;

        return (
            <div className={styles.errorContainer}>
                <p className={styles.errorText}>❌ {error}</p>
            </div>
        );
    };

    /**
     * Renders no results state
     * @returns {ReactNode} No results component
     */
    private renderNoResults = (): ReactNode => {
        const styles = createSearchContainerStyles(this.props.theme);

        return (
            <div className={styles.noResults}>
                <div className={styles.noResultsIcon}>🔍</div>
                <p>No results found for "{this.state.query}"</p>
            </div>
        );
    };

    /**
     * Renders search results
     * @returns {ReactNode} Results component
     */
    private renderResults = (): ReactNode => {
        const { ResultsComponent, UserResultsComponent, PostResultsComponent, showUserResults, showPostResults } = this.props;
        const { results, userResults, postResults, loading } = this.state;
        const styles = createSearchContainerStyles(this.props.theme);

        if (loading) {
            return this.renderLoading();
        }

        if (this.state.error) {
            return this.renderError();
        }

        if (results.length === 0 && this.state.query.length >= (this.props.minSearchLength || 2)) {
            return this.renderNoResults();
        }

        if (ResultsComponent) {
            return <ResultsComponent results={results} loading={loading} />;
        }

        return (
            <div className={css(styles.resultsContainer, this.state.query.length >= (this.props.minSearchLength || 2) && styles.resultsVisible)}>
                {showUserResults && UserResultsComponent && (
                    <UserResultsComponent results={userResults} loading={loading} />
                )}
                
                {showPostResults && PostResultsComponent && (
                    <PostResultsComponent results={postResults} loading={loading} />
                )}
                
                {!ResultsComponent && !UserResultsComponent && !PostResultsComponent && (
                    <div className={styles.resultsGrid}>
                        {results.map((result) => (
                            <div
                                key={result.id}
                                className={styles.resultItem}
                                onClick={() => this.handleResultSelect(result)}
                            >
                                <h3 className={styles.resultTitle}>{result.title}</h3>
                                {result.description && (
                                    <p className={styles.resultDescription}>{result.description}</p>
                                )}
                                {result.metadata && (
                                    <div className={styles.resultMeta}>
                                        {Object.entries(result.metadata).map(([key, value]) => (
                                            <span key={key}>
                                                {key}: {value}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const styles = createSearchContainerStyles(this.props.theme);

        return (
            <div className={css(styles.container, className)} data-testid={testId}>
                {this.renderSearchBar()}
                {this.renderResults()}
            </div>
        );
    }
}

export default SearchContainer;
