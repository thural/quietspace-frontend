import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Reaction request interface
 */
export interface IReactionRequest {
    id: string;
    type: 'like' | 'dislike';
    userId: string;
    createdAt: string;
}

/**
 * Props for ReactionGroup component
 */
export interface IReactionGroupProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Current user reaction */
    userReaction?: IReactionRequest;
    
    /** Like click handler */
    handleLike?: () => void;
    
    /** Dislike click handler */
    handleDislike?: () => void;
    
    /** Layout direction */
    layout?: 'horizontal' | 'vertical';
    
    /** Spacing between reactions */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom like component */
    LikeComponent?: React.ComponentType<{
        userReaction?: IReactionRequest;
        handleLike?: () => void;
    }>;
    
    /** Custom dislike component */
    DislikeComponent?: React.ComponentType<{
        userReaction?: IReactionRequest;
        handleDislike?: () => void;
    }>;
}

/**
 * State for ReactionGroup component
 */
interface IReactionGroupState {
    isHovered: boolean;
}

/**
 * Creates styles for ReactionGroup component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IReactionGroupProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createReactionGroupStyles = (theme: ThemeTokens, props: IReactionGroupProps): { [key: string]: string } => {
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
            align-items: center;
            font-family: ${theme.typography.fontFamily.sans[0]};
        `
    };
};

/**
 * ReactionGroup Component - Enterprise Class-Based Implementation
 * 
 * ReactionGroup component for grouping reaction buttons with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class ReactionGroup extends PureComponent<IReactionGroupProps, IReactionGroupState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IReactionGroupProps> = {
        layout: 'horizontal',
        spacing: 'md',
        className: '',
        testId: 'reaction-group'
    };

    /**
     * Constructor with proper initialization
     * @param {IReactionGroupProps} props - Component props
     */
    constructor(props: IReactionGroupProps) {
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
        const { theme } = this.props;

        if (!theme) {
            throw new Error('ReactionGroup: theme prop is required for enterprise consistency');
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
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { 
            userReaction, 
            handleLike, 
            handleDislike, 
            LikeComponent, 
            DislikeComponent,
            className, 
            testId 
        } = this.props;
        const { isHovered } = this.state;
        const styles = createReactionGroupStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                {LikeComponent ? (
                    <LikeComponent 
                        userReaction={userReaction} 
                        handleLike={handleLike} 
                    />
                ) : (
                    <button
                        onClick={handleLike}
                        disabled={!handleLike}
                        style={{
                            background: userReaction?.type === 'like' ? this.props.theme.colors.brand[500] : 'transparent',
                            color: userReaction?.type === 'like' ? this.props.theme.colors.text.inverse : this.props.theme.colors.text.secondary,
                            border: userReaction?.type === 'like' ? `1px solid ${this.props.theme.colors.brand[500]}` : `1px solid ${this.props.theme.colors.border.light}`,
                            borderRadius: this.props.theme.radius.md,
                            padding: this.props.theme.spacing.sm,
                            cursor: handleLike ? 'pointer' : 'not-allowed',
                            fontSize: this.props.typography.fontSize.sm,
                            fontWeight: this.props.typography.fontWeight.medium,
                            transition: 'all 0.2s ease-in-out',
                            display: 'flex',
                            alignItems: 'center',
                            gap: this.props.theme.spacing.xs
                        }}
                    >
                        <span>👍</span>
                        <span>{userReaction?.type === 'like' ? 'Liked' : 'Like'}</span>
                    </button>
                )}

                {DislikeComponent ? (
                    <DislikeComponent 
                        userReaction={userReaction} 
                        handleDislike={handleDislike} 
                    />
                ) : (
                    <button
                        onClick={handleDislike}
                        disabled={!handleDislike}
                        style={{
                            background: userReaction?.type === 'dislike' ? this.props.theme.colors.semantic.error : 'transparent',
                            color: userReaction?.type === 'dislike' ? this.props.theme.colors.text.inverse : this.props.colors.text.secondary,
                            border: userReaction?.type === 'dislike' ? `1px solid ${this.props.colors.semantic.error}` : `1px solid ${this.props.theme.colors.border.light}`,
                            borderRadius: this.props.theme.radius.md,
                            padding: this.props.theme.spacing.sm,
                            cursor: handleDislike ? 'pointer' : 'not-allowed',
                            fontSize: this.props.typography.fontSize.sm,
                            fontWeight: this.props.typography.fontWeight.medium,
                            transition: 'all 0.2s ease-in-out',
                            display: 'flex',
                            alignItems: 'center',
                            gap: this.props.theme.spacing.xs
                        }}
                    >
                        <span>👎</span>
                        <span>{userReaction?.type === 'dislike' ? 'Disliked' : 'Dislike'}</span>
                    </button>
                )}
            </div>
        );
    }
}

export default ReactionGroup;
