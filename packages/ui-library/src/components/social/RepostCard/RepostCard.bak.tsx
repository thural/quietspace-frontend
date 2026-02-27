import { BaseClassComponent } from "../../base/BaseClassComponent";
import { IRepostCardProps, IRepostCardState } from './interfaces/RepostCard';

/**
 * RepostCard Service - Handles repost card data management and operations
 */
class RepostCardService {
    /**
     * Format repost timestamp
     */
    formatRepostTimestamp(repostedAt?: string): string {
        return repostedAt || new Date().toLocaleString();
    }

    /**
     * Get author name from post
     */
    getAuthorName(post: any): string {
        return post.authorName || 'Unknown';
    }

    /**
     * Get post content
     */
    getPostContent(post: any): string {
        return post.content || 'Untitled Post';
    }

    /**
     * Get post date
     */
    getPostDate(post: any): string {
        return post.createdAt ? new Date(post.createdAt).toLocaleString() : 'No date';
    }

    /**
     * Validate post data
     */
    validatePost(post: any): boolean {
        return post && post.content;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('RepostCard error:', error);
    }
}

/**
 * RepostCard Component - Class-based implementation
 * 
 * This component renders a repost card that displays the original post content
 * along with repost-specific information like who reposted and when.
 * It follows enterprise patterns with theme integration and responsive design.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IRepostCardProps} props - The component props.
 * @returns {JSX.Element} - The rendered RepostCard component.
 */
class RepostCard extends BaseClassComponent<IRepostCardProps, IRepostCardState> {
    private repostCardService: RepostCardService;

    constructor(props: IRepostCardProps) {
        super(props);

        this.repostCardService = new RepostCardService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="repost-card-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    }

    /**
     * Render loading state
     */
    protected override renderLoading = (): React.ReactNode => {
        if (!this.props.isLoading) return null;

        return (
            <div className="repost-card-loading">
                <div className="loading-spinner"></div>
                <p>Loading repost...</p>
            </div>
        );
    }

    /**
     * Render empty state
     */
    protected override renderEmpty = (): React.ReactNode => {
        if (!this.props.isEmpty) return null;

        return (
            <div className="repost-card-empty">
                <p>No reposts available</p>
            </div>
        );
    }

    /**
     * Render repost content
     */
    private renderRepostContent = (): React.ReactNode => {
        const { post } = this.props;

        if (!post) return null;

        const authorName = this.repostCardService.getAuthorName(post);
        const postContent = this.repostCardService.getPostContent(post);
        const postDate = this.repostCardService.getPostDate(post);

        return (
            <div className="repost-content">
                <div className="repost-header">
                    <span className="repost-author">{authorName}</span>
                    <span className="repost-date">{postDate}</span>
                </div>
                <div className="repost-body">
                    <p>{postContent}</p>
                </div>
            </div>
        );
    }

    /**
     * Render repost metadata
     */
    private renderRepostMetadata = (): React.ReactNode => {
        const { post, repostedBy, repostedAt } = this.props;

        if (!repostedBy || !repostedAt) return null;

        const formattedRepostTime = this.repostCardService.formatRepostTimestamp(repostedAt);

        return (
            <div className="repost-metadata">
                <div className="repost-info">
                    <span className="repost-by">Reposted by {repostedBy}</span>
                    <span className="repost-time">{formattedRepostTime}</span>
                </div>
            </div>
        );
    }

    /**
     * Handle repost click
     */
    private handleRepostClick = (): void => {
        const { post, onRepostClick } = this.props;

        if (!onRepostClick || !post) return;

        try {
            onRepostClick(post);
        } catch (error) {
            this.repostCardService.handleError(error as Error);
            this.setState({ hasError: true, error: error as Error });
        }
    };

    /**
     * Handle share click
     */
    private handleShareClick = (): void => {
        const { post, onShareClick } = this.props;

        if (!onShareClick || !post) return;

        try {
            onShareClick(post);
        } catch (error) {
            this.repostCardService.handleError(error as Error);
            this.setState({ hasError: true, error: error as Error });
        }
    };

    /**
     * Main render method
     */
    protected override renderContent = (): React.ReactNode => {
        const { post, className, theme } = this.props;

        if (!this.state.isMounted) return null;

        // Validate post data
        if (!this.repostCardService.validatePost(post)) {
            return (
                <div className="repost-card-invalid">
                    <p>Invalid post data</p>
                </div>
            );
        }

        return (
            <div 
                className={`repost-card ${className || ''}`}
                style={{
                    backgroundColor: theme?.colors?.background?.primary || '#ffffff',
                    border: `1px solid ${theme?.colors?.border?.light || '#e0e0e0'}`,
                    borderRadius: theme?.radius?.md || '8px',
                    padding: theme?.spacing?.md || '16px'
                }}
            >
                {this.renderRepostContent()}
                {this.renderRepostMetadata()}
                
                <div className="repost-actions">
                    <button 
                        className="repost-button"
                        onClick={this.handleRepostClick}
                        disabled={!post}
                    >
                        Repost
                    </button>
                    <button 
                        className="share-button"
                        onClick={this.handleShareClick}
                        disabled={!post}
                    >
                        Share
                    </button>
                </div>
            </div>
        );
    }
}

export default RepostCard;
