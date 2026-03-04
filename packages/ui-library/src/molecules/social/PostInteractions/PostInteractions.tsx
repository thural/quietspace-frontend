import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Post data interface
 */
export interface IPostData {
    id: string;
    userReaction?: {
        id: string;
        type: 'like' | 'dislike';
        userId: string;
        createdAt: string;
    };
    likeCount?: number;
    dislikeCount?: number;
    commentCount?: number;
    shareCount?: number;
    createdAt: string;
}

/**
 * Props for PostInteractions component
 */
export interface IPostInteractionsProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Post data */
    post: IPostData;
    
    /** Comment count */
    commentCount?: number;
    
    /** Whether user has commented */
    hasCommented?: boolean;
    
    /** Like handler */
    handleLike?: () => void;
    
    /** Dislike handler */
    handleDislike?: () => void;
    
    /** Share form toggle handler */
    toggleShareForm?: () => void;
    
    /** Comment form toggle handler */
    toggleCommentForm?: () => void;
    
    /** Repost form toggle handler */
    toggleRepostForm?: () => void;
    
    /** Layout direction */
    layout?: 'horizontal' | 'vertical';
    
    /** Spacing between sections */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    
    /** Show reaction group */
    showReactions?: boolean;
    
    /** Show interaction actions */
    showActions?: boolean;
    
    /** Show post stats */
    showStats?: boolean;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom reaction group component */
    ReactionGroupComponent?: React.ComponentType<{
        userReaction?: IPostData['userReaction'];
        handleLike?: () => void;
        handleDislike?: () => void;
        layout?: 'horizontal' | 'vertical';
    }>;
    
    /** Custom interaction actions component */
    InteractionActionsComponent?: React.ComponentType<{
        hasCommented?: boolean;
        toggleCommentForm?: () => void;
        toggleShareForm?: () => void;
        toggleRepostForm?: () => void;
        layout?: 'horizontal' | 'vertical';
    }>;
    
    /** Custom post stats component */
    PostStatsComponent?: React.ComponentType<{
        post: IPostData;
        commentCount?: number;
    }>;
}

/**
 * State for PostInteractions component
 */
interface IPostInteractionsState {
    isHovered: boolean;
}

