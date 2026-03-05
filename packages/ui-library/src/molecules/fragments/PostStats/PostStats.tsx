import React from 'react';
import { BaseClassComponent } from "../../../shared/base/BaseClassComponent";
import { IPostStatsProps, IPostStatsState } from './interfaces/PostStats';
import { StatItem } from '../../stat';
import type { StatItemVariant } from '../../stat/StatItem/interfaces';

/**
 * Default count formatting function
 */
const defaultFormatCount = (count: number): string => {
    if (count < 1000) {
        return count.toString();
    } else if (count < 1000000) {
        return (count / 1000).toFixed(1) + 'k';
    } else {
        return (count / 1000000).toFixed(1) + 'M';
    }
};

/**
 * PostStats Service - Handles post statistics data management and operations
 */
class PostStatsService {
    /**
     * Extract stats from post data
     */
    extractStats(post: any, commentCount: number): IPostStatsState['stats'] {
        return {
            likes: post?.likes || post?.likeCount || 0,
            dislikes: post?.dislikes || post?.dislikeCount || 0,
            shares: post?.shares || post?.shareCount || 0,
            views: post?.views || post?.viewCount || 0,
            comments: commentCount || post?.comments || post?.commentCount || 0
        };
    }

    /**
     * Determines if a stat should be displayed
     */
    shouldShowStat(count: number, showZeros: boolean): boolean {
        return showZeros || count > 0;
    }

    /**
     * Format count with custom or default formatter
     */
    formatCount(count: number, formatFn?: (count: number) => string): string {
        const formatter = formatFn || defaultFormatCount;
        return formatter(count);
    }

    /**
     * Validate post data
     */
    validatePost(post: any): boolean {
        return post !== null && post !== undefined;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('PostStats error:', error);
    }
}

/**
 * PostStats Component - Class-based implementation
 * 
 * This component displays the statistical information of a post, including the number of likes,
 * dislikes, and comments. It conditionally renders each statistic only if the count is greater than zero.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostStatsProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostStats component.
 */
class PostStats extends BaseClassComponent<IPostStatsProps, IPostStatsState> {
    private postStatsService: PostStatsService;

    constructor(props: IPostStatsProps) {
        super(props);

        this.postStatsService = new PostStatsService();

        this.state = {
            isMounted: false,
            mounted: false, // Added for BaseClassComponent compatibility
            hasError: false,
            error: null,
            stats: this.postStatsService.extractStats(props.post, props.commentCount || 0)
        };
    }

    componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    componentDidUpdate(prevProps: IPostStatsProps): void {
        if (prevProps.post !== this.props.post ||
            prevProps.commentCount !== this.props.commentCount) {
            this.setState({
                stats: this.postStatsService.extractStats(this.props.post, this.props.commentCount || 0)
            });
        }
    }

    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Render individual stat item using StatItem or custom implementation
     * @param {string} label - Stat label
     * @param {number} count - Stat value
     * @param {string} icon - Stat icon
     * @param {StatItemVariant} variant - Stat variant for different display styles
     * @returns {React.ReactNode} Stat item component
     */
    private renderStatItem = (label: string, count: number, icon?: string, variant: StatItemVariant = 'default'): React.ReactNode => {
        const { showZeros = false, formatCount = defaultFormatCount } = this.props;

        if (!this.postStatsService.shouldShowStat(count, showZeros)) {
            return null;
        }

        // Use StatItem if available, otherwise fall back to custom implementation
        if (this.props.useStatItem) {
            return (
                <StatItem
                    theme={this.props.theme}
                    label={label}
                    value={count}
                    icon={icon}
                    variant={variant}
                    formatValue={(value: number | string) => formatCount(value)}
                    showZeros={showZeros}
                />
            );
        }

        // Fallback to custom implementation for backward compatibility
        return (
            <div className="stat-item">
                {icon && <span className="stat-icon">{icon}</span>}
                <span className="stat-count">{this.postStatsService.formatCount(count, formatCount)}</span>
                <span className="stat-label">{label}</span>
            </div>
        );
    };

    /**
     * Render error state
     */
    protected renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-stats-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): React.ReactNode {
        const {
            layout = 'horizontal',
            className,
            testId
        } = this.props;
        const { stats } = this.state;

        return (
            <div
                className={`post-stats ${layout} ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                {this.renderStatItem('likes', stats.likes, '👍')}
                {this.renderStatItem('dislikes', stats.dislikes, '👎')}
                {this.renderStatItem('shares', stats.shares, '🔗')}
                {this.renderStatItem('comments', stats.comments, '💬')}
                {this.renderStatItem('views', stats.views, '👁️')}
            </div>
        );
    }
}

export default PostStats;
