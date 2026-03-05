import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';
import { StatItem } from '../../stat';
import type { StatItemVariant } from '../../stat/StatItem/interfaces';

/**
 * Profile stats data interface
 */
export interface IProfileStatsData {
    followersCount?: number;
    followingCount?: number;
    postsCount?: number;
    likesCount?: number;
    sharesCount?: number;
    joinDate?: string;
    lastActive?: string;
}

/**
 * Props for ProfileStats component
 */
export interface IProfileStatsProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Profile stats data */
    stats: IProfileStatsData;

    /** Layout direction */
    layout?: 'horizontal' | 'vertical';

    /** Stats to show */
    showFollowers?: boolean;
    showFollowing?: boolean;
    showPosts?: boolean;
    showLikes?: boolean;
    showShares?: boolean;
    showJoinDate?: boolean;
    showLastActive?: boolean;

    /** Compact mode */
    compact?: boolean;

    /** Spacing between stats */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';

    /** Click handlers */
    onFollowersClick?: () => void;
    onFollowingClick?: () => void;
    onPostsClick?: () => void;
    onLikesClick?: () => void;
    onSharesClick?: () => void;

    /** Custom stat component */
    StatComponent?: React.ComponentType<{
        label: string;
        value: number | string;
        icon?: string;
        onClick?: () => void;
    }>;

    /** Additional CSS class name */
    className?: string;

    /** Test ID for testing */
    testId?: string;
}

/**
 * State for ProfileStats component
 */
interface IProfileStatsState {
    isHovered: boolean;
}

/**
 * Creates styles for ProfileStats component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IProfileStatsProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createProfileStatsStyles = (theme: ThemeTokens, props: IProfileStatsProps): { [key: string]: string } => {
    const { layout = 'horizontal', spacing = 'md', compact = false } = props;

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
            padding: ${compact ? theme.spacing.sm : theme.spacing.md};
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.lg};
        `,

        statItem: css`
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: ${compact ? theme.spacing.xs : theme.spacing.sm};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.secondary};
            border: 1px solid ${theme.colors.border.light};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            min-width: ${compact ? '80px' : '120px'};
            
            &:hover {
                border-color: ${theme.colors.brand[500]};
                background: ${theme.colors.brand[50]};
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            &:active {
                transform: translateY(0);
            }
        `,

        statIcon: css`
            font-size: ${compact ? theme.typography.fontSize.lg : theme.typography.fontSize['2xl']};
            margin-bottom: ${theme.spacing.xs};
            opacity: 0.8;
        `,

        statValue: css`
            font-size: ${compact ? theme.typography.fontSize.lg : theme.typography.fontSize.xl};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin: 0;
            line-height: 1;
        `,

        statLabel: css`
            font-size: ${compact ? theme.typography.fontSize.sm : theme.typography.fontSize.base};
            color: ${theme.colors.text.secondary};
            margin: 0;
            white-space: nowrap;
        `
    };
};

/**
 * ProfileStats Component - Enterprise Class-Based Implementation
 * 
 * ProfileStats component for displaying user profile statistics with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class ProfileStats extends PureComponent<IProfileStatsProps, IProfileStatsState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IProfileStatsProps> = {
        layout: 'horizontal',
        spacing: 'md',
        compact: false,
        showFollowers: true,
        showFollowing: true,
        showPosts: true,
        showLikes: false,
        showShares: false,
        showJoinDate: false,
        showLastActive: false,
        className: '',
        testId: 'profile-stats'
    };

    /**
     * Constructor with proper initialization
     * @param {IProfileStatsProps} props - Component props
     */
    constructor(props: IProfileStatsProps) {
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
        const { theme, stats } = this.props;

        if (!theme) {
            throw new Error('ProfileStats: theme prop is required for enterprise consistency');
        }

        if (!stats) {
            throw new Error('ProfileStats: stats prop is required');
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
     * Formats number with suffix (K, M, etc.)
     * @param {number} num - Number to format
     * @returns {string} Formatted number
     */
    private formatNumber = (num: number): string => {
        if (num >= 1000000) {
            return `${(num / 1000000).toFixed(1)}M`;
        }
        if (num >= 1000) {
            return `${(num / 1000).toFixed(1)}K`;
        }
        return num.toString();
    };

    /**
     * Renders individual stat item using StatItem component
     * @param {string} label - Stat label
     * @param {number | string} value - Stat value
     * @param {string} icon - Stat icon
     * @param {() => void} onClick - Click handler
     * @param {StatItemVariant} variant - Stat variant for different display styles
     * @returns {ReactNode} Stat item component
     */
    private renderStatItem = (label: string, value: number | string, icon?: string, onClick?: () => void, variant: StatItemVariant = 'default'): ReactNode => {
        const { StatComponent } = this.props;
        const { isHovered } = this.state;
        const styles = createProfileStatsStyles(this.props.theme, this.props);

        if (StatComponent) {
            return (
                <StatComponent
                    label={label}
                    value={value}
                    icon={icon}
                    onClick={onClick}
                />
            );
        }

        return (
            <StatItem
                theme={this.props.theme}
                label={label}
                value={value}
                icon={icon}
                variant={variant}
                onClick={onClick}
                highlighted={isHovered && onClick ? true : false}
            />
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const {
            stats,
            showFollowers,
            showFollowing,
            showPosts,
            showLikes,
            showShares,
            showJoinDate,
            showLastActive,
            onFollowersClick,
            onFollowingClick,
            onPostsClick,
            onLikesClick,
            onSharesClick,
            className,
            testId
        } = this.props;
        const { isHovered } = this.state;
        const styles = createProfileStatsStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                {showFollowers && stats.followersCount !== undefined && (
                    this.renderStatItem(
                        'Followers',
                        this.formatNumber(stats.followersCount),
                        '👥',
                        onFollowersClick,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}

                {showFollowing && stats.followingCount !== undefined && (
                    this.renderStatItem(
                        'Following',
                        this.formatNumber(stats.followingCount),
                        '👤',
                        onFollowingClick,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}

                {showPosts && stats.postsCount !== undefined && (
                    this.renderStatItem(
                        'Posts',
                        this.formatNumber(stats.postsCount),
                        '📝',
                        onPostsClick,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}

                {showLikes && stats.likesCount !== undefined && (
                    this.renderStatItem(
                        'Likes',
                        this.formatNumber(stats.likesCount),
                        '❤️',
                        onLikesClick,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}

                {showShares && stats.sharesCount !== undefined && (
                    this.renderStatItem(
                        'Shares',
                        this.formatNumber(stats.sharesCount),
                        '🔗',
                        onSharesClick,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}

                {showJoinDate && stats.joinDate && (
                    this.renderStatItem(
                        'Joined',
                        new Date(stats.joinDate).toLocaleDateString(),
                        '📅',
                        undefined,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}

                {showLastActive && stats.lastActive && (
                    this.renderStatItem(
                        'Last Active',
                        new Date(stats.lastActive).toLocaleDateString(),
                        '⏰',
                        undefined,
                        this.props.compact ? 'compact' : 'profile'
                    )
                )}
            </div>
        );
    }
}

export default ProfileStats;
