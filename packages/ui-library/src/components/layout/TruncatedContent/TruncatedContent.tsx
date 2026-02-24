/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for TruncatedContent component
 */
export interface ITruncatedContentProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Content to display and truncate */
    content: string;
    
    /** Maximum length before truncation */
    maxLength?: number;
    
    /** Show full content initially */
    showFull?: boolean;
    
    /** Toggle callback */
    onToggle?: () => void;
    
    /** Suffix for truncated content */
    truncationSuffix?: string;
    
    /** Show toggle button */
    showToggleButton?: boolean;
    
    /** Text for expand button */
    expandText?: string;
    
    /** Text for collapse button */
    collapseText?: string;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Truncate by lines instead of characters */
    truncateByLines?: boolean;
    
    /** Maximum number of lines */
    maxLines?: number;
    
    /** Custom render content */
    renderContent?: (content: string) => ReactNode;
}

/**
 * State for TruncatedContent component
 */
interface ITruncatedContentState {
    isExpanded: boolean;
    isHovered: boolean;
}

/**
 * Creates styles for TruncatedContent component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITruncatedContentProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createTruncatedContentStyles = (theme: ThemeTokens, props: ITruncatedContentProps): { [key: string]: string } => {
    return {
        container: css`
            font-family: ${theme.typography.fontFamily.sans[0]};
            line-height: 1.6;
            color: ${theme.colors.text.primary};
        `,
        
        content: css`
            display: block;
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.normal};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.sm};
            transition: color 0.2s ease-in-out;
            
            &:hover {
                color: ${theme.colors.text.secondary};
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
        
        lineClamp: css`
            display: -webkit-box;
            -webkit-line-clamp: ${props.maxLines || 3};
            -webkit-box-orient: vertical;
            overflow: hidden;
        `,
        
        toggleButton: css`
            background: none;
            border: none;
            color: ${theme.colors.brand[500]};
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            margin-top: ${theme.spacing.xs};
            border-radius: ${theme.radius.sm};
            transition: all 0.2s ease-in-out;
            
            &:hover {
                background: ${theme.colors.brand[100]};
                color: ${theme.colors.brand[600]};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
            }
            
            &:active {
                transform: translateY(1px);
            }
        `,
        
        toggleButtonExpanded: css`
            color: ${theme.colors.text.secondary};
            
            &:hover {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
            }
        `
    };
};

/**
 * TruncatedContent Component - Enterprise Class-Based Implementation
 * 
 * TruncatedContent component for content truncation with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class TruncatedContent extends PureComponent<ITruncatedContentProps, ITruncatedContentState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<ITruncatedContentProps> = {
        maxLength: 150,
        showFull: false,
        truncationSuffix: '...',
        showToggleButton: true,
        expandText: 'Show more',
        collapseText: 'Show less',
        truncateByLines: false,
        maxLines: 3,
        className: '',
        testId: 'truncated-content'
    };

    /**
     * Constructor with proper initialization
     * @param {ITruncatedContentProps} props - Component props
     */
    constructor(props: ITruncatedContentProps) {
        super(props);

        this.state = {
            isExpanded: props.showFull || false,
            isHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleToggle = this.handleToggle.bind(this);
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, content } = this.props;

        if (!theme) {
            throw new Error('TruncatedContent: theme prop is required for enterprise consistency');
        }

        if (!content) {
            throw new Error('TruncatedContent: content prop is required');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Component did update lifecycle
     */
    public componentDidUpdate(prevProps: ITruncatedContentProps): void {
        if (prevProps.showFull !== this.props.showFull) {
            this.setState({ isExpanded: this.props.showFull || false });
        }
    }

    /**
     * Handles toggle events
     */
    private handleToggle = (): void => {
        const { onToggle } = this.props;

        if (onToggle) {
            onToggle();
        } else {
            this.setState(prevState => ({
                isExpanded: !prevState.isExpanded
            }));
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
     * Determines if content should be truncated
     * @returns {boolean} Whether content should be truncated
     */
    private shouldTruncate = (): boolean => {
        const { content, maxLength, truncateByLines, maxLines } = this.props;
        const { isExpanded } = this.state;

        if (isExpanded) return false;

        if (truncateByLines) {
            // Simple line count estimation (could be enhanced with actual line measurement)
            const lines = content.split('\n').length;
            return lines > (maxLines || 3);
        }

        return content.length > (maxLength || 150);
    };

    /**
     * Gets display content
     * @returns {string} Content to display
     */
    private getDisplayContent = (): string => {
        const { content, maxLength, truncationSuffix, truncateByLines } = this.props;
        const shouldTruncate = this.shouldTruncate();

        if (!shouldTruncate) return content;

        if (truncateByLines) {
            const lines = content.split('\n');
            const maxLinesToShow = Math.min(lines.length, this.props.maxLines || 3);
            return lines.slice(0, maxLinesToShow).join('\n') + (truncationSuffix || '...');
        }

        return content.substring(0, maxLength || 150) + (truncationSuffix || '...');
    };

    /**
     * Renders content with custom renderer or default
     * @returns {ReactNode} Rendered content
     */
    private renderContent = (): ReactNode => {
        const { renderContent } = this.props;
        const displayContent = this.getDisplayContent();
        const styles = createTruncatedContentStyles(this.props.theme, this.props);

        if (renderContent) {
            return renderContent(displayContent);
        }

        return (
            <div 
                className={css(
                    styles.content,
                    this.shouldTruncate() && !this.state.isExpanded && (
                        this.props.truncateByLines ? styles.lineClamp : styles.truncated
                    )
                )}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                {displayContent}
            </div>
        );
    };

    /**
     * Renders toggle button
     * @returns {ReactNode | null} Rendered toggle button or null
     */
    private renderToggleButton = (): ReactNode | null => {
        const { 
            showToggleButton, 
            content, 
            maxLength, 
            expandText, 
            collapseText,
            truncateByLines,
            maxLines
        } = this.props;
        const { isExpanded } = this.state;
        const styles = createTruncatedContentStyles(this.props.theme, this.props);

        if (!showToggleButton) return null;

        const shouldShowButton = truncateByLines 
            ? content.split('\n').length > (maxLines || 3)
            : content.length > (maxLength || 150);

        if (!shouldShowButton) return null;

        return (
            <button
                className={css(
                    styles.toggleButton,
                    isExpanded && styles.toggleButtonExpanded
                )}
                onClick={this.handleToggle}
                type="button"
                aria-expanded={isExpanded}
                aria-label={isExpanded ? 'Collapse content' : 'Expand content'}
            >
                {isExpanded ? (collapseText || 'Show less') : (expandText || 'Show more')}
            </button>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const styles = createTruncatedContentStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                {this.renderContent()}
                {this.renderToggleButton()}
            </div>
        );
    }
}

export default TruncatedContent;
