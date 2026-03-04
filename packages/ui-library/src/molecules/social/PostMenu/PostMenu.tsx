/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for PostMenu component
 */
export interface IPostMenuProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Post ID */
    postId: string;
    
    /** Click handler for delete post */
    handleDeletePost?: () => void;
    
    /** Click handler for toggle edit form */
    toggleEditForm?: () => void;
    
    /** Click handler for save post */
    handleSavePost?: () => void;
    
    /** Click handler for report post */
    handleReportPost?: () => void;
    
    /** Whether post is mutable (can be edited/deleted) */
    isMutable?: boolean;
    
    /** Whether post is a repost */
    isRepost?: boolean;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom menu icon */
    menuIcon?: ReactNode;
    
    /** Menu items configuration */
    menuItems?: Array<{
        id: string;
        label: string;
        icon?: ReactNode;
        onClick: () => void;
        variant?: 'default' | 'danger' | 'primary';
        disabled?: boolean;
    }>;
}

/**
 * State for PostMenu component
 */
interface IPostMenuState {
    isOpen: boolean;
    isHovered: boolean;
}

/**
 * Creates styles for PostMenu component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPostMenuProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createPostMenuStyles = (theme: ThemeTokens, props: IPostMenuProps): { [key: string]: string } => {
    return {
        container: css`
            position: relative;
            display: inline-block;
        `,
        
        menuButton: css`
            background: none;
            border: none;
            color: ${theme.colors.text.secondary};
            font-size: ${theme.typography.fontSize.lg};
            cursor: pointer;
            padding: ${theme.spacing.sm};
            border-radius: ${theme.radius.md};
            transition: all 0.2s ease-in-out;
            display: flex;
            align-items: center;
            justify-content: center;
            
            &:hover {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
            }
            
            &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
        `,
        
        dropdown: css`
            position: absolute;
            top: 100%;
            right: 0;
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            min-width: 180px;
            opacity: 0;
            visibility: hidden;
            transform: translateY(-8px);
            transition: all 0.2s ease-in-out;
        `,
        
        dropdownOpen: css`
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        `,
        
        menuItem: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border: none;
            background: transparent;
            color: ${theme.colors.text.primary};
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            width: 100%;
            text-align: left;
            
            &:hover {
                background: ${theme.colors.background.secondary};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: -2px;
            }
            
            &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
        `,
        
        menuItemDanger: css`
            color: ${theme.colors.semantic.error};
            
            &:hover {
                background: ${theme.colors.semantic.error}10;
            }
        `,
        
        menuItemPrimary: css`
            color: ${theme.colors.brand[500]};
            
            &:hover {
                background: ${theme.colors.brand[500]}10;
            }
        `,
        
        menuItemIcon: css`
            font-size: ${theme.typography.fontSize.base};
            opacity: 0.7;
        `,
        
        separator: css`
            height: 1px;
            background: ${theme.colors.border.light};
            margin: ${theme.spacing.xs} 0;
        `
    };
};

/**
 * PostMenu Component - Enterprise Class-Based Implementation
 * 
 * PostMenu component for post interaction menu with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class PostMenu extends PureComponent<IPostMenuProps, IPostMenuState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IPostMenuProps> = {
        isMutable: false,
        isRepost: false,
        className: '',
        testId: 'post-menu',
        menuIcon: '⋮'
    };

    /**
     * Constructor with proper initialization
     * @param {IPostMenuProps} props - Component props
     */
    constructor(props: IPostMenuProps) {
        super(props);

        this.state = {
            isOpen: false,
            isHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleMenuToggle = this.handleMenuToggle.bind(this);
        this.handleMenuClose = this.handleMenuClose.bind(this);
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
        this.handleEdit = this.handleEdit.bind(this);
        this.handleDelete = this.handleDelete.bind(this);
        this.handleSave = this.handleSave.bind(this);
        this.handleReport = this.handleReport.bind(this);
        this.handleOutsideClick = this.handleOutsideClick.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, postId } = this.props;

        if (!theme) {
            throw new Error('PostMenu: theme prop is required for enterprise consistency');
        }

        if (!postId) {
            throw new Error('PostMenu: postId prop is required');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
        document.addEventListener('click', this.handleOutsideClick);
    }

    /**
     * Component will unmount lifecycle
     */
    public componentWillUnmount(): void {
        document.removeEventListener('click', this.handleOutsideClick);
    }

    /**
     * Handles menu toggle
     */
    private handleMenuToggle = (): void => {
        this.setState(prevState => ({
            isOpen: !prevState.isOpen
        }));
    };

    /**
     * Handles menu close
     */
    private handleMenuClose = (): void => {
        this.setState({ isOpen: false });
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
     * Handles edit action
     */
    private handleEdit = (): void => {
        const { toggleEditForm } = this.props;

        if (toggleEditForm) {
            toggleEditForm();
        }
        this.handleMenuClose();
    };

    /**
     * Handles delete action
     */
    private handleDelete = (): void => {
        const { handleDeletePost } = this.props;

        if (handleDeletePost) {
            handleDeletePost();
        }
        this.handleMenuClose();
    };

    /**
     * Handles save action
     */
    private handleSave = (): void => {
        const { handleSavePost } = this.props;

        if (handleSavePost) {
            handleSavePost();
        }
        this.handleMenuClose();
    };

    /**
     * Handles report action
     */
    private handleReport = (): void => {
        const { handleReportPost } = this.props;

        if (handleReportPost) {
            handleReportPost();
        } else {
            console.log('Report post functionality not yet implemented');
        }
        this.handleMenuClose();
    };

    /**
     * Handles outside click to close menu
     */
    private handleOutsideClick = (event: MouseEvent): void => {
        const target = event.target as Element;
        if (!target.closest('.post-menu-container')) {
            this.handleMenuClose();
        }
    };

    /**
     * Gets menu items based on props
     * @returns {Array} Menu items configuration
     */
    private getMenuItems = (): Array<{
        id: string;
        label: string;
        icon?: ReactNode;
        onClick: () => void;
        variant?: 'default' | 'danger' | 'primary';
        disabled?: boolean;
    }> => {
        const { isMutable, isRepost, menuItems } = this.props;

        if (menuItems) {
            return menuItems;
        }

        const items = [];

        // Edit post (only for mutable, non-repost posts)
        if (isMutable && !isRepost) {
            items.push({
                id: 'edit',
                label: 'Edit',
                icon: '✏️',
                onClick: this.handleEdit,
                variant: 'default'
            });
        }

        // Delete post (only for mutable posts)
        if (isMutable) {
            items.push({
                id: 'delete',
                label: 'Delete',
                icon: '🗑️',
                onClick: this.handleDelete,
                variant: 'danger'
            });
        }

        // Save post (only for non-mutable posts)
        if (!isMutable) {
            items.push({
                id: 'save',
                label: 'Save',
                icon: '📌',
                onClick: this.handleSave,
                variant: 'primary'
            });

            items.push({
                id: 'report',
                label: 'Report',
                icon: '🚩',
                onClick: this.handleReport,
                variant: 'default'
            });
        }

        return items;
    };

    /**
     * Renders menu items
     * @returns {ReactNode} Rendered menu items
     */
    private renderMenuItems = (): ReactNode => {
        const items = this.getMenuItems();
        const styles = createPostMenuStyles(this.props.theme, this.props);

        return items.map((item, index) => (
            <React.Fragment key={item.id}>
                <button
                    className={css(
                        styles.menuItem,
                        item.variant === 'danger' && styles.menuItemDanger,
                        item.variant === 'primary' && styles.menuItemPrimary
                    )}
                    onClick={item.onClick}
                    disabled={item.disabled}
                    type="button"
                >
                    {item.icon && (
                        <span className={styles.menuItemIcon}>{item.icon}</span>
                    )}
                    {item.label}
                </button>
                
                {index < items.length - 1 && (
                    <div className={styles.separator} />
                )}
            </React.Fragment>
        ));
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { menuIcon, className, testId } = this.props;
        const { isOpen, isHovered } = this.state;
        const styles = createPostMenuStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, 'post-menu-container', className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                <button
                    className={styles.menuButton}
                    onClick={this.handleMenuToggle}
                    type="button"
                    aria-label="Post menu"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                >
                    {menuIcon}
                </button>
                
                <div className={css(styles.dropdown, isOpen && styles.dropdownOpen)}>
                    {this.renderMenuItems()}
                </div>
            </div>
        );
    }
}

export default PostMenu;
