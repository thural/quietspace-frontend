/**
 * Interface for reaction toggle components (LikeToggle, DislikeToggle)
 * Decouples reaction handling from specific implementation
 */
export interface IReactionToggle {
    /** The current user reaction */
    userReaction: any;
    /** Legacy function name for like/dislike actions */
    handleLike?: () => void;
    /** Legacy function name for like/dislike actions */
    handleDislike?: () => void;
    /** Unified reaction handler */
    handleReaction?: () => void;
    /** Type of reaction (like/dislike) */
    reactionType?: 'like' | 'dislike';
    /** Whether the button is currently active */
    isActive?: boolean;
    /** Accessibility label */
    ariaLabel?: string;
}

/**
 * Interface for comment toggle functionality
 * Decouples comment interaction from specific implementation
 */
export interface ICommentToggle {
    /** Whether the user has commented */
    hasCommented: boolean;
    /** Function to toggle comment form visibility */
    toggleForm: () => void;
    /** Number of comments */
    commentCount?: number;
    /** Accessibility label */
    ariaLabel?: string;
}

/**
 * Interface for share menu functionality
 * Decouples sharing actions from specific implementation
 */
export interface IShareMenu {
    /** Function to handle share action */
    handleShareClick: () => void;
    /** Function to handle repost action */
    handleRepostClick: () => void;
    /** Whether the menu is currently visible */
    isVisible?: boolean;
    /** Function to toggle menu visibility */
    toggleVisibility?: () => void;
}

/**
 * Interface for post statistics display
 * Decouples stats display from specific implementation
 */
export interface IPostStats {
    /** Post data containing statistics */
    post: {
        likeCount: number;
        dislikeCount: number;
        shareCount?: number;
        viewCount?: number;
    };
    /** Total number of comments */
    commentCount: number;
    /** Function to format count display */
    formatCount?: (count: number) => string;
}

/**
 * Interface for interaction actions container
 * Decouples interaction actions from specific implementation
 */
