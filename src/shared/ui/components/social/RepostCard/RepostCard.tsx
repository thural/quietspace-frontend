import { PostResponse } from "@/features/post/data/models/post";
import { IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for the RepostCard component.
 * 
 * @interface IRepostCardProps
 * @property {PostResponse} post - The post data object containing details of the repost.
 * @property {string} [repostedBy] - Name of the user who reposted.
 * @property {string} [repostedAt] - Timestamp when the repost was made.
 * @property {ReactNode} [children] - Child components to render inside the card.
 */
export interface IRepostCardProps extends IBaseComponentProps {
    post: PostResponse;
    repostedBy?: string;
    repostedAt?: string;
    children?: ReactNode;
}

/**
 * RepostCard component.
 * 
 * This component renders a repost card that displays the original post content
 * along with repost-specific information like who reposted and when.
 * It follows enterprise patterns with theme integration and responsive design.
 */
const RepostCard: React.FC<IRepostCardProps> = ({ 
    post, 
    repostedBy = 'Anonymous', 
    repostedAt, 
    children 
}) => {
    const repostTimestamp = repostedAt || new Date().toLocaleString();

    return (
        <div className="repost-card">
            <div className="repost-header">
                <div className="repost-info">
                    <span className="repost-icon">🔄</span>
                    <span className="repost-text">{repostedBy} reposted</span>
                    <span className="repost-timestamp">{repostTimestamp}</span>
                </div>
            </div>
            <div className="original-post">
                <div className="post-header">
                    <h4>{post.content || 'Untitled Post'}</h4>
                    <p className="post-author">Original by: {post.authorName || 'Unknown'}</p>
                </div>
                <div className="post-content">
                    <p>{post.content || 'No content'}</p>
                </div>
                <div className="post-meta">
                    <span className="post-timestamp">
                        Original: {post.createdAt ? new Date(post.createdAt).toLocaleString() : 'No date'}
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
};

export default RepostCard;
