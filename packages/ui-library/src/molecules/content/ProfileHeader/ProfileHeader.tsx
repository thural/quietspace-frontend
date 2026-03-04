import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * User data interface for ProfileHeader
 */
export interface IUserProfileData {
    id: string | number;
    name: string;
    username?: string;
    avatar?: string;
    bio?: string;
    location?: string;
    website?: string;
    joinedDate?: string;
    followersCount?: number;
    followingCount?: number;
    postsCount?: number;
    isVerified?: boolean;
    isFollowing?: boolean;
}

/**
 * Props for ProfileHeader component
 */
export interface IProfileHeaderProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** User profile data */
    user: IUserProfileData;
    
    /** Show user stats */
    showStats?: boolean;
    
    /** Show follow button */
    showFollowButton?: boolean;
    
    /** Show bio */
    showBio?: boolean;
    
    /** Show location */
    showLocation?: boolean;
    
    /** Show website */
    showWebsite?: boolean;
    
    /** Show join date */
    showJoinDate?: boolean;
    
    /** Click handler for follow button */
    onFollowClick?: () => void;
    
    /** Click handler for avatar */
    onAvatarClick?: () => void;
    
    /** Click handler for name */
    onNameClick?: () => void;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom avatar component */
    AvatarComponent?: React.ComponentType<{ user: IUserProfileData; size?: string }>;
    
    /** Custom stats component */
    StatsComponent?: React.ComponentType<{ user: IUserProfileData }>;
    
    /** Custom follow button component */
    FollowButtonComponent?: React.ComponentType<{ user: IUserProfileData; onFollow: () => void }>;
}

/**
 * State for ProfileHeader component
 */
interface IProfileHeaderState {
    isHovered: boolean;
    isAvatarHovered: boolean;
}

