/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Photo data interface
 */
export interface IPhotoData {
    id: string;
    url: string;
    alt?: string;
    width?: number;
    height?: number;
}

/**
 * Poll data interface
 */
export interface IPollData {
    id: string;
    question: string;
    options: Array<{
        id: string;
        text: string;
        votes: number;
    }>;
    totalVotes: number;
    userVote?: string;
}

/**
 * Props for PostContent component
 */
export interface IPostContentProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Post text content */
    text?: string;
    
    /** Photo data if present */
    photo?: IPhotoData;
    
    /** Poll data if present */
    poll?: IPollData;
    
    /** Click handler for content */
    handleContentClick?: () => void;
    
    /** Show full content without truncation */
    showFullContent?: boolean;
    
    /** Maximum length for truncated content */
    maxLength?: number;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Post ID for poll component */
    postId?: string;
    
    /** Custom photo component */
    PhotoComponent?: React.ComponentType<{ photo: IPhotoData }>;
    
    /** Custom poll component */
    PollComponent?: React.ComponentType<{ postId: string; poll: IPollData }>;
}

/**
 * State for PostContent component
 */
interface IPostContentState {
    isHovered: boolean;
    isExpanded: boolean;
}

/**
 * Creates styles for PostContent component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPostContentProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createPostContentStyles = (theme: ThemeTokens, props: IPostContentProps): { [key: string]: string } => {
    return {
        container: css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.md};
            font-family: ${theme.typography.fontFamily.sans[0]};
            line-height: 1.6;
            color: ${theme.colors.text.primary};
        `,
        
        content: css`
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.normal};
            margin: ${theme.spacing.sm} 0;
            cursor: ${props.handleContentClick ? 'pointer' : 'default'};
            transition: color 0.2s ease-in-out;
            
            &:hover {
                color: ${props.handleContentClick ? theme.colors.text.secondary : theme.colors.text.primary};
            }
        `,
        
        truncated: css`
            position: relative;
            
            &::after {
                content: '';
                position: absolute;
                bottom: 0;
                right: 0;
                width: 2em;
                height: 1.2em;
                background: linear-gradient(to right, transparent, ${theme.colors.background.primary});
            }
        `,
        
        expandButton: css`
            background: none;
            border: none;
            color: ${theme.colors.brand[500]};
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            padding: ${theme.spacing.xs} 0;
            margin-top: ${theme.spacing.xs};
            transition: color 0.2s ease-in-out;
            
            &:hover {
                color: ${theme.colors.brand[600]};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
            }
        `,
        
        mediaContainer: css`
            border-radius: ${theme.radius.md};
            overflow: hidden;
            box-shadow: ${theme.colors.shadow.light};
        `,
        
        photoContainer: css`
            width: 100%;
            max-height: 400px;
            overflow: hidden;
            border-radius: ${theme.radius.md};
        `,
        
        photo: css`
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.2s ease-in-out;
            
            &:hover {
                transform: scale(1.02);
            }
        `,
        
        pollContainer: css`
            background: ${theme.colors.background.secondary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md};
        `
    };
};

/**
 * PostContent Component - Enterprise Class-Based Implementation
 * 
 * PostContent component for displaying post content with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class PostContent extends PureComponent<IPostContentProps, IPostContentState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IPostContentProps> = {
        showFullContent: false,
        maxLength: 300,
        className: '',
        testId: 'post-content'
    };

    /**
     * Constructor with proper initialization
     * @param {IPostContentProps} props - Component props
     */
    constructor(props: IPostContentProps) {
        super(props);

        this.state = {
            isHovered: false,
            isExpanded: false
        };

        // Explicit method binding for enterprise patterns
        this.handleContentClick = this.handleContentClick.bind(this);
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
        this.handleExpand = this.handleExpand.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('PostContent: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Handles content click events
     */
    private handleContentClick = (): void => {
        const { handleContentClick } = this.props;

        if (handleContentClick) {
            handleContentClick();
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
     * Handles expand/collapse toggle
     */
    private handleExpand = (): void => {
        this.setState(prevState => ({
            isExpanded: !prevState.isExpanded
        }));
    };

    /**
     * Renders truncated or full content
     * @returns {ReactNode} Rendered content
     */
    private renderContent = (): ReactNode => {
        const { text, showFullContent, maxLength } = this.props;
        const { isExpanded } = this.state;
        const styles = createPostContentStyles(this.props.theme, this.props);

        if (!text) return null;

        const shouldTruncate = !showFullContent && !isExpanded && text.length > (maxLength || 300);
        const displayText = shouldTruncate ? text.substring(0, maxLength || 300) + '...' : text;

        return (
            <>
                <div 
                    className={css(styles.content, shouldTruncate && styles.truncated)}
                    onClick={this.handleContentClick}
                    onMouseEnter={this.handleMouseEnter}
                    onMouseLeave={this.handleMouseLeave}
                >
                    {displayText}
                </div>
                
                {shouldTruncate && (
                    <button 
                        className={styles.expandButton}
                        onClick={this.handleExpand}
                        type="button"
                        aria-label="Show more content"
                    >
                        Show more
                    </button>
                )}
            </>
        );
    };

    /**
     * Renders photo if present
     * @returns {ReactNode | null} Rendered photo or null
     */
    private renderPhoto = (): ReactNode | null => {
        const { photo, PhotoComponent } = this.props;
        const styles = createPostContentStyles(this.props.theme, this.props);

        if (!photo) return null;

        if (PhotoComponent) {
            return (
                <div className={styles.mediaContainer}>
                    <PhotoComponent photo={photo} />
                </div>
            );
        }

        return (
            <div className={styles.photoContainer}>
                <img 
                    src={photo.url} 
                    alt={photo.alt || 'Post image'}
                    className={styles.photo}
                />
            </div>
        );
    };

    /**
     * Renders poll if present
     * @returns {ReactNode | null} Rendered poll or null
     */
    private renderPoll = (): ReactNode | null => {
        const { poll, postId, PollComponent } = this.props;
        const styles = createPostContentStyles(this.props.theme, this.props);

        if (!poll || !postId) return null;

        if (PollComponent) {
            return (
                <div className={styles.pollContainer}>
                    <PollComponent postId={postId} poll={poll} />
                </div>
            );
        }

        // Default poll rendering
        return (
            <div className={styles.pollContainer}>
                <h4>{poll.question}</h4>
                <div>
                    {poll.options.map((option) => (
                        <div key={option.id} style={{ marginBottom: '8px' }}>
                            <div>{option.text}</div>
                            <div>{option.votes} votes</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const styles = createPostContentStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                {this.renderContent()}
                {this.renderPhoto()}
                {this.renderPoll()}
            </div>
        );
    }
}

export default PostContent;
