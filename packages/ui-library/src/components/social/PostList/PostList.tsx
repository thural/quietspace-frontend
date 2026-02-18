import { PostResponse } from "@/features/post/data/models/post";
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for the PostList component.
 * 
 * @interface IPostListProps
 * @property {Array<PostResponse>} posts - An array of post data objects to display.
 * @property {boolean} isLoading - Flag indicating if posts are currently being loaded.
 */
export interface IPostListProps extends IBaseComponentProps {
    posts: Array<PostResponse>;
    isLoading: boolean;
}

/**
 * State for the PostList component.
 */
interface IPostListState extends IBaseComponentState {
    isFetchingPosts: number;
    placeholders: number;
    postSkeletons: ReactNode[];
}

/**
 * PostList component.
 * 
 * This component renders a list of posts with loading states and skeleton placeholders.
 * It handles the display of posts and provides visual feedback during loading states.
 * 
 * Converted to class-based component following enterprise patterns.
 */
class PostList extends BaseClassComponent<IPostListProps, IPostListState> {

    protected override getInitialState(): Partial<IPostListState> {
        return {
            isFetchingPosts: 0,
            placeholders: 0,
            postSkeletons: []
        };
    }

    protected override renderContent(): ReactNode {
        const { posts, isLoading } = this.props;

        if (isLoading) {
            return (
                <div className="post-list-loading">
                    {Array.from({ length: 3 }, (_, index) => (
                        <div key={index} className="post-skeleton">
                            <div className="skeleton-header"></div>
                            <div className="skeleton-content"></div>
                            <div className="skeleton-meta"></div>
                        </div>
                    ))}
                </div>
            );
        }

        if (!posts || posts.length === 0) {
            return (
                <div className="post-list-empty">
                    <p>No posts available</p>
                </div>
            );
        }

        return (
            <div className="post-list">
                {posts.map((post) => (
                    <div key={post.id} className="post-list-item">
                        <div className="post-card">
                            <div className="post-header">
                                <h3>{post.content || 'Untitled Post'}</h3>
                                <p className="post-author">Author: {post.authorName || 'Unknown'}</p>
                            </div>
                            <div className="post-content">
                                <p>{post.content || 'No content'}</p>
                            </div>
                            <div className="post-meta">
                                <span className="post-timestamp">
                                    {post.createdAt ? new Date(post.createdAt).toLocaleString() : 'No date'}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }
}

export default PostList;
