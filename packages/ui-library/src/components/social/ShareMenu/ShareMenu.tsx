import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for ShareMenu component
 */
interface ShareMenuProps {
    /** Theme tokens for styling */
    theme: ThemeTokens;
    /** Additional CSS class name */
    className?: string;
    /** Whether the menu is disabled */
    disabled?: boolean;
    /** Test ID for testing */
    testId?: string;
    /** Handler for share action */
    handleShareClick?: () => void;
    /** Handler for repost action */
    handleRepostClick?: () => void;
    /** Handler for document share action */
    handleDocumentClick?: () => void;
    /** Handler for outside share action */
    handleOutsideClick?: () => void;
}

/**
 * State for ShareMenu component
 */
interface ShareMenuState {
    /** Whether the dropdown menu is visible */
    isVisible: boolean;
}

/**
 * Creates styles for ShareMenu component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ShareMenuProps} props - Component props
 * @returns {Object} Style object for the component
 */
const createShareMenuStyles = (theme: ThemeTokens, props: ShareMenuProps) => {
    const { disabled } = props;
    
    return {
        container: css`
            position: relative;
            display: inline-block;
        `,
        menuItem: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border: none;
            background: transparent;
            color: ${theme.colors.text.primary};
            cursor: ${disabled ? 'not-allowed' : 'pointer'};
            opacity: ${disabled ? 0.6 : 1};
            font-size: ${theme.typography.fontSize.md};
            font-family: ${theme.typography.fontFamily.primary};
            border-radius: ${theme.borderRadius.md};
            transition: all 0.2s ease;

            &:hover {
                background: ${disabled ? 'transparent' : theme.colors.background.hover};
            }

            &:focus {
                outline: 2px solid ${theme.colors.primary};
                outline-offset: 2px;
            }
        `,
        menu: css`
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.primary};
            border-radius: ${theme.borderRadius.md};
            box-shadow: ${theme.shadows.md};
            z-index: 1000;
            min-width: 200px;
            padding: ${theme.spacing.xs};
        `,
        icon: css`
            font-size: ${theme.typography.fontSize.md};
            display: flex;
            align-items: center;
            justify-content: center;
        `
    };
};

/**
 * ShareMenu component
 * 
 * A dropdown menu component that provides sharing options including
 * share, repost, document share, and external share actions.
 * 
 * @extends PureComponent
 */
class ShareMenu extends PureComponent<ShareMenuProps, ShareMenuState> {
    constructor(props: ShareMenuProps) {
        super(props);
        
        this.state = {
            isVisible: false
        };
    }

    /**
     * Validates component props
     * @private
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('ShareMenu: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Component lifecycle: Validate props on mount
     */
    componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Component lifecycle: Validate props on update
     */
    componentDidUpdate(): void {
        this.validateProps();
    }

    /**
     * Handles share button click
     * @private
     */
    private handleShareClick = (): void => {
        const { handleShareClick } = this.props;

        if (handleShareClick) {
            handleShareClick();
            this.toggleVisibility();
        }
    };

    /**
     * Handles repost button click
     * @private
     */
    private handleRepostClick = (): void => {
        const { handleRepostClick } = this.props;

        if (handleRepostClick) {
            handleRepostClick();
            this.toggleVisibility();
        }
    };

    /**
     * Handles document share button click
     * @private
     */
    private handleDocumentClick = (): void => {
        const { handleDocumentClick } = this.props;

        if (handleDocumentClick) {
            handleDocumentClick();
            this.toggleVisibility();
        }
    };

    /**
     * Handles outside share button click
     * @private
     */
    private handleOutsideClick = (): void => {
        const { handleOutsideClick } = this.props;

        if (handleOutsideClick) {
            handleOutsideClick();
            this.toggleVisibility();
        }
    };

    /**
     * Toggles menu visibility
     * @private
     */
    private toggleVisibility = (): void => {
        this.setState(prevState => ({
            isVisible: !prevState.isVisible
        }));
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const {
            disabled,
            className,
            testId
        } = this.props;
        const { isVisible } = this.state;
        const styles = createShareMenuStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                <button
                    className={styles.menuItem}
                    onClick={this.toggleVisibility}
                    disabled={disabled}
                    type="button"
                    aria-label="Share"
                >
                    {/* Share icon - would use proper icon component here */}
                    <span className={styles.icon}>📤</span>
                    Share
                </button>

                {isVisible && (
                    <div className={styles.menu}>
                        <button
                            className={styles.menuItem}
                            onClick={this.handleShareClick}
                            disabled={disabled}
                            type="button"
                            aria-label="Share"
                        >
                            {/* Share icon - would use proper icon component here */}
                            <span className={styles.icon}>📤</span>
                            Share
                        </button>

                        <button
                            className={styles.menuItem}
                            onClick={this.handleRepostClick}
                            disabled={disabled}
                            type="button"
                            aria-label="Repost"
                        >
                            {/* Repost icon - would use proper icon component here */}
                            <span className={styles.icon}>🔄</span>
                            Repost
                        </button>

                        <button
                            className={styles.menuItem}
                            onClick={this.handleDocumentClick}
                            disabled={disabled}
                            type="button"
                            aria-label="Share to document"
                        >
                            {/* Document icon - would use proper icon component here */}
                            <span className={styles.icon}>📄</span>
                            Document
                        </button>

                        <button
                            className={styles.menuItem}
                            onClick={this.handleOutsideClick}
                            disabled={disabled}
                            type="button"
                            aria-label="Share outside platform"
                        >
                            {/* External link icon - would use proper icon component here */}
                            <span className={styles.icon}>🔗</span>
                            Share outside
                        </button>
                    </div>
                )}
            </div>
        );
    }
}

export default ShareMenu;
