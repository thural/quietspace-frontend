import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IPostCardMobileProps, IPostCardMobileState } from './interfaces/PostCardMobile';

/**
 * PostCardMobile Service - Handles mobile post card data management and operations
 */
class PostCardMobileService {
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
     * Format timestamp for mobile display
     */
    formatTime(date: Date | string): string {
        const now = new Date();
        const postDate = new Date(date);
        const diff = now.getTime() - postDate.getTime();

        if (diff < 60000) return 'just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        return `${Math.floor(diff / 86400000)}d ago`;
    }

    /**
     * Truncate content for mobile display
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
    getAuthorInfo(post: any): { name: string; avatar?: string; username?: string } {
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
        return post && post.id;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('PostCardMobile error:', error);
    }
}

/**
 * PostCardMobile Component - Class-based implementation
 * 
 * This component provides a mobile-optimized post card with touch-friendly interactions
 * and responsive design. It implements IPostCardMobile interface for consistent
 * behavior across the application. The component handles mobile-specific interactions
 * and provides proper content truncation for mobile displays.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostCardMobileProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostCardMobile component.
 */
class PostCardMobile extends BaseClassComponent<IPostCardMobileProps, IPostCardMobileState> {
    private postCardMobileService: PostCardMobileService;

    constructor(props: IPostCardMobileProps) {
        super(props);

        this.postCardMobileService = new PostCardMobileService();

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
        this.postCardMobileService.handlePostClick(this.props.post, this.props.onClick);
    };

    /**
     * Handle like action
     */
    private handleLike = (e: React.MouseEvent): void => {
        this.postCardMobileService.handleLike(this.props.post, e, this.props.onLike);
    };

    /**
     * Handle comment action
     */
    private handleComment = (e: React.MouseEvent): void => {
        this.postCardMobileService.handleComment(this.props.post, e, this.props.onComment);
    };

    /**
     * Handle share action
     */
    private handleShare = (e: React.MouseEvent): void => {
        this.postCardMobileService.handleShare(this.props.post, e, this.props.onShare);
    };

    /**
     * Render author section
     */
    private renderAuthor = (): React.ReactNode => {
        const { showTimestamp = true } = this.props;
        const author = this.postCardMobileService.getAuthorInfo(this.props.post);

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
                    {showTimestamp && this.props.post.createdAt && (
                        <div className="post-timestamp">
                            {this.postCardMobileService.formatTime(this.props.post.createdAt)}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Render post content
     */
    protected override renderContent = (): React.ReactNode => {
        const { showFullContent = false, maxContentLength = 150 } = this.props;
        const content = this.props.post.content || this.props.post.text || '';
        const displayContent = this.postCardMobileService.truncateContent(content, maxContentLength, showFullContent);

        return (
            <div className="post-content">
                {this.props.post.title && (
                    <h3 className="post-title">{this.props.post.title}</h3>
                )}
                <p className="post-text">{displayContent}</p>
                {this.props.post.image && (
                    <div className="post-image">
                        <img src={this.props.post.image} alt="Post image" />
                    </div>
                )}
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
                    🔄
                </button>
            </div>
        );
    };

    /**
     * Get variant-specific classes
     */
    private getVariantClasses = (): string => {
        const { variant = 'compact' } = this.props;
        const baseClass = 'post-card-mobile';
        const variantClass = `variant-${variant}`;
        return `${baseClass} ${variantClass}`;
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-card-mobile-error">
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
                {this.renderContent()}
                {this.renderInteractions()}
            </div>
        );
    }
}

export { PostCardMobile };