export interface IInteractionActions {
    /** Whether the user has commented */
    hasCommented?: boolean;
    /** Function to toggle comment form visibility */
    toggleCommentForm?: () => void;
    /** Function to handle share action */
    toggleShareForm?: () => void;
    /** Function to handle repost action */
    toggleRepostForm?: () => void;
    /** Layout configuration */
    layout?: 'horizontal' | 'vertical' | 'stacked';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for reaction group container
 * Decouples reaction group from specific implementation
 */
export interface IReactionGroup {
    /** User reaction data (can be null) */
    userReaction?: any;
    /** Like handler function */
    handleLike?: () => void;
    /** Dislike handler function */
    handleDislike?: () => void;
    /** Layout configuration */
    layout?: 'horizontal' | 'vertical' | 'stacked';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for post interactions container
 * Decouples post interactions from specific implementation
 */
export interface IPostInteractions {
    /** Post data */
    post?: any;
    /** Comment count */
    commentCount?: number;
    /** Whether the user has commented */
    hasCommented?: boolean;
    /** Function to handle like action */
    handleLike?: () => void;
    /** Function to handle dislike action */
    handleDislike?: () => void;
    /** Function to toggle share form visibility */
    toggleShareForm?: () => void;
    /** Function to toggle comment form visibility */
    toggleCommentForm?: () => void;
    /** Function to toggle repost form visibility */
    toggleRepostForm?: () => void;
    /** Layout configuration */
    layout?: 'horizontal' | 'vertical' | 'stacked';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for post content display
 * Decouples post content from specific implementation
 */
export interface IPostContent {
    /** Post data */
    post: {
        id: string;
        text: string;
        title?: string;
        author?: {
            id: string;
            name: string;
            avatar?: string;
        };
        createdAt: Date;
        updatedAt?: Date;
        media?: Array<{
            type: 'image' | 'video' | 'document';
            url: string;
            alt?: string;
        }>;
        photo?: any;
        poll?: any;
    };
    /** Whether to show full content or truncated */
    showFullContent?: boolean;
    /** Function to toggle content expansion */
    toggleContentExpansion?: () => void;
    /** Maximum length for truncated content */
    maxLength?: number;
    /** Function to handle content click */
    handleContentClick?: () => void;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for post header display
 * Decouples post header from specific implementation
 */
export interface IPostHeader {
    /** Post author information */
    author: {
        id: string;
        name: string;
        avatar?: string;
        username?: string;
        isVerified?: boolean;
    };
    /** Post creation timestamp */
    createdAt: Date;
    /** Post update timestamp */
    updatedAt?: Date;
    /** Function to handle author click */
    onAuthorClick?: (authorId: string) => void;
    /** Function to handle post menu */
    onPostMenu?: (postId: string) => void;
    /** Whether to show timestamp */
    showTimestamp?: boolean;
    /** Whether to show menu */
    showMenu?: boolean;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for post menu functionality
 * Decouples post menu from specific implementation
 */
export interface IPostMenu {
    /** Post ID */
    postId: string | number;
    /** Function to handle deleting post */
    handleDeletePost?: () => void;
    /** Function to toggle edit form visibility */
    toggleEditForm?: () => void;
    /** Indicates if post can be edited or deleted */
    isMutable?: boolean;
    /** Indicates if post is a repost */
    isRepost?: boolean;
    /** Function to handle save post */
    handleSavePost?: () => void;
    /** Function to handle report post */
    handleReportPost?: () => void;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for complete post card
 * Decouples post card from specific implementation
 */
export interface IPostCard {
    /** Post data */
    post: any;
    /** Post header component */
    header: IPostHeader;
    /** Post content component */
    content: IPostContent;
    /** Post interactions component */
    interactions: IPostInteractions;
    /** Layout variant */
    variant?: 'default' | 'mobile' | 'wide' | 'compact';
    /** CSS class name */
    className?: string;
    /** Click handlers */
    onClick?: (postId: string) => void;
    onAuthorClick?: (authorId: string) => void;
}

/**
 * Interface for create post form functionality
 * Decouples form creation from specific implementation
 */
export interface ICreatePostForm {
    /** Current post data being created */
    postData: {
        userId: string;
        title: string;
        text: string;
        viewAccess: string;
        [key: string]: any;
    };
    /** Poll form visibility and data */
    pollView: {
        enabled: boolean;
        [key: string]: any;
    };
    /** Preview URL for uploaded image */
    previewUrl?: string;
    /** View access options for post */
    viewAccessOptions: Array<{
        value: string;
        label: string;
    }>;
    /** Function to handle form field changes */
    handleChange: (field: string, value: any) => void;
    /** Function to handle form submission */
    handleSubmit: (e: React.FormEvent) => void;
    /** Function to handle view selection */
    handleViewSelect: (option: any) => void;
    /** Function to handle file upload */
    handleFileChange: (file: File) => void;
    /** Function to toggle poll form */
    togglePoll: () => void;
    /** Function to toggle form visibility */
    toggleForm: () => void;
    /** Loading state for form submission */
    isLoading: boolean;
    /** Whether form is disabled */
    isDisabled: boolean;
    /** Layout configuration */
    layout?: 'default' | 'compact' | 'mobile';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for text input components
 * Decouples text input functionality from specific implementation
 */
export interface ITextInput {
    /** Current input value */
    value: string;
    /** Input name/identifier */
    name?: string;
    /** Minimum height for textarea inputs */
    minHeight?: string;
    /** Maximum character length */
    maxLength?: number;
    /** Minimum character length */
    minLength?: number;
    /** Placeholder text */
    placeholder?: string;
    /** Function to handle input changes */
    handleChange: (value: string) => void;
    /** Whether input is disabled */
    disabled?: boolean;
    /** CSS class name */
    className?: string;
    /** Layout variant */
    variant?: 'default' | 'textarea' | 'title';
}

/**
 * Interface for form controls component
 * Decouples form control functionality from specific implementation
 */
export interface IFormControls {
    /** Whether form is currently submitting */
    isLoading: boolean;
    /** Whether submit button should be disabled */
    isDisabled: boolean;
    /** Function to handle form submission */
    handleSubmit: (e: React.FormEvent) => void;
    /** Submit button text */
    submitText?: string;
    /** Loading text */
    loadingText?: string;
    /** CSS class name */
    className?: string;
    /** Layout variant */
    variant?: 'default' | 'compact' | 'mobile';
}

/**
 * Interface for reply input component
 * Decouples reply input functionality from specific implementation
 */
export interface IReplyInput {
    /** Current input value */
    inputValue: string;
    /** User ID for avatar display */
    userId: string | number;
    /** Reference to input element */
    inputRef: React.RefObject<HTMLInputElement>;
    /** Function to handle input changes */
    handleChange: (value: string) => void;
    /** Function to handle form submission */
    handleSubmit: (e: React.FormEvent) => void;
    /** Whether to display user avatar */
    isWithAvatar?: boolean;
    /** Avatar size */
    avatarSize?: string;
    /** Placeholder text */
    placeholder?: string;
    /** Border color */
    borderColor?: string;
    /** Avatar placeholder */
    avatarPlaceholder?: string;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for poll form component
 * Decouples poll form functionality from specific implementation
 */
export interface IPollForm {
    /** Post data containing poll information */
    postData: {
        option1?: string;
        option2?: string;
        option3?: string;
        option4?: string;
        [key: string]: any;
    };
    /** Poll view state */
    pollView: {
        enabled: boolean;
        [key: string]: any;
    };
    /** Function to handle input changes */
    handleChange: (field: string, value: any) => void;
    /** Function to toggle poll visibility */
    togglePoll: () => void;
    /** CSS class name */
    className?: string;
    /** Maximum number of options */
    maxOptions?: number;
    /** Whether to show validation errors */
    showValidation?: boolean;
}

/**
 * Interface for combo menu component
 * Decouples combo menu functionality from specific implementation
 */
export interface IComboMenu {
    /** List of available options */
    options: Array<string>;
    /** Currently selected option */
    selectedOption: string;
    /** Additional text to display */
    textContent: string;
    /** Function to handle option selection */
    handleSelect: (option: string) => void;
    /** CSS class name */
    className?: string;
    /** Menu variant */
    variant?: 'default' | 'compact' | 'dropdown';
    /** Whether menu is disabled */
    disabled?: boolean;
    /** Placeholder text when no option selected */
    placeholder?: string;
}

/**
 * Interface for dependency injection container
 * Decouples DI container functionality from specific implementation
 */
export interface IFeedContainer {
    /** Array of posts to display */
    posts?: Array<any>;
    /** Whether feed is currently loading */
    isLoading?: boolean;
    /** Function to fetch more posts */
    fetchMore?: () => void;
    /** Function to refresh feed */
    refreshFeed?: () => void;
    /** Layout configuration */
    layout?: 'default' | 'grid' | 'masonry';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for feed component with DI
 * Decouples feed component functionality from specific implementation
 */
export interface IFeedComponentDI {
    /** Feed service instance */
    feedService?: any;
    /** Array of posts to display */
    posts?: Array<any>;
    /** Whether feed is currently loading */
    isLoading?: boolean;
    /** Function to fetch feed */
    fetchFeed?: () => void;
    /** Whether overlay is open */
    isOverlayOpen?: boolean;
    /** Function to toggle overlay */
    toggleOverlay?: () => void;
    /** Layout configuration */
    layout?: 'default' | 'grid' | 'masonry';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for feed container component
 * Decouples feed container functionality from specific implementation
 */
export interface IFeedContainer {
    /** Feed data object */
    feedData?: {
        posts: Array<any>;
        loading: boolean;
        error?: any;
    };
    /** Function to handle creating new posts */
    handleCreatePost?: () => void;
    /** Function to handle refreshing feed */
    handleRefresh?: () => void;
    /** Whether to show create post form */
    showCreateForm?: boolean;
    /** Layout configuration */
    layout?: 'default' | 'grid' | 'masonry';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for new feed component
 * Decouples new feed functionality from specific implementation
 */
export interface INewFeed {
    /** Array of feed items to display */
    items: Array<{
        type: 'post' | 'comment';
        data: any;
        id: string;
    }>;
    /** Function to handle loading more items */
    onLoadMore?: () => void;
    /** Layout configuration */
    layout?: 'default' | 'grid' | 'masonry';
    /** Whether to show loading indicator */
    showLoading?: boolean;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for mobile post card component
 * Decouples mobile post card functionality from specific implementation
 */
export interface IPostCardMobile {
    /** Post data */
    post: {
        id: string;
        title?: string;
        content: string;
        author: {
            name: string;
            avatar?: string;
        };
        likes: number;
        comments: number;
        shares?: number;
        createdAt: Date;
    };
    /** Layout variant optimized for mobile */
    variant?: 'compact' | 'card' | 'minimal';
    /** Function to handle post click */
    onClick?: (postId: string) => void;
    /** Function to handle like action */
    onLike?: (postId: string) => void;
    /** Function to handle comment action */
    onComment?: (postId: string) => void;
    /** Function to handle share action */
    onShare?: (postId: string) => void;
    /** Whether to show full content or truncated */
    showFullContent?: boolean;
    /** Maximum content length for mobile display */
    maxContentLength?: number;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for wide post card component
 * Decouples wide post card functionality from specific implementation
 */
export interface IPostCardWide {
    /** Post data */
    post: {
        id: string;
        title?: string;
        content: string;
        author: {
            name: string;
            avatar?: string;
        };
        likes: number;
        comments: number;
        shares?: number;
        createdAt: Date;
        media?: Array<{
            type: 'image' | 'video';
            url: string;
            alt?: string;
        }>;
    };
    /** Layout variant optimized for wide displays */
    variant?: 'full' | 'featured' | 'magazine';
    /** Function to handle post click */
    onClick?: (postId: string) => void;
    /** Function to handle like action */
    onLike?: (postId: string) => void;
    /** Function to handle comment action */
    onComment?: (postId: string) => void;
    /** Function to handle share action */
    onShare?: (postId: string) => void;
    /** Whether to show author information */
    showAuthor?: boolean;
    /** Whether to show media preview */
    showMedia?: boolean;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for wide feed list component
 * Decouples wide feed list functionality from specific implementation
 */
export interface IWideFeedList {
    /** Array of posts to display */
    posts?: Array<{
        id: string;
        title?: string;
        content: string;
        author: {
            name: string;
            avatar?: string;
        };
        likes: number;
        comments: number;
        shares?: number;
        createdAt: Date;
        media?: Array<{
            type: 'image' | 'video';
            url: string;
            alt?: string;
        }>;
    }>;
    /** Whether feed is currently loading */
    isLoading?: boolean;
    /** Function to handle refresh */
    onRefresh?: () => void;
    /** Function to handle load more */
    onLoadMore?: () => void;
    /** Whether to show empty state */
    showEmpty?: boolean;
    /** Layout configuration for wide display */
    layout?: 'grid' | 'masonry' | 'magazine';
    /** Number of columns for grid layout */
    columns?: number;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for toggle form section component
 * Decouples form section toggle functionality from specific implementation
 */
export interface IToggleFormSection {
    /** User data object containing user information */
    user: {
        id: string | number;
        name?: string;
        username?: string;
        avatar?: string;
    };
    /** Function to handle click events on input and button */
    handleClick: () => void;
    /** Placeholder text for the input field */
    placeholder?: string;
    /** Button text or label */
    buttonText?: string;
    /** Whether the section is disabled */
    disabled?: boolean;
    /** Layout configuration */
    layout?: 'horizontal' | 'vertical' | 'stacked';
    /** CSS class name */
    className?: string;
}

/**
 * Interface for truncated content component
 * Decouples content truncation functionality from specific implementation
 */
export interface ITruncatedContent {
    /** Content to display (can be truncated) */
    content: string;
    /** Maximum length before truncation */
    maxLength?: number;
    /** Whether to show full content */
    showFull?: boolean;
    /** Function to toggle content expansion */
    onToggle?: () => void;
    /** Truncation suffix */
    truncationSuffix?: string;
    /** Whether to show expand/collapse button */
    showToggleButton?: boolean;
    /** Text for expand button */
    expandText?: string;
    /** Text for collapse button */
    collapseText?: string;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for create repost form component
 * Decouples repost form functionality from specific implementation
 */
export interface ICreateRepostForm {
    /** Original post being reposted */
    originalPost: {
        id: string | number;
        title?: string;
        content: string;
        author: {
            id: string | number;
            name: string;
            avatar?: string;
        };
        createdAt: Date;
    };
    /** Current user data */
    user: {
        id: string | number;
        name?: string;
        avatar?: string;
    };
    /** Current repost text content */
    repostText: string;
    /** Function to handle text changes */
    onTextChange: (text: string) => void;
    /** Function to handle form submission */
    onSubmit: (e: React.FormEvent) => void;
    /** Function to toggle form visibility */
    onToggleForm: () => void;
    /** Whether form is currently submitting */
    isSubmitting?: boolean;
    /** Whether form is disabled */
    isDisabled?: boolean;
    /** Minimum height for text input */
    minHeight?: string;
    /** Placeholder text for repost input */
    placeholder?: string;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for edit post form component
 * Decouples edit post form functionality from specific implementation
 */
export interface IEditPostForm {
    /** Post data being edited */
    post: {
        id: string | number;
        title?: string;
        content: string;
        author: {
            id: string | number;
            name: string;
            avatar?: string;
        };
        createdAt: Date;
    };
    /** Current user data */
    user: {
        id: string | number;
        name?: string;
        avatar?: string;
    };
    /** Current form data */
    formData: {
        title?: string;
        content: string;
    };
    /** Function to handle form field changes */
    onFieldChange: (field: string, value: string) => void;
    /** Function to handle form submission */
    onSubmit: (e: React.FormEvent) => void;
    /** Function to cancel editing */
    onCancel: () => void;
    /** Whether form is currently submitting */
    isSubmitting?: boolean;
    /** Whether form is disabled */
    isDisabled?: boolean;
    /** Minimum height for text input */
    minHeight?: string;
    /** Placeholder text for content input */
    placeholder?: string;
    /** Whether to show title field */
    showTitle?: boolean;
    /** CSS class name */
    className?: string;
}

/**
 * Interface for mobile feed list component
 * Decouples mobile feed list functionality from specific implementation
 */
export interface IMobileFeedList {
    /** Array of posts to display */
    posts?: Array<{
        id: string;
        title: string;
        content: string;
        author: {
            name: string;
        };
        likes: number;
        comments: number;
        createdAt: Date;
    }>;
    /** Whether feed is currently loading */
    isLoading?: boolean;
    /** Function to handle refresh */
    onRefresh?: () => void;
    /** Function to handle load more */
    onLoadMore?: () => void;
    /** Whether to show empty state */
    showEmpty?: boolean;
    /** Layout configuration */
    layout?: 'default' | 'grid' | 'masonry';
    /** CSS class name */
    className?: string;
}
