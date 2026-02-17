import { IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";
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
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            post,
            repostedBy = 'Anonymous',
            repostedAt,
            children
        } = this.props;

        const repostTimestamp = this.repostCardService.formatRepostTimestamp(repostedAt);

        return (
            <div className="repost-card">
                {this.renderError()}

                <div className="repost-header">
                    <div className="repost-info">
                        <span className="repost-icon">🔄</span>
                        <span className="repost-text">{repostedBy} reposted</span>
                        <span className="repost-timestamp">{repostTimestamp}</span>
                    </div>
                </div>
                <div className="original-post">
                    <div className="post-header">
                        <h4>{this.repostCardService.getPostContent(post)}</h4>
                        <p className="post-author">Original by: {this.repostCardService.getAuthorName(post)}</p>
                    </div>
                    <div className="post-content">
                        <p>{this.repostCardService.getPostContent(post)}</p>
                    </div>
                    <div className="post-meta">
                        <span className="post-timestamp">
                            Original: {this.repostCardService.getPostDate(post)}
                        </span>
                    </div>
                </div>
                {children && (
                    <div className="repost-children">
                        {children}
                    </div>
                )}
            </div>
        );
    }
}

export default RepostCard;
