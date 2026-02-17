import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IPostInteractionsProps, IPostInteractionsState } from './interfaces/PostInteractions';

/**
 * PostInteractions Service - Handles post interactions data management and operations
 */
class PostInteractionsService {
    /**
     * Get user reaction state
     */
    getUserReaction(post: any): string {
        return post?.userReaction || 'none';
    }

    /**
     * Get post statistics
     */
    getPostStats(post: any, commentCount: number): IPostInteractionsState['postStats'] {
        return {
            likes: post?.likes || 0,
            dislikes: post?.dislikes || 0,
            shares: post?.shares || 0,
            comments: commentCount
        };
    }

    /**
     * Handle like action
     */
    handleLikeAction(postId: string, handleLike?: () => void): void {
        if (handleLike) {
            handleLike();
        } else {
            console.log('Like action for post:', postId);
        }
    }

    /**
     * Handle dislike action
     */
    handleDislikeAction(postId: string, handleDislike?: () => void): void {
        if (handleDislike) {
            handleDislike();
        } else {
            console.log('Dislike action for post:', postId);
        }
    }

    /**
     * Handle comment toggle
     */
    handleCommentToggle(postId: string, toggleCommentForm?: () => void): void {
        if (toggleCommentForm) {
            toggleCommentForm();
        } else {
            console.log('Comment toggle for post:', postId);
        }
    }

    /**
     * Handle share toggle
     */
    handleShareToggle(postId: string, toggleShareForm?: () => void): void {
        if (toggleShareForm) {
            toggleShareForm();
        } else {
            console.log('Share toggle for post:', postId);
        }
    }

    /**
     * Handle repost toggle
     */
    handleRepostToggle(postId: string, toggleRepostForm?: () => void): void {
        if (toggleRepostForm) {
            toggleRepostForm();
        } else {
            console.log('Repost toggle for post:', postId);
        }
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
        console.error('PostInteractions error:', error);
    }
}

/**
 * PostInteractions Component - Class-based implementation
 * 
 * This component displays interactive elements related to a post, including like, dislike,
 * comment toggles, share menu, and post statistics. It provides functionality for users to
 * interact with the post and view related data.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostInteractionsProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostInteractions component.
 */
class PostInteractions extends BaseClassComponent<IPostInteractionsProps, IPostInteractionsState> {
    private postInteractionsService: PostInteractionsService;

    constructor(props: IPostInteractionsProps) {
        super(props);

        this.postInteractionsService = new PostInteractionsService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            userReaction: this.postInteractionsService.getUserReaction(props.post),
            postStats: this.postInteractionsService.getPostStats(props.post, props.commentCount || 0)
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: IPostInteractionsProps): void {
        if (prevProps.post !== this.props.post ||
            prevProps.commentCount !== this.props.commentCount) {
            this.setState({
                userReaction: this.postInteractionsService.getUserReaction(this.props.post),
                postStats: this.postInteractionsService.getPostStats(this.props.post, this.props.commentCount || 0)
            });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle like action
     */
    private handleLikeAction = (): void => {
        this.postInteractionsService.handleLikeAction(this.props.post.id, this.props.handleLike);
    };

    /**
     * Handle dislike action
     */
    private handleDislikeAction = (): void => {
        this.postInteractionsService.handleDislikeAction(this.props.post.id, this.props.handleDislike);
    };

    /**
     * Handle comment toggle
     */
    private handleCommentToggle = (): void => {
        this.postInteractionsService.handleCommentToggle(this.props.post.id, this.props.toggleCommentForm);
    };

    /**
     * Handle share toggle
     */
    private handleShareToggle = (): void => {
        this.postInteractionsService.handleShareToggle(this.props.post.id, this.props.toggleShareForm);
    };

    /**
     * Handle repost toggle
     */
    private handleRepostToggle = (): void => {
        this.postInteractionsService.handleRepostToggle(this.props.post.id, this.props.toggleRepostForm);
    };

    /**
   * Render error state
   */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-interactions-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            hasCommented = false,
            layout = 'horizontal',
            className,
            testId
        } = this.props;
        const { userReaction, postStats } = this.state;

        return (
            <div
                className={`post-interactions ${layout} ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                {/* Reaction Group */}
                <div className="reaction-group">
                    <button
                        className={`reaction-button like ${userReaction === 'like' ? 'active' : ''}`}
                        onClick={this.handleLikeAction}
                        aria-label="Like post"
                    >
                        👍 {postStats.likes}
                    </button>
                    <button
                        className={`reaction-button dislike ${userReaction === 'dislike' ? 'active' : ''}`}
                        onClick={this.handleDislikeAction}
                        aria-label="Dislike post"
                    >
                        👎 {postStats.dislikes}
                    </button>
                </div>

                {/* Interaction Actions */}
                <div className="interaction-actions">
                    <button
                        className={`action-button comment ${hasCommented ? 'active' : ''}`}
                        onClick={this.handleCommentToggle}
                        aria-label="Comment on post"
                    >
                        💬 {postStats.comments}
                    </button>
                    <button
                        className="action-button share"
                        onClick={this.handleShareToggle}
                        aria-label="Share post"
                    >
                        🔗 {postStats.shares}
                    </button>
                    <button
                        className="action-button repost"
                        onClick={this.handleRepostToggle}
                        aria-label="Repost post"
                    >
                        🔄
                    </button>
                </div>
            </div>
        );
    }
}

export default PostInteractions;