/**
 * Creates styles for ProfileHeader component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IProfileHeaderProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createProfileHeaderStyles = (theme: ThemeTokens, props: IProfileHeaderProps): { [key: string]: string } => {
    return {
        container: css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.lg};
            padding: ${theme.spacing.lg};
            background: ${theme.colors.background.primary};
            border-radius: ${theme.radius.lg};
            border: 1px solid ${theme.colors.border.light};
        `,
        
        header: css`
            display: flex;
            align-items: flex-start;
            gap: ${theme.spacing.lg};
        `,
        
        avatarContainer: css`
            flex-shrink: 0;
            cursor: pointer;
            transition: transform 0.2s ease-in-out;
            
            &:hover {
                transform: scale(1.05);
            }
        `,
        
        avatar: css`
            width: 120px;
            height: 120px;
            border-radius: 50%;
            object-fit: cover;
            background: ${theme.colors.background.secondary};
            border: 3px solid ${theme.colors.border.light};
        `,
        
        avatarPlaceholder: css`
            width: 120px;
            height: 120px;
            border-radius: 50%;
            background: ${theme.colors.brand[100]};
            border: 3px solid ${theme.colors.border.light};
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${theme.typography.fontSize['3xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.brand[500]};
        `,
        
        userInfo: css`
            flex: 1;
            min-width: 0;
        `,
        
        nameSection: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            margin-bottom: ${theme.spacing.xs};
        `,
        
        name: css`
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin: 0;
            cursor: pointer;
            transition: color 0.2s ease-in-out;
            
            &:hover {
                color: ${theme.colors.brand[500]};
            }
        `,
        
        verifiedBadge: css`
            color: ${theme.colors.brand[500]};
            font-size: ${theme.typography.fontSize.lg};
        `,
        
        username: css`
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.secondary};
            margin: 0;
        `,
        
        bio: css`
            font-size: ${theme.typography.fontSize.base};
            line-height: 1.6;
            color: ${theme.colors.text.primary};
            margin: ${theme.spacing.sm} 0;
        `,
        
        metaInfo: css`
            display: flex;
            flex-wrap: wrap;
            gap: ${theme.spacing.lg};
            margin-top: ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
        `,
        
        metaItem: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
        `,
        
        metaIcon: css`
            opacity: 0.7;
        `,
        
        stats: css`
            display: flex;
            gap: ${theme.spacing.xl};
            padding: ${theme.spacing.md} 0;
            border-top: 1px solid ${theme.colors.border.light};
            border-bottom: 1px solid ${theme.colors.border.light};
        `,
        
        statItem: css`
            text-align: center;
            cursor: pointer;
            transition: transform 0.2s ease-in-out;
            
            &:hover {
                transform: translateY(-2px);
            }
        `,
        
        statValue: css`
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            display: block;
        `,
        
        statLabel: css`
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
            display: block;
        `,
        
        followButton: css`
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover {
                background: ${theme.colors.brand[600]};
                transform: translateY(-1px);
            }
            
            &:active {
                transform: translateY(0);
            }
        `,
        
        followingButton: css`
            background: transparent;
            color: ${theme.colors.text.secondary};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
            }
        `
    };
};

/**
 * ProfileHeader Component - Enterprise Class-Based Implementation
 * 
 * ProfileHeader component for user profile display with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class ProfileHeader extends PureComponent<IProfileHeaderProps, IProfileHeaderState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IProfileHeaderProps> = {
        showStats: true,
        showFollowButton: true,
        showBio: true,
        showLocation: true,
        showWebsite: true,
        showJoinDate: true,
        className: '',
        testId: 'profile-header'
    };

    /**
     * Constructor with proper initialization
     * @param {IProfileHeaderProps} props - Component props
     */
    constructor(props: IProfileHeaderProps) {
        super(props);

        this.state = {
            isHovered: false,
            isAvatarHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleAvatarClick = this.handleAvatarClick.bind(this);
        this.handleNameClick = this.handleNameClick.bind(this);
        this.handleFollowClick = this.handleFollowClick.bind(this);
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
        this.handleAvatarMouseEnter = this.handleAvatarMouseEnter.bind(this);
        this.handleAvatarMouseLeave = this.handleAvatarMouseLeave.bind(this);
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
        const { theme, user } = this.props;

        if (!theme) {
            throw new Error('ProfileHeader: theme prop is required for enterprise consistency');
        }

        if (!user) {
            throw new Error('ProfileHeader: user prop is required');
        }
    }

    /**
     * Handles avatar click events
     */
    private handleAvatarClick = (): void => {
        const { onAvatarClick } = this.props;

        if (onAvatarClick) {
            onAvatarClick();
        }
    };

    /**
     * Handles name click events
     */
    private handleNameClick = (): void => {
        const { onNameClick } = this.props;

        if (onNameClick) {
            onNameClick();
        }
    };

    /**
     * Handles follow button click events
     */
    private handleFollowClick = (): void => {
        const { onFollowClick } = this.props;

        if (onFollowClick) {
            onFollowClick();
        }
    };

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
     * Handles avatar mouse enter events
     */
    private handleAvatarMouseEnter = (): void => {
        this.setState({ isAvatarHovered: true });
    };

    /**
     * Handles avatar mouse leave events
     */
    private handleAvatarMouseLeave = (): void => {
        this.setState({ isAvatarHovered: false });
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
     * Renders avatar component
     * @returns {ReactNode} Rendered avatar
     */
    private renderAvatar = (): ReactNode => {
        const { user, AvatarComponent } = this.props;
        const { isAvatarHovered } = this.state;
        const styles = createProfileHeaderStyles(this.props.theme, this.props);

        if (AvatarComponent) {
            return (
                <div 
                    className={styles.avatarContainer}
                    onClick={this.handleAvatarClick}
                    onMouseEnter={this.handleAvatarMouseEnter}
                    onMouseLeave={this.handleAvatarMouseLeave}
                >
                    <AvatarComponent user={user} size="120px" />
                </div>
            );
        }

        if (user.avatar) {
            return (
                <div 
                    className={styles.avatarContainer}
                    onClick={this.handleAvatarClick}
                    onMouseEnter={this.handleAvatarMouseEnter}
                    onMouseLeave={this.handleAvatarMouseLeave}
                >
                    <img 
                        src={user.avatar} 
                        alt={user.name}
                        className={styles.avatar}
                    />
                </div>
            );
        }

        return (
            <div 
                className={styles.avatarContainer}
                onClick={this.handleAvatarClick}
                onMouseEnter={this.handleAvatarMouseEnter}
                onMouseLeave={this.handleAvatarMouseLeave}
            >
                <div className={styles.avatarPlaceholder}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
            </div>
        );
    };

    /**
     * Renders user info section
     * @returns {ReactNode} Rendered user info
     */
    private renderUserInfo = (): ReactNode => {
        const { user, showBio, showLocation, showWebsite, showJoinDate } = this.props;
        const styles = createProfileHeaderStyles(this.props.theme, this.props);

        return (
            <div className={styles.userInfo}>
                <div className={styles.nameSection}>
                    <h1 className={styles.name} onClick={this.handleNameClick}>
                        {user.name}
                    </h1>
                    {user.isVerified && (
                        <span className={styles.verifiedBadge}>✓</span>
                    )}
                </div>
                
                {user.username && (
                    <p className={styles.username}>@{user.username}</p>
                )}

                {showBio && user.bio && (
                    <p className={styles.bio}>{user.bio}</p>
                )}

                {(showLocation || showWebsite || showJoinDate) && (
                    <div className={styles.metaInfo}>
                        {showLocation && user.location && (
                            <div className={styles.metaItem}>
                                <span className={styles.metaIcon}>📍</span>
                                <span>{user.location}</span>
                            </div>
                        )}
                        
                        {showWebsite && user.website && (
                            <div className={styles.metaItem}>
                                <span className={styles.metaIcon}>🔗</span>
                                <a href={user.website} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                                    {user.website.replace(/^https?:\/\//, '')}
                                </a>
                            </div>
                        )}
                        
                        {showJoinDate && user.joinedDate && (
                            <div className={styles.metaItem}>
                                <span className={styles.metaIcon}>📅</span>
                                <span>Joined {new Date(user.joinedDate).toLocaleDateString()}</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Renders stats section
     * @returns {ReactNode} Rendered stats
     */
    private renderStats = (): ReactNode => {
        const { user, StatsComponent } = this.props;
        const styles = createProfileHeaderStyles(this.props.theme, this.props);

        if (!this.props.showStats) return null;

        if (StatsComponent) {
            return <StatsComponent user={user} />;
        }

        return (
            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>
                        {this.formatNumber(user.postsCount || 0)}
                    </span>
                    <span className={styles.statLabel}>Posts</span>
                </div>
                
                <div className={styles.statItem}>
                    <span className={styles.statValue}>
                        {this.formatNumber(user.followersCount || 0)}
                    </span>
                    <span className={styles.statLabel}>Followers</span>
                </div>
                
                <div className={styles.statItem}>
                    <span className={styles.statValue}>
                        {this.formatNumber(user.followingCount || 0)}
                    </span>
                    <span className={styles.statLabel}>Following</span>
                </div>
            </div>
        );
    };

    /**
     * Renders follow button
     * @returns {ReactNode} Rendered follow button
     */
    private renderFollowButton = (): ReactNode => {
        const { user, showFollowButton, FollowButtonComponent } = this.props;

        if (!showFollowButton) return null;

        if (FollowButtonComponent) {
            return <FollowButtonComponent user={user} onFollow={this.handleFollowClick} />;
        }

        const styles = createProfileHeaderStyles(this.props.theme, this.props);
        const isFollowing = user.isFollowing;

        return (
            <button
                className={isFollowing ? styles.followingButton : styles.followButton}
                onClick={this.handleFollowClick}
                type="button"
            >
                {isFollowing ? 'Following' : 'Follow'}
            </button>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const styles = createProfileHeaderStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                <div className={styles.header}>
                    {this.renderAvatar()}
                    {this.renderUserInfo()}
                </div>
                
                {this.renderStats()}
                {this.renderFollowButton()}
            </div>
        );
    }
}

export default ProfileHeader;
