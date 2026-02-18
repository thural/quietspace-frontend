import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IPostHeaderProps, IPostHeaderState } from './interfaces/PostHeader';

/**
 * PostHeader Service - Handles post header data management and operations
 */
class PostHeaderService {
    /**
     * Extract author information from post data
     */
    extractAuthorInfo(post: any): IPostHeaderState['author'] {
        return {
            id: post.userId || post.authorId || '',
            name: post.author?.name || post.authorName || 'Unknown User',
            avatar: post.author?.avatar || post.authorAvatar,
            username: post.author?.username || post.authorUsername,
            isVerified: post.author?.isVerified || post.authorVerified || false
        };
    }

    /**
     * Format timestamp for display
     */
    formatTimestamp(timestamp: string | Date): string {
        const date = new Date(timestamp);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    }

    /**
     * Handle author click events
     */
    handleAuthorClick(author: IPostHeaderState['author'], onAuthorClick?: (authorId: string) => void): void {
        if (author.id) {
            if (onAuthorClick) {
                onAuthorClick(author.id);
            } else {
                console.log('Author clicked:', author.id);
            }
        }
    }

    /**
     * Handle post menu click events
     */
    handlePostMenu(postId: string, onMenuClick?: (postId: string) => void): void {
        if (postId) {
            if (onMenuClick) {
                onMenuClick(postId);
            } else {
                console.log('Post menu clicked:', postId);
            }
        }
    }

    /**
     * Validate post data
     */
    validatePost(post: any): boolean {
        return post && (post.userId || post.authorId);
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('PostHeader error:', error);
    }
}

/**
 * PostHeader Component - Class-based implementation
 * 
 * This component displays the header of a post, including the user's card and the post's title.
 * It also allows additional elements to be passed as children, which will be displayed alongside
 * the header content. The header click event is propagated to prevent any parent handlers from 
 * executing.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostHeaderProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostHeader component.
 */
class PostHeader extends BaseClassComponent<IPostHeaderProps, IPostHeaderState> {
    private postHeaderService: PostHeaderService;

    constructor(props: IPostHeaderProps) {
        super(props);

        this.postHeaderService = new PostHeaderService();

        const author = this.postHeaderService.extractAuthorInfo(props.post);
        const formattedTimestamp = props.post?.createdAt ? this.postHeaderService.formatTimestamp(props.post.createdAt) : '';

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            author,
            formattedTimestamp
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: IPostHeaderProps): void {
        if (prevProps.post !== this.props.post) {
            const author = this.postHeaderService.extractAuthorInfo(this.props.post);
            const formattedTimestamp = this.props.post?.createdAt ? this.postHeaderService.formatTimestamp(this.props.post.createdAt) : '';

            this.setState({
                author,
                formattedTimestamp
            });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle author click events
     */
    private handleAuthorClick = (): void => {
        this.postHeaderService.handleAuthorClick(this.state.author, this.props.onAuthorClick);
    };

    /**
     * Handle post menu click events
     */
    private handlePostMenu = (): void => {
        this.postHeaderService.handlePostMenu(this.props.post.id, this.props.onMenuClick);
    };

    /**
     * Handle header click to prevent propagation
     */
    private handleHeaderClick = (e: React.MouseEvent): void => {
        e.stopPropagation();
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-header-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            showTimestamp = true,
            showMenu = true,
            children,
            className,
            testId
        } = this.props;
        const { author, formattedTimestamp } = this.state;

        return (
            <div
                className={`post-header ${className || ''}`}
                data-testid={testId}
                onClick={this.handleHeaderClick}
            >
                {this.renderError()}

                <div className="author-info" onClick={this.handleAuthorClick}>
                    {author.avatar && (
                        <img
                            src={author.avatar}
                            alt={author.name}
                            className="author-avatar"
                        />
                    )}
                    <div className="author-details">
                        <div className="author-name">
                            {author.name}
                            {author.isVerified && (
                                <span className="verified-badge" title="Verified">✓</span>
                            )}
                        </div>
                        {showTimestamp && this.props.post?.createdAt && (
                            <div className="post-timestamp">
                                {formattedTimestamp}
                            </div>
                        )}
                    </div>
                </div>
                {showMenu && (
                    <button
                        className="post-menu-button"
                        onClick={this.handlePostMenu}
                        aria-label="Post menu"
                    >
                        ⋮
                    </button>
                )}
                {children}
            </div>
        );
    }
}

export default PostHeader;
