/**
 * Modal RSD Implementation
 *
 * RSD version of the Modal component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Modal for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseModalProps } from './interfaces/IModal.base';
import type { IInteractiveModalProps } from './interfaces/IModal.interactive';
import { createRsdStyles, createRsdDynamicStyles } from './Modal.rsd.styles';

/**
 * RSD Modal Component Props - Same as unified for compatibility
 * Combines Base + Interactive features for RSD platform
 */
export interface IModalProps extends
    IBaseModalProps,
    IInteractiveModalProps {
    // Inherits ALL functionality from base interfaces
    // Additional RSD-specific props
    open?: boolean;
    onClose?: () => void;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'default' | 'fullscreen' | 'drawer' | 'popover' | 'tooltip';
    centered?: boolean;
    scrollable?: boolean;
    closable?: boolean;
    maskClosable?: boolean;
    keyboard?: boolean;
    zIndex?: number;
    width?: string | number;
    height?: string | number;
    style?: any;
    className?: string;
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    footer?: React.ReactNode;
    children?: React.ReactNode;
    closeIcon?: React.ReactNode;
    loading?: boolean;
    disabled?: boolean;
}

/**
 * RSD Modal Component State
 */
export interface IModalState extends IBaseComponentState {
    /** Whether modal is currently hovered */
    isHovered?: boolean;

    /** Whether modal is currently active (pressed) */
    isActive?: boolean;

    /** Whether modal was recently clicked */
    isClicked?: boolean;

    /** Whether modal is currently opening */
    isOpening?: boolean;

    /** Whether modal is currently closing */
    isClosing?: boolean;
}

