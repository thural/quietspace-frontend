import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IPostCardWideProps, IPostCardWideState } from './interfaces/PostCardWide';

/**
 * PostCardWide Service - Handles wide post card data management and operations
 */
class PostCardWideService {
    /**
     * Handle post click events
     */
    handlePostClick(post: any, onClick?: (postId: string) => void): void {
        if (onClick) {
            onClick(post.id);
        } else {
            console.log(`Post clicked: ${post.id}`);
        }
    }

    /**
     * Handle like action
     */
    handleLike(post: any, e: React.MouseEvent, onLike?: (postId: string) => void): void {
        e.stopPropagation();
        if (onLike) {
            onLike(post.id);
        } else {
            console.log(`Liked post: ${post.id}`);
        }
    }

    /**
     * Handle comment action
     */
    handleComment(post: any, e: React.MouseEvent, onComment?: (postId: string) => void): void {
        e.stopPropagation();
        if (onComment) {
            onComment(post.id);
        } else {
            console.log(`Commented on post: ${post.id}`);
        }
    }

    /**
     * Handle share action
     */
    handleShare(post: any, e: React.MouseEvent, onShare?: (postId: string) => void): void {
        e.stopPropagation();
        if (onShare) {
            onShare(post.id);
        } else {
            console.log(`Shared post: ${post.id}`);
        }
    }

    /**
     * Format timestamp for display
     */
    formatTime(date: Date | string): string {
        const now = new Date();
        const postDate = new Date(date);
        const diff = now.getTime() - postDate.getTime();

        if (diff < 60000) return 'just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return `${Math.floor(diff / 86400000)}d ago`;
    }

    /**
     * Truncate content for display
     */
    truncateContent(content: string, maxLength: number, showFullContent?: boolean): string {
        if (showFullContent || content.length <= maxLength) {
            return content;
        }
        return content.substring(0, maxLength).trim() + '...';
    }

    /**
     * Get author information
     */
    getAuthorInfo(post: any, showAuthor?: boolean): { name: string; avatar?: string; username?: string } {
        if (!showAuthor) {
            return { name: 'Anonymous' };
        }

        return {
            name: post.author?.name || post.authorName || 'Unknown User',
            avatar: post.author?.avatar || post.authorAvatar,
            username: post.author?.username || post.authorUsername
        };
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
        console.error('PostCardWide error:', error);
    }
}

/**
 * PostCardWide Component - Class-based implementation
 * 
 * This component provides a wide-optimized post card with enhanced layout for larger screens
 * and desktop displays. It implements the IPostCardWide interface for consistent
 * behavior across the application. The component handles wide-specific interactions
 * and provides proper media preview and author information display.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostCardWideProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostCardWide component.
 */
class PostCardWide extends BaseClassComponent<IPostCardWideProps, IPostCardWideState> {
    private postCardWideService: PostCardWideService;

    constructor(props: IPostCardWideProps) {
        super(props);

        this.postCardWideService = new PostCardWideService();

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
     * Handle post click events
     */
    private handlePostClick = (): void => {
        this.postCardWideService.handlePostClick(this.props.post, this.props.onClick);
    };

    /**
     * Handle like action
     */
    private handleLike = (e: React.MouseEvent): void => {
        this.postCardWideService.handleLike(this.props.post, e, this.props.onLike);
    };

    /**
     * Handle comment action
     */
    private handleComment = (e: React.MouseEvent): void => {
        this.postCardWideService.handleComment(this.props.post, e, this.props.onComment);
    };

    /**
     * Handle share action
     */
    private handleShare = (e: React.MouseEvent): void => {
        this.postCardWideService.handleShare(this.props.post, e, this.props.onShare);
    };

    /**
     * Render author section
     */
    private renderAuthor = (): React.ReactNode => {
        const { showAuthor = true } = this.props;
        const author = this.postCardWideService.getAuthorInfo(this.props.post, showAuthor);

        return (
            <div className="author-section">
                {author.avatar && (
                    <img
                        src={author.avatar}
                        alt={author.name}
                        className="author-avatar"
                    />
                )}
                <div className="author-details">
                    <div className="author-name">{author.name}</div>
                    {showAuthor && this.props.post.createdAt && (
                        <div className="post-timestamp">
                            {this.postCardWideService.formatTime(this.props.post.createdAt)}
                        </div>
                    )}
                </div>
            </div>
        );
    };


    /**
     * Render post content
     */
    private renderPostContent = (): React.ReactNode => {
        const { showFullContent = false, maxContentLength = 300 } = this.props;
        const content = this.props.post.content || this.props.post.text || '';
        const displayContent = this.postCardWideService.truncateContent(content, maxContentLength, showFullContent);

        return (
            <div className="post-content">
                {this.props.post.title && (
                    <h2 className="post-title">{this.props.post.title}</h2>
                )}
                <div className="post-text">{displayContent}</div>
            </div>
        );
    };

    /**
     * Render media preview
     */
    private renderMedia = (): React.ReactNode => {
        const { showMedia = true } = this.props;

        if (!showMedia || !this.props.post.media || this.props.post.media.length === 0) {
            return null;
        }

        return (
            <div className="media-preview">
                {this.props.post.media.slice(0, 3).map((media: any, index: number) => (
                    <div key={index} className="media-item">
                        {media.type === 'image' && (
                            <img
                                src={media.url}
                                alt={media.alt || 'Post image'}
                                className="media-image"
                            />
                        )}
                        {media.type === 'video' && (
                            <video
                                src={media.url}
                                className="media-video"
                                controls
                            />
                        )}
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Render interaction buttons
     */
    private renderInteractions = (): React.ReactNode => {
        const { showInteractions = true } = this.props;

        if (!showInteractions) return null;

        return (
            <div className="post-interactions">
                <button
                    className="interaction-btn like-btn"
                    onClick={this.handleLike}
                >
                    ❤️ {this.props.post.likes || 0}
                </button>
                <button
                    className="interaction-btn comment-btn"
                    onClick={this.handleComment}
                >
                    💬 {this.props.post.comments || 0}
                </button>
                <button
                    className="interaction-btn share-btn"
                    onClick={this.handleShare}
                >
                    🔄 Share
                </button>
            </div>
        );
    };

    /**
     * Get variant-specific classes
     */
    private getVariantClasses = (): string => {
        const { variant = 'full' } = this.props;
        const baseClass = 'post-card-wide';
        const variantClass = `variant-${variant}`;
        return `${baseClass} ${variantClass}`;
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-card-wide-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { className, testId } = this.props;

        return (
            <div
                className={`${this.getVariantClasses()} ${className || ''}`}
                data-testid={testId}
                onClick={this.handlePostClick}
            >
                {this.renderError()}

                {this.renderAuthor()}
                {this.renderPostContent()}
                {this.renderMedia()}
                {this.renderInteractions()}
            </div>
        );
    }
}

export { PostCardWide };