/**
 * Creates styles for PostInteractions component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPostInteractionsProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createPostInteractionsStyles = (theme: ThemeTokens, props: IPostInteractionsProps): { [key: string]: string } => {
    const { layout = 'horizontal', spacing = 'md' } = props;

    // Spacing mappings
    const spacingMap = {
        xs: theme.spacing.xs,
        sm: theme.spacing.sm,
        md: theme.spacing.md,
        lg: theme.spacing.lg,
        xl: theme.spacing.xl
    };

    return {
        container: css`
            display: flex;
            flex-direction: ${layout === 'vertical' ? 'column' : 'row'};
            gap: ${spacingMap[spacing]};
            align-items: ${layout === 'vertical' ? 'flex-start' : 'center'};
            font-family: ${theme.typography.fontFamily.sans[0]};
            padding: ${theme.spacing.md};
            background: ${theme.colors.background.primary};
            border-radius: ${theme.radius.md};
            border: 1px solid ${theme.colors.border.light};
        `,
        
        section: css`
            display: flex;
            align-items: center;
            gap: ${spacingMap[spacing]};
        `
    };
};

/**
 * PostInteractions Component - Enterprise Class-Based Implementation
 * 
 * PostInteractions component for comprehensive post interaction controls with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class PostInteractions extends PureComponent<IPostInteractionsProps, IPostInteractionsState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IPostInteractionsProps> = {
        layout: 'horizontal',
        spacing: 'md',
        showReactions: true,
        showActions: true,
        showStats: true,
        className: '',
        testId: 'post-interactions'
    };

    /**
     * Constructor with proper initialization
     * @param {IPostInteractionsProps} props - Component props
     */
    constructor(props: IPostInteractionsProps) {
        super(props);

        this.state = {
            isHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, post } = this.props;

        if (!theme) {
            throw new Error('PostInteractions: theme prop is required for enterprise consistency');
        }

        if (!post) {
            throw new Error('PostInteractions: post prop is required');
        }
    }

    /**
     * Handles mouse enter events
     */
    private handleMouseEnter = (): void => {
        this.setState({ isHovered: true });
    };

    /**
     * Handles mouse leave events
     */
    private handleMouseLeave = (): void => {
        this.setState({ isHovered: false });
    };

    /**
     * Renders reaction group section
     * @returns {ReactNode} Reaction group component
     */
    private renderReactionGroup = (): ReactNode => {
        const { 
            post, 
            handleLike, 
            handleDislike, 
            layout, 
            showReactions,
            ReactionGroupComponent 
        } = this.props;

        if (!showReactions) return null;

        if (ReactionGroupComponent) {
            return (
                <ReactionGroupComponent
                    userReaction={post.userReaction}
                    handleLike={handleLike}
                    handleDislike={handleDislike}
                    layout={layout}
                />
            );
        }

        // Fallback implementation
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: this.props.theme.spacing.sm
            }}>
                <button
                    onClick={handleLike}
                    disabled={!handleLike}
                    style={{
                        background: post.userReaction?.type === 'like' ? this.props.theme.colors.brand[500] : 'transparent',
                        color: post.userReaction?.type === 'like' ? this.props.theme.colors.text.inverse : this.props.theme.colors.text.secondary,
                        border: post.userReaction?.type === 'like' ? `1px solid ${this.props.theme.colors.brand[500]}` : `1px solid ${this.props.theme.colors.border.light}`,
                        borderRadius: this.props.theme.radius.md,
                        padding: this.props.theme.spacing.sm,
                        cursor: handleLike ? 'pointer' : 'not-allowed',
                        fontSize: this.props.theme.typography.fontSize.sm,
                        fontWeight: this.props.theme.typography.fontWeight.medium,
                        transition: 'all 0.2s ease-in-out',
                        display: 'flex',
                        alignItems: 'center',
                        gap: this.props.theme.spacing.xs
                    }}
                >
                    <span>👍</span>
                    <span>{post.likeCount || 0}</span>
                </button>

                <button
                    onClick={handleDislike}
                    disabled={!handleDislike}
                    style={{
                        background: post.userReaction?.type === 'dislike' ? this.props.theme.colors.semantic.error : 'transparent',
                        color: post.userReaction?.type === 'dislike' ? this.props.theme.colors.text.inverse : this.props.theme.colors.text.secondary,
                        border: post.userReaction?.type === 'dislike' ? `1px solid ${this.props.theme.colors.semantic.error}` : `1px solid ${this.props.theme.colors.border.light}`,
                        borderRadius: this.props.theme.radius.md,
                        padding: this.props.theme.spacing.sm,
                        cursor: handleDislike ? 'pointer' : 'not-allowed',
                        fontSize: this.props.theme.typography.fontSize.sm,
                        fontWeight: this.props.theme.typography.fontWeight.medium,
                        transition: 'all 0.2s ease-in-out',
                        display: 'flex',
                        alignItems: 'center',
                        gap: this.props.theme.spacing.xs
                    }}
                >
                    <span>👎</span>
                    <span>{post.dislikeCount || 0}</span>
                </button>
            </div>
        );
    };

    /**
     * Renders interaction actions section
     * @returns {ReactNode} Interaction actions component
     */
    private renderInteractionActions = (): ReactNode => {
        const { 
            hasCommented, 
            toggleCommentForm, 
            toggleShareForm, 
            toggleRepostForm, 
            layout,
            showActions,
            InteractionActionsComponent 
        } = this.props;

        if (!showActions) return null;

        if (InteractionActionsComponent) {
            return (
                <InteractionActionsComponent
                    hasCommented={hasCommented}
                    toggleCommentForm={toggleCommentForm}
                    toggleShareForm={toggleShareForm}
                    toggleRepostForm={toggleRepostForm}
                    layout={layout}
                />
            );
        }

        // Fallback implementation
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: this.props.theme.spacing.sm
            }}>
                <button
                    onClick={toggleCommentForm}
                    disabled={!toggleCommentForm}
                    style={{
                        background: 'transparent',
                        color: hasCommented ? this.props.theme.colors.brand[500] : this.props.theme.colors.text.secondary,
                        border: 'none',
                        borderRadius: this.props.theme.radius.md,
                        padding: this.props.theme.spacing.sm,
                        cursor: toggleCommentForm ? 'pointer' : 'not-allowed',
                        fontSize: this.props.theme.typography.fontSize.sm,
                        fontWeight: this.props.theme.typography.fontWeight.medium,
                        transition: 'all 0.2s ease-in-out',
                        display: 'flex',
                        alignItems: 'center',
                        gap: this.props.theme.spacing.xs
                    }}
                >
                    <span>{hasCommented ? '💬' : '🗨️'}</span>
                    <span>{this.props.commentCount || 0}</span>
                </button>

                <button
                    onClick={toggleShareForm}
                    disabled={!toggleShareForm}
                    style={{
                        background: 'transparent',
                        color: this.props.theme.colors.text.secondary,
                        border: 'none',
                        borderRadius: this.props.theme.radius.md,
                        padding: this.props.theme.spacing.sm,
                        cursor: toggleShareForm ? 'pointer' : 'not-allowed',
                        fontSize: this.props.theme.typography.fontSize.sm,
                        fontWeight: this.props.theme.typography.fontWeight.medium,
                        transition: 'all 0.2s ease-in-out',
                        display: 'flex',
                        alignItems: 'center',
                        gap: this.props.theme.spacing.xs
                    }}
                >
                    <span>🔗</span>
                    <span>{post.shareCount || 0}</span>
                </button>
            </div>
        );
    };

    /**
     * Renders post stats section
     * @returns {ReactNode} Post stats component
     */
    private renderPostStats = (): ReactNode => {
        const { post, commentCount, showStats, PostStatsComponent } = this.props;

        if (!showStats) return null;

        if (PostStatsComponent) {
            return <PostStatsComponent post={post} commentCount={commentCount} />;
        }

        // Fallback implementation
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: this.props.theme.spacing.md,
                fontSize: this.props.theme.typography.fontSize.sm,
                color: this.props.theme.colors.text.secondary
            }}>
                <span>💬 {commentCount || 0}</span>
                <span>👍 {post.likeCount || 0}</span>
                <span>👎 {post.dislikeCount || 0}</span>
                <span>🔗 {post.shareCount || 0}</span>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const { isHovered } = this.state;
        const styles = createPostInteractionsStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                {this.renderReactionGroup()}
                {this.renderInteractionActions()}
                {this.renderPostStats()}
            </div>
        );
    }
}

export default PostInteractions;
