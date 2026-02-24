import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for PostStats component
 */
export interface IPostStatsProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Number of likes */
    likeCount?: number;

    /** Number of dislikes */
    dislikeCount?: number;

    /** Number of comments */
    commentCount?: number;

    /** Function to format count numbers */
    formatCount?: (count: number) => string;

    /** Additional CSS class name */
    className?: string;

    /** Test ID for testing */
    testId?: string;

    /** Show likes stat */
    showLikes?: boolean;

    /** Show dislikes stat */
    showDislikes?: boolean;

    /** Show comments stat */
    showComments?: boolean;

    /** Layout direction */
    direction?: 'horizontal' | 'vertical';

    /** Spacing between stats */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * State for PostStats component
 */
interface IPostStatsState {
    isHovered: boolean;
}

/**
 * Creates styles for PostStats component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPostStatsProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createPostStatsStyles = (theme: ThemeTokens, props: IPostStatsProps): { [key: string]: string } => {
    const { direction = 'horizontal', spacing = 'md' } = props;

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
            flex-direction: ${direction === 'vertical' ? 'column' : 'row'};
            gap: ${spacingMap[spacing]};
            align-items: center;
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
            line-height: 1.4;
        `,

        stat: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            transition: color 0.2s ease-in-out;
            
            &:hover {
                color: ${theme.colors.text.primary};
            }
        `,

        statIcon: css`
            font-size: ${theme.typography.fontSize.sm};
            opacity: 0.7;
        `,

        statText: css`
            font-weight: ${theme.typography.fontWeight.medium};
        `
    };
};

/**
 * PostStats Component - Enterprise Class-Based Implementation
 * 
 * PostStats component for displaying post statistics with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class PostStats extends PureComponent<IPostStatsProps, IPostStatsState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IPostStatsProps> = {
        likeCount: 0,
        dislikeCount: 0,
        commentCount: 0,
        formatCount: (count: number) => {
            if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
            if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
            return count.toString();
        },
        showLikes: true,
        showDislikes: true,
        showComments: true,
        direction: 'horizontal',
        spacing: 'md',
        className: '',
        testId: 'post-stats'
    };

    /**
     * Constructor with proper initialization
     * @param {IPostStatsProps} props - Component props
     */
    constructor(props: IPostStatsProps) {
        super(props);

        this.state = {
            isHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('PostStats: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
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
     * Renders individual stat item
     * @param {string} icon - Icon for the stat
     * @param {number} count - Count value
     * @param {string} label - Label for the stat
     * @returns {ReactNode | null} Rendered stat item or null if count is 0
     */
    private renderStat = (icon: string, count: number, label: string): ReactNode | null => {
        const { formatCount } = this.props;
        const styles = createPostStatsStyles(this.props.theme, this.props);

        if (count <= 0) {
            return null;
        }

        return (
            <div className={styles.stat}>
                <span className={styles.statIcon}>{icon}</span>
                <span className={styles.statText}>
                    {formatCount ? formatCount(count) : count} {label}
                </span>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const {
            likeCount,
            dislikeCount,
            commentCount,
            showLikes,
            showDislikes,
            showComments,
            className,
            testId
        } = this.props;
        const { isHovered } = this.state;
        const styles = createPostStatsStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                {showLikes && this.renderStat('👍', likeCount || 0, 'likes')}
                {showDislikes && this.renderStat('👎', dislikeCount || 0, 'dislikes')}
                {showComments && this.renderStat('💬', commentCount || 0, 'comments')}
            </div>
        );
    }
}

export default PostStats;
