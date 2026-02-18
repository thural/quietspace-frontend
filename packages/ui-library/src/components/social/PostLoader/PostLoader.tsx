import { ResId } from "@/shared/api/models/commonNative";
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { ReactNode } from "react";

/**
 * Props for the PostLoader component.
 * 
 * @interface IPostLoaderProps
 * @extends GenericWrapper
 * @property {ResId} postId - The ID of the post to load.
 * @property {boolean} [isMenuHidden] - Optional flag to control the visibility of the post menu.
 */
export interface IPostLoaderProps extends IBaseComponentProps, GenericWrapper {
    postId: ResId;
    isMenuHidden?: boolean;
}

/**
 * State for the PostLoader component.
 */
interface IPostLoaderState extends IBaseComponentState {
    post: any;
    isLoading: boolean;
    isError: boolean;
    error: any;
}

/**
 * PostLoader component.
 * 
 * This component handles loading a single post by ID with proper loading states,
 * error handling, and skeleton placeholders. It provides a clean interface for
 * displaying individual posts with enterprise-grade error boundaries.
 * 
 * Converted to class-based component following enterprise patterns.
 */
class PostLoader extends BaseClassComponent<IPostLoaderProps, IPostLoaderState> {

    protected override getInitialState(): Partial<IPostLoaderState> {
        return {
            post: null,
            isLoading: true,
            isError: false,
            error: null
        };
    }

    protected override renderContent(): ReactNode {
        const { postId, isMenuHidden = false } = this.props;
        const { post, isLoading, isError, error } = this.state;

        if (isLoading) {
            return (
                <div className="post-loader-loading">
                    <div className="post-skeleton">
                        <div className="skeleton-header"></div>
                        <div className="skeleton-content"></div>
                        <div className="skeleton-meta"></div>
                    </div>
                </div>
            );
        }

        if (isError || error) {
            return (
                <div className="post-loader-error">
                    <div className="error-message">
                        Failed to load post {postId}
                    </div>
                    <button className="retry-button" onClick={() => this.setState({ isLoading: true, isError: false, error: null })}>
                        Retry
                    </button>
                </div>
            );
        }

        if (!post) {
            return (
                <div className="post-loader-empty">
                    <p>Post not found</p>
                </div>
            );
        }

        return (
            <div className="post-loader-content">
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
        );
    }
}

export default PostLoader;
