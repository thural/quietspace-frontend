import React from 'react';
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for PostCardWide component.
 * 
 * @interface IPostCardWideProps
 * @property {any} post - The post data object containing post information.
 * @property {'full' | 'magazine' | 'featured'} [variant] - Wide layout variant.
 * @property {(postId: string) => void} [onClick] - Function to handle post click.
 * @property {(postId: string) => void} [onLike] - Function to handle like action.
 * @property {(postId: string) => void} [onComment] - Function to handle comment action.
 * @property {(postId: string) => void} [onShare] - Function to handle share action.
 * @property {boolean} [showAuthor] - Whether to show author information.
 * @property {boolean} [showMedia] - Whether to show media preview.
 * @property {boolean} [showFullContent] - Whether to show full content without truncation.
 * @property {number} [maxContentLength] - Maximum length for content truncation.
 * @property {boolean} [showInteractions] - Whether to show interaction buttons.
 * @property {boolean} [showTimestamp] - Whether to show post timestamp.
 */
export interface IPostCardWideProps extends ISharedComponentProps {
    post: any;
    variant?: 'full' | 'magazine' | 'featured';
    onClick?: (postId: string) => void;
    onLike?: (postId: string) => void;
    onComment?: (postId: string) => void;
    onShare?: (postId: string) => void;
    showAuthor?: boolean;
    showMedia?: boolean;
    showFullContent?: boolean;
    maxContentLength?: number;
    showInteractions?: boolean;
    showTimestamp?: boolean;
}

/**
 * PostCardWide component.
 * 
 * This component provides a wide-optimized post card with enhanced layout for larger screens
 * and desktop displays. It implements the IPostCardWide interface for consistent
 * behavior across the application. The component handles wide-specific interactions
 * and provides proper media preview and author information display.
 * 
 * Converted to shared UI component following enterprise patterns.
 * 
 * @param {IPostCardWideProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostCardWide component.
 */
const PostCardWide: React.FC<IPostCardWideProps> = ({
    post,
    variant = 'full',
    onClick,
    onLike,
    onComment,
    onShare,
    showAuthor = true,
    showMedia = true,
    showFullContent = false,
    maxContentLength = 300,
    showInteractions = true,
    showTimestamp = true,
    className,
    testId
}) => {
    /**
     * Handles post click events
     */
    const handlePostClick = () => {
        if (onClick) {
            onClick(post.id);
        } else {
            console.log(`Post clicked: ${post.id}`);
        }
    };

    /**
     * Handles like action
     */
    const handleLike = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onLike) {
            onLike(post.id);
        } else {
            console.log(`Liked post: ${post.id}`);
        }
    };

    /**
     * Handles comment action
     */
    const handleComment = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onComment) {
            onComment(post.id);
        } else {
            console.log(`Commented on post: ${post.id}`);
        }
    };

    /**
     * Handles share action
     */
    const handleShare = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onShare) {
            onShare(post.id);
        } else {
            console.log(`Shared post: ${post.id}`);
        }
    };

    /**
     * Formats timestamp for display
     */
    const formatTime = (date: Date | string): string => {
        const now = new Date();
        const postDate = new Date(date);
        const diff = now.getTime() - postDate.getTime();
        
        if (diff < 60000) return 'just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return `${Math.floor(diff / 86400000)}d ago`;
    };

    /**
     * Truncates content for display
     */
    const truncateContent = (content: string, maxLength: number): string => {
        if (showFullContent || content.length <= maxLength) {
            return content;
        }
        return content.substring(0, maxLength).trim() + '...';
    };

    /**
     * Gets author information
     */
    const getAuthorInfo = () => {
        if (!showAuthor) {
            return { name: 'Anonymous', avatar: null };
        }
        
        return {
            name: post.author?.name || post.authorName || 'Unknown User',
            avatar: post.author?.avatar || post.authorAvatar,
            username: post.author?.username || post.authorUsername
        };
    };

    /**
     * Renders author section
     */
    const renderAuthor = () => {
        const author = getAuthorInfo();
        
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
                    {showTimestamp && post.createdAt && (
                        <div className="post-timestamp">
                            {formatTime(post.createdAt)}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Renders post content
     */
    const renderContent = () => {
        const content = post.content || post.text || '';
        const displayContent = truncateContent(content, maxContentLength);
        
        return (
            <div className="post-content">
                {post.title && (
                    <h2 className="post-title">{post.title}</h2>
                )}
                <div className="post-text">{displayContent}</div>
            </div>
        );
    };

    /**
     * Renders media preview
     */
    const renderMedia = () => {
        if (!showMedia || !post.media || post.media.length === 0) {
            return null;
        }

        return (
            <div className="media-preview">
                {post.media.slice(0, 3).map((media: any, index: number) => (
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
     * Renders interaction buttons
     */
    const renderInteractions = () => {
        if (!showInteractions) return null;

        return (
            <div className="post-interactions">
                <button 
                    className="interaction-btn like-btn"
                    onClick={handleLike}
                >
                    ❤️ {post.likes || 0}
                </button>
                <button 
                    className="interaction-btn comment-btn"
                    onClick={handleComment}
                >
                    💬 {post.comments || 0}
                </button>
                <button 
                    className="interaction-btn share-btn"
                    onClick={handleShare}
                >
                    🔄 Share
                </button>
            </div>
        );
    };

    /**
     * Gets variant-specific classes
     */
    const getVariantClasses = () => {
        const baseClass = 'post-card-wide';
        const variantClass = `variant-${variant}`;
        return `${baseClass} ${variantClass}`;
    };

    return (
        <div 
            className={`${getVariantClasses()} ${className || ''}`}
            data-testid={testId}
            onClick={handlePostClick}
        >
            {renderAuthor()}
            {renderContent()}
            {renderMedia()}
            {renderInteractions()}
        </div>
    );
};

export { PostCardWide };