/**
 * RSD Modal Component
 * 
 * Multiplatform modal component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Modal extends BaseClassComponent<IModalProps, IModalState> {
    static displayName = 'Modal';

    // RSD styles created at module level for static analysis
    private styles = createRsdStyles();
    private dynamicStyles = createRsdDynamicStyles();

    protected getInitialState(): Partial<IModalState> {
        return {
            isHovered: false,
            isActive: false,
            isClicked: false,
            isOpening: false,
            isClosing: false,
        };
    }

    public componentDidMount(): void {
        super.componentDidMount?.();
        this.handleModalStateChange();
    }

    public componentDidUpdate(prevProps: IModalProps): void {
        super.componentDidUpdate?.(prevProps);

        if (prevProps.open !== this.props.open) {
            this.handleModalStateChange();
        }
    }

    /**
     * Handle modal state changes
     */
    private handleModalStateChange(): void {
        const { open } = this.props;

        if (open) {
            this.setState({ isOpening: true, isClosing: false });
            // Add keyboard event listener
            if (this.props.keyboard !== false) {
                document.addEventListener('keydown', this.handleEscapeKey);
            }
        } else {
            this.setState({ isClosing: true, isOpening: false });
            // Remove keyboard event listener
            document.removeEventListener('keydown', this.handleEscapeKey);
        }
    }

    /**
     * Handle escape key press
     */
    private handleEscapeKey = (event: KeyboardEvent): void => {
        if (event.key === 'Escape' && this.props.onClose) {
            this.props.onClose();
        }
    };

    /**
     * Handle overlay click
     */
    private handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        if (event.target === event.currentTarget && this.props.maskClosable !== false && this.props.onClose) {
            this.props.onClose();
        }
    };

    /**
     * Handle close button click
     */
    private handleCloseClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
        event.stopPropagation();
        if (this.props.onClose) {
            this.props.onClose();
        }
    };

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: true });

        if (this.props.onMouseEnter) {
            this.props.onMouseEnter(event);
        }
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: false, isActive: false });

        if (this.props.onMouseLeave) {
            this.props.onMouseLeave(event);
        }
    };

    /**
     * Handle mouse down
     */
    private handleMouseDown = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isActive: true });
    };

    /**
     * Handle mouse up
     */
    private handleMouseUp = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isActive: false });
    };

    /**
     * Handle click
     */
    private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isClicked: true });

        // Reset clicked state after animation
        setTimeout(() => {
            this.setState({ isClicked: false });
        }, 200);

        if (this.props.onClick) {
            this.props.onClick(event);
        }
    };

    /**
     * Get modal overlay styles
     */
    private getOverlayStyles(): any {
        const { zIndex } = this.props;
        const { isClosing } = this.state;

        const styles = [this.styles.overlay];

        if (zIndex) {
            styles.push(this.dynamicStyles.withZIndex(zIndex));
        }

        if (isClosing) {
            styles.push(this.styles.fadeOut);
        } else {
            styles.push(this.styles.fadeIn);
        }

        return styles;
    }

    /**
     * Get modal container styles
     */
    private getModalStyles(): any {
        const { 
            variant = 'default', 
            size = 'md', 
            centered, 
            scrollable,
            width,
            height,
            style,
            loading,
            disabled
        } = this.props;

        const { isOpening, isClosing } = this.state;

        const styles = [
            this.styles.base,
            this.styles[variant],
            this.styles[size],
        ];

        // Apply positioning
        if (centered) {
            styles.push(this.styles.centered);
        }

        // Apply scrollable
        if (scrollable) {
            styles.push(this.styles.scrollable);
        }

        // Apply animation states
        if (isClosing) {
            styles.push(this.styles.closing);
        } else if (isOpening) {
            styles.push(this.styles.open);
        }

        // Apply state styles
        if (loading) {
            styles.push(this.styles.loading);
        }

        if (disabled) {
            styles.push(this.styles.disabled);
        }

        // Apply dynamic styles
        if (width) {
            styles.push(this.dynamicStyles.withWidth(width));
        }

        if (height) {
            styles.push(this.dynamicStyles.withHeight(height));
        }

        // Apply custom styles
        if (style) {
            styles.push(style);
        }

        return styles;
    }

    /**
     * Render close button
     */
    private renderCloseButton(): React.ReactNode {
        const { closable, closeIcon } = this.props;

        if (closable === false) return null;

        return (
            <button
                style={this.styles.closeButton}
                onClick={this.handleCloseClick}
                aria-label="Close modal"
            >
                {closeIcon || '×'}
            </button>
        );
    }

    /**
     * Render header
     */
    private renderHeader(): React.ReactNode {
        const { title, subtitle, closable } = this.props;

        if (!title && !subtitle) return null;

        return (
            <div style={this.styles.header}>
                <div>
                    {title && (
                        <h3 style={this.styles.title}>
                            {title}
                        </h3>
                    )}
                    {subtitle && (
                        <p style={this.styles.subtitle}>
                            {subtitle}
                        </p>
                    )}
                </div>
                {(closable !== false) && this.renderCloseButton()}
            </div>
        );
    }

    /**
     * Render footer
     */
    private renderFooter(): React.ReactNode {
        const { footer } = this.props;

        if (!footer) return null;

        return (
            <div style={this.styles.footer}>
                {footer}
            </div>
        );
    }

    /**
     * Render modal content
     */
    protected renderContent(): React.ReactNode {
        const {
            open,
            children,
            footer,
            title,
            subtitle,
            closable,
            closeIcon,
            loading,
            disabled,
            className,
            // Event handlers are handled separately
            onClose,
            onClick,
            onMouseEnter,
            onMouseLeave,
            // Style props are handled separately
            variant,
            size,
            centered,
            scrollable,
            maskClosable,
            keyboard,
            zIndex,
            width,
            height,
            style,
            ...restProps
        } = this.props;

        if (!open) return null;

        return (
            <div
                style={this.getOverlayStyles()}
                onClick={this.handleOverlayClick}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onMouseDown={this.handleMouseDown}
                onMouseUp={this.handleMouseUp}
                className={className}
                {...restProps}
            >
                <div
                    style={this.getModalStyles()}
                    onClick={this.handleClick}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={title ? 'modal-title' : undefined}
                    aria-describedby={subtitle ? 'modal-subtitle' : undefined}
                >
                    {/* Header */}
                    {this.renderHeader()}

                    {/* Content */}
                    {children && (
                        <div style={this.styles.content}>
                            {children}
                        </div>
                    )}

                    {/* Footer */}
                    {this.renderFooter()}
                </div>
            </div>
        );
    }
}
