/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';
import { BadgeStatus } from '../../molecules/BadgeStatus';

/**
 * Author data interface
 */
export interface IAuthorData {
    id: string;
    name: string;
    avatar?: string;
    username?: string;
    isVerified?: boolean;
}

/**
 * Props for PostHeader component
 */
export interface IPostHeaderProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Author information */
    author: IAuthorData;
    
    /** Post creation timestamp */
    createdAt?: string;
    
    /** Click handler for author */
    handleAuthorClick?: () => void;
    
    /** Click handler for post menu */
    handlePostMenu?: () => void;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Show timestamp */
    showTimestamp?: boolean;
    
    /** Show menu button */
    showMenu?: boolean;
    
    /** Additional children elements */
    children?: ReactNode;
    
    /** Custom avatar component */
    AvatarComponent?: React.ComponentType<{ author: IAuthorData; size?: string }>;
    
    /** Timestamp format */
    timestampFormat?: 'relative' | 'absolute' | 'both';
}

/**
 * State for PostHeader component
 */
interface IPostHeaderState {
    isMenuOpen: boolean;
    isAuthorHovered: boolean;
}

/**
 * Creates styles for PostHeader component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPostHeaderProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createPostHeaderStyles = (theme: ThemeTokens, props: IPostHeaderProps): { [key: string]: string } => {
    return {
        container: css`
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: ${theme.spacing.sm} 0;
            font-family: ${theme.typography.fontFamily.sans[0]};
        `,
        
        authorSection: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            cursor: pointer;
            transition: opacity 0.2s ease-in-out;
            
            &:hover {
                opacity: 0.8;
            }
        `,
        
        avatar: css`
            width: 32px;
            height: 32px;
            border-radius: 50%;
            object-fit: cover;
            background: ${theme.colors.background.secondary};
            border: 1px solid ${theme.colors.border.light};
        `,
        
        authorInfo: css`
            display: flex;
            flex-direction: column;
            gap: 2px;
        `,
        
        authorName: css`
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            color: ${theme.colors.text.primary};
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
        `,
        
        verifiedBadge: css`
            color: ${theme.colors.brand[500]};
            font-size: ${theme.typography.fontSize.sm};
        `,
        
        timestamp: css`
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
        `,
        
        menuButton: css`
            background: none;
            border: none;
            color: ${theme.colors.text.secondary};
            font-size: ${theme.typography.fontSize.lg};
            cursor: pointer;
            padding: ${theme.spacing.xs};
            border-radius: ${theme.radius.sm};
            transition: all 0.2s ease-in-out;
            
            &:hover {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
            }
        `,
        
        childrenContainer: css`
            margin-left: auto;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
        `
    };
};

/**
 * PostHeader Component - Enterprise Class-Based Implementation
 * 
 * PostHeader component for displaying post header with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class PostHeader extends PureComponent<IPostHeaderProps, IPostHeaderState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IPostHeaderProps> = {
        showTimestamp: true,
        showMenu: true,
        timestampFormat: 'relative',
        className: '',
        testId: 'post-header'
    };

    /**
     * Constructor with proper initialization
     * @param {IPostHeaderProps} props - Component props
     */
    constructor(props: IPostHeaderProps) {
        super(props);

        this.state = {
            isMenuOpen: false,
            isAuthorHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleAuthorClick = this.handleAuthorClick.bind(this);
        this.handlePostMenu = this.handlePostMenu.bind(this);
        this.handleAuthorMouseEnter = this.handleAuthorMouseEnter.bind(this);
        this.handleAuthorMouseLeave = this.handleAuthorMouseLeave.bind(this);
        this.handleContainerClick = this.handleContainerClick.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, author } = this.props;

        if (!theme) {
            throw new Error('PostHeader: theme prop is required for enterprise consistency');
        }

        if (!author) {
            throw new Error('PostHeader: author prop is required');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Handles author click events
     */
    private handleAuthorClick = (): void => {
        const { handleAuthorClick, author } = this.props;

        if (handleAuthorClick && author.id) {
            handleAuthorClick();
        }
    };

    /**
     * Handles post menu click events
     */
    private handlePostMenu = (): void => {
        const { handlePostMenu } = this.props;

        if (handlePostMenu) {
            handlePostMenu();
        }

        this.setState(prevState => ({
            isMenuOpen: !prevState.isMenuOpen
        }));
    };

    /**
     * Handles author mouse enter events
     */
    private handleAuthorMouseEnter = (): void => {
        this.setState({ isAuthorHovered: true });
    };

    /**
     * Handles author mouse leave events
     */
    private handleAuthorMouseLeave = (): void => {
        this.setState({ isAuthorHovered: false });
    };

    /**
     * Handles container click to stop propagation
     */
    private handleContainerClick = (event: React.MouseEvent): void => {
        event.stopPropagation();
    };

    /**
     * Formats timestamp based on format preference
     * @returns {string} Formatted timestamp
     */
    private formatTimestamp = (): string => {
        const { createdAt, timestampFormat } = this.props;

        if (!createdAt) return '';

        const date = new Date(createdAt);

        switch (timestampFormat) {
            case 'relative':
                const now = new Date();
                const diffMs = now.getTime() - date.getTime();
                const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

                if (diffDays > 0) {
                    return `${diffDays}d ago`;
                } else if (diffHours > 0) {
                    return `${diffHours}h ago`;
                } else {
                    return 'just now';
                }

            case 'absolute':
                return date.toLocaleDateString();

            case 'both':
                return `${date.toLocaleDateString()} • ${this.getRelativeTime(date)}`;

            default:
                return date.toLocaleDateString();
        }
    };

    /**
     * Gets relative time string
     * @param {Date} date - Date to format
     * @returns {string} Relative time string
     */
    private getRelativeTime = (date: Date): string => {
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays > 0) {
            return `${diffDays}d ago`;
        } else if (diffHours > 0) {
            return `${diffHours}h ago`;
        } else {
            return 'just now';
        }
    };

    /**
     * Renders avatar component
     * @returns {ReactNode} Rendered avatar
     */
    private renderAvatar = (): ReactNode => {
        const { author, AvatarComponent } = this.props;
        const styles = createPostHeaderStyles(this.props.theme, this.props);

        if (AvatarComponent) {
            return <AvatarComponent author={author} size="32px" />;
        }

        if (author.avatar) {
            return (
                <img 
                    src={author.avatar} 
                    alt={author.name} 
                    className={styles.avatar}
                />
            );
        }

        // Default avatar placeholder
        return (
            <div className={styles.avatar}>
                {author.name.charAt(0).toUpperCase()}
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { 
            author,
            showTimestamp,
            showMenu,
            children,
            className,
            testId 
        } = this.props;
        const { isMenuOpen, isAuthorHovered } = this.state;
        const styles = createPostHeaderStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onClick={this.handleContainerClick}
            >
                <div
                    className={styles.authorSection}
                    onClick={this.handleAuthorClick}
                    onMouseEnter={this.handleAuthorMouseEnter}
                    onMouseLeave={this.handleAuthorMouseLeave}
                >
                    {this.renderAvatar()}
                    
                    <div className={styles.authorInfo}>
                        <div className={styles.authorName}>
                            {author.name}
                            {author.isVerified && (
                                <BadgeStatus
                                    theme={this.props.theme}
                                    content="Verified"
                                    type="verified"
                                    variant="subtle"
                                    size="xs"
                                    showIcon={true}
                                    className={styles.verifiedBadge}
                                />
                            )}
                        </div>
                        
                        {showTimestamp && this.formatTimestamp() && (
                            <div className={styles.timestamp}>
                                {this.formatTimestamp()}
                            </div>
                        )}
                    </div>
                </div>

                {showMenu && (
                    <button
                        className={styles.menuButton}
                        onClick={this.handlePostMenu}
                        type="button"
                        aria-label="Post menu"
                        aria-expanded={isMenuOpen}
                    >
                        ⋮
                    </button>
                )}

                {children && (
                    <div className={styles.childrenContainer}>
                        {children}
                    </div>
                )}
            </div>
        );
    }
}

export default PostHeader;
