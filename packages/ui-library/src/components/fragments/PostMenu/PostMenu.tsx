import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IPostMenuProps, IPostMenuState } from './interfaces/PostMenu';
import { PiDotsThreeVertical } from "react-icons/pi";

/**
 * PostMenu Service - Handles post menu data management and operations
 */
class PostMenuService {
    /**
     * Handle menu toggle
     */
    handleMenuToggle(currentOpen: boolean, onToggle?: (open: boolean) => void): boolean {
        const newOpen = !currentOpen;
        if (onToggle) {
            onToggle(newOpen);
        }
        return newOpen;
    }

    /**
     * Handle menu item click with menu close
     */
    handleMenuItemClick(handler?: () => void, onToggle?: (open: boolean) => void): void {
        if (onToggle) {
            onToggle(false);
        }
        if (handler) {
            handler();
        }
    }

    /**
     * Handle delete post action
     */
    handleDeleteAction(handleDeletePost?: () => void, onToggle?: (open: boolean) => void): void {
        if (handleDeletePost) {
            this.handleMenuItemClick(handleDeletePost, onToggle);
        }
    }

    /**
     * Handle edit post action
     */
    handleEditAction(toggleEditForm?: () => void, onToggle?: (open: boolean) => void): void {
        if (toggleEditForm) {
            this.handleMenuItemClick(toggleEditForm, onToggle);
        }
    }

    /**
     * Handle save post action
     */
    handleSaveAction(handleSavePost?: () => void, onToggle?: (open: boolean) => void): void {
        if (handleSavePost) {
            this.handleMenuItemClick(handleSavePost, onToggle);
        }
    }

    /**
     * Handle report post action
     */
    handleReportAction(handleReportPost?: () => void, onToggle?: (open: boolean) => void): void {
        if (handleReportPost) {
            this.handleMenuItemClick(handleReportPost, onToggle);
        } else {
            console.log('Report post functionality not yet implemented');
            if (onToggle) {
                onToggle(false);
            }
        }
    }

    /**
     * Validate post ID
     */
    validatePostId(postId: string | number): boolean {
        return postId !== null && postId !== undefined;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('PostMenu error:', error);
    }
}

/**
 * PostMenu Component - Class-based implementation
 * 
 * This component renders a menu for interacting with a post. It provides options to edit,
 * delete, save, or report the post based on its state (mutable or repost). The available
 * actions are conditionally displayed depending on the provided props.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPostMenuProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostMenu component.
 */
class PostMenu extends BaseClassComponent<IPostMenuProps, IPostMenuState> {
    private postMenuService: PostMenuService;
    private menuRef: React.RefObject<HTMLDivElement | null>;

    constructor(props: IPostMenuProps) {
        super(props);

        this.postMenuService = new PostMenuService();
        this.menuRef = React.createRef<HTMLDivElement>();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            menuOpen: props.isOpen || false
        };
    };

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.setupClickOutsideListener();
    }

    override componentDidUpdate(prevProps: IPostMenuProps): void {
        if (prevProps.isOpen !== this.props.isOpen) {
            this.setState({ menuOpen: this.props.isOpen || false });
            this.setupClickOutsideListener();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.removeClickOutsideListener();
    }

    /**
     * Setup click outside listener
     */
    private setupClickOutsideListener = (): void => {
        this.removeClickOutsideListener();

        if (this.state.menuOpen) {
            document.addEventListener('mousedown', this.handleClickOutside);
        }
    };

    /**
     * Remove click outside listener
     */
    private removeClickOutsideListener = (): void => {
        document.removeEventListener('mousedown', this.handleClickOutside);
    };

    /**
     * Handle click outside menu
     */
    private handleClickOutside = (e: MouseEvent): void => {
        const target = e.target as HTMLElement;
        if (this.state.menuOpen && this.menuRef.current && !this.menuRef.current.contains(target)) {
            this.setState({ menuOpen: false });
            if (this.props.onToggle) {
                this.props.onToggle(false);
            }
        }
    };

    /**
     * Handle menu toggle
     */
    private handleMenuToggle = (): void => {
        const newOpen = this.postMenuService.handleMenuToggle(this.state.menuOpen, this.props.onToggle);
        this.setState({ menuOpen: newOpen });
    };

    /**
     * Handle delete post action
     */
    private handleDeleteAction = (): void => {
        this.postMenuService.handleDeleteAction(this.props.handleDeletePost, this.props.onToggle);
        this.setState({ menuOpen: false });
    };

    /**
     * Handle edit post action
     */
    private handleEditAction = (): void => {
        this.postMenuService.handleEditAction(this.props.toggleEditForm, this.props.onToggle);
        this.setState({ menuOpen: false });
    };

    /**
     * Handle save post action
     */
    private handleSaveAction = (): void => {
        this.postMenuService.handleSaveAction(this.props.handleSavePost, this.props.onToggle);
        this.setState({ menuOpen: false });
    };

    /**
     * Handle report post action
     */
    private handleReportAction = (): void => {
        this.postMenuService.handleReportAction(this.props.handleReportPost, this.props.onToggle);
        this.setState({ menuOpen: false });
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="post-menu-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            isMutable = false,
            isRepost = false,
            className,
            testId
        } = this.props;
        const { menuOpen } = this.state;

        return (
            <div
                ref={this.menuRef}
                className={`post-menu ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                <button
                    className="menu-trigger"
                    onClick={this.handleMenuToggle}
                    aria-label="Post options menu"
                    aria-expanded={menuOpen}
                >
                    <PiDotsThreeVertical />
                </button>

                {menuOpen && (
                    <div className="menu-dropdown">
                        {/* Edit option - only for mutable posts that aren't reposts */}
                        {isMutable && !isRepost && (
                            <button
                                className="menu-item edit"
                                onClick={this.handleEditAction}
                            >
                                Edit
                            </button>
                        )}

                        {/* Delete option - only for mutable posts */}
                        {isMutable && (
                            <button
                                className="menu-item delete"
                                onClick={this.handleDeleteAction}
                            >
                                Delete
                            </button>
                        )}

                        {/* Save option - only for non-mutable posts */}
                        {!isMutable && (
                            <button
                                className="menu-item save"
                                onClick={this.handleSaveAction}
                            >
                                Save
                            </button>
                        )}

                        {/* Report option - only for non-mutable posts */}
                        {!isMutable && (
                            <button
                                className="menu-item report"
                                onClick={this.handleReportAction}
                            >
                                Report
                            </button>
                        )}
                    </div>
                )}
            </div>
        );
    }
}

export default PostMenu;
