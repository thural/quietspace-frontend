import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for InteractionActions component
 */
export interface IInteractionActionsProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Whether user has commented */
    hasCommented?: boolean;
    
    /** Comment form toggle handler */
    toggleCommentForm?: () => void;
    
    /** Share form toggle handler */
    toggleShareForm?: () => void;
    
    /** Repost form toggle handler */
    toggleRepostForm?: () => void;
    
    /** Layout direction */
    layout?: 'horizontal' | 'vertical';
    
    /** Spacing between actions */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    
    /** Show comment action */
    showComment?: boolean;
    
    /** Show share action */
    showShare?: boolean;
    
    /** Show repost action */
    showRepost?: boolean;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom comment component */
    CommentComponent?: React.ComponentType<{
        hasCommented?: boolean;
        toggleForm?: () => void;
    }>;
    
    /** Custom share component */
    ShareComponent?: React.ComponentType<{
        handleShareClick?: () => void;
        handleRepostClick?: () => void;
    }>;
}

/**
 * State for InteractionActions component
 */
interface IInteractionActionsState {
    isHovered: boolean;
}

/**
 * Creates styles for InteractionActions component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IInteractionActionsProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createInteractionActionsStyles = (theme: ThemeTokens, props: IInteractionActionsProps): { [key: string]: string } => {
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
        `,
        
        actionButton: css`
            background: transparent;
            color: ${theme.colors.text.secondary};
            border: none;
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.sm};
            cursor: pointer;
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.medium};
            transition: all 0.2s ease-in-out;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            
            &:hover {
                color: ${theme.colors.brand[500]};
                background: ${theme.colors.brand[50]};
            }
            
            &:active {
                transform: translateY(-1px);
            }
        `,
        
        activeButton: css`
            color: ${theme.colors.brand[500]};
            background: ${theme.colors.brand[100]};
        `
    };
};

/**
 * InteractionActions Component - Enterprise Class-Based Implementation
 * 
 * InteractionActions component for post interaction buttons with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class InteractionActions extends PureComponent<IInteractionActionsProps, IInteractionActionsState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractionActionsProps> = {
        layout: 'horizontal',
        spacing: 'md',
        showComment: true,
        showShare: true,
        showRepost: true,
        className: '',
        testId: 'interaction-actions'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractionActionsProps} props - Component props
     */
    constructor(props: IInteractionActionsProps) {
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
            throw new Error('InteractionActions: theme prop is required for enterprise consistency');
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
     * Renders comment action
     * @returns {ReactNode} Comment action component
     */
    private renderCommentAction = (): ReactNode => {
        const { hasCommented, toggleCommentForm, CommentComponent, showComment } = this.props;

        if (!showComment) return null;

        if (CommentComponent) {
            return (
                <CommentComponent 
                    hasCommented={hasCommented} 
                    toggleForm={toggleCommentForm} 
                />
            );
        }

        const styles = createInteractionActionsStyles(this.props.theme, this.props);

        return (
            <button
                onClick={toggleCommentForm}
                disabled={!toggleCommentForm}
                className={css(styles.actionButton, hasCommented && styles.activeButton)}
                type="button"
            >
                <span>{hasCommented ? '💬' : '🗨️'}</span>
                <span>{hasCommented ? 'Commented' : 'Comment'}</span>
            </button>
        );
    };

    /**
     * Renders share action
     * @returns {ReactNode} Share action component
     */
    private renderShareAction = (): ReactNode => {
        const { toggleShareForm, toggleRepostForm, ShareComponent, showShare, showRepost } = this.props;

        if (!showShare && !showRepost) return null;

        if (ShareComponent) {
            return (
                <ShareComponent 
                    handleShareClick={toggleShareForm}
                    handleRepostClick={toggleRepostForm}
                />
            );
        }

        const styles = createInteractionActionsStyles(this.props.theme, this.props);

        return (
            <div style={{ display: 'flex', gap: this.props.theme.spacing.xs }}>
                {showShare && (
                    <button
                        onClick={toggleShareForm}
                        disabled={!toggleShareForm}
                        className={styles.actionButton}
                        type="button"
                    >
                        <span>🔗</span>
                        <span>Share</span>
                    </button>
                )}
                
                {showRepost && (
                    <button
                        onClick={toggleRepostForm}
                        disabled={!toggleRepostForm}
                        className={styles.actionButton}
                        type="button"
                    >
                        <span>🔄</span>
                        <span>Repost</span>
                    </button>
                )}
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
        const styles = createInteractionActionsStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                {this.renderCommentAction()}
                {this.renderShareAction()}
            </div>
        );
    }
}

export default InteractionActions;
