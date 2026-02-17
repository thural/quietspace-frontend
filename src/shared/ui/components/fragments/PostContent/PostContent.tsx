import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { FlexStyled } from "@shared/ui/components/layout/FlexStyled/FlexStyled";
import Conditional from "@shared/ui/components/utility/Conditional/Conditional";
import Typography from "@shared/ui/components/utility/Typography/Typography";
import { IPostContentProps, IPostContentState } from './interfaces/PostContent';

/**
 * PostContent Service - Handles post content display and operations
 */
class PostContentService {
    /**
     * Get truncated content text
     */
    getDisplayText(post: any, showFullContent: boolean, maxLength: number): string {
        const text = post?.text || post?.content || '';

        if (showFullContent || text.length <= maxLength) {
            return text;
        }

        return text.substring(0, maxLength) + '...';
    }

    /**
     * Handle content click events
     */
    handleContentClick(handleContentClick?: () => void): void {
        if (handleContentClick) {
            handleContentClick();
        }
    }

    /**
     * Validate post data
     */
    validatePost(post: any): boolean {
        return post && (post.text || post.content || post.photo || post.image || post.poll);
    }

    /**
     * Format photo data
     */
    formatPhotoData(post: any): any {
        return post.photo || post.image;
    }

    /**
     * Format poll data
     */
    formatPollData(post: any): any {
        return post.poll;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('PostContent error:', error);
    }
}

/**
 * PostContent Component - Class-based implementation
 * 
 * This component displays the content of a post, including the text, any associated photos,
 * and polls. It triggers a specified function when content is clicked. Conditional rendering
 * is used to display photo and poll only if they exist in the post data.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostContentProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostContent component.
 */
class PostContent extends BaseClassComponent<IPostContentProps, IPostContentState> {
    private postContentService: PostContentService;

    constructor(props: IPostContentProps) {
        super(props);

        this.postContentService = new PostContentService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            displayText: this.postContentService.getDisplayText(props.post, props.showFullContent || false, props.maxLength || 300)
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: IPostContentProps): void {
        if (prevProps.post !== this.props.post ||
            prevProps.showFullContent !== this.props.showFullContent ||
            prevProps.maxLength !== this.props.maxLength) {
            this.setState({
                displayText: this.postContentService.getDisplayText(this.props.post, this.props.showFullContent || false, this.props.maxLength || 300)
            });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle content click events
     */
    private handleContentClickInternal = (): void => {
        this.postContentService.handleContentClick(this.props.handleContentClick);
    };

    /**
     * Render photo display
     */
    private renderPhoto = (): React.ReactNode => {
        const { post } = this.props;

        if (!post?.photo && !post?.image) {
            return null;
        }

        const photoData = this.postContentService.formatPhotoData(post);

        return (
            <div className="post-photo">
                <img
                    src={photoData.url || photoData}
                    alt="Post image"
                    onClick={this.handleContentClickInternal}
                    style={{ maxWidth: '100%', cursor: 'pointer' }}
                />
            </div>
        );
    };

    /**
     * Render poll display
     */
    private renderPoll = (): React.ReactNode => {
        const { post } = this.props;

        if (!post?.poll) {
            return null;
        }

        const pollData = this.postContentService.formatPollData(post);

        return (
            <div className="post-poll">
                <div className="poll-question">
                    {pollData.question || 'Poll'}
                </div>
                <div className="poll-options">
                    {pollData.options?.map((option: any, index: number) => (
                        <div key={index} className="poll-option">
                            <span>{option.text || option}</span>
                            {option.votes !== undefined && (
                                <span className="vote-count">({option.votes} votes)</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-content-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { className, testId } = this.props;
        const { displayText } = this.state;

        return (
            <div
                className={`post-content ${className || ''}`}
                data-testid={testId}
                onClick={this.handleContentClickInternal}
            >
                {this.renderError()}

                <FlexStyled className={className || ''}>
                    <Typography style={{ margin: "1rem 0" }}>
                        {displayText}
                    </Typography>
                    <Conditional isEnabled={!!this.props.post?.photo || !!this.props.post?.image}>
                        {this.renderPhoto()}
                    </Conditional>
                    <Conditional isEnabled={!!this.props.post?.poll}>
                        {this.renderPoll()}
                    </Conditional>
                </FlexStyled>
            </div>
        );
    }
}

export default PostContent;
