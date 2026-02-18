/** @jsxImportSource @emotion/react */
import { PureComponent, ReactNode } from 'react';
import { IDrawerProps } from './interfaces';
import {
  drawerOverlayStyles,
  drawerContainerStyles,
  drawerHeaderStyles,
  drawerTitleStyles,
  drawerCloseButtonStyles,
  drawerBodyStyles,
  drawerFooterStyles,
  drawerAnimationStyles
} from './styles';

/**
 * Drawer Component
 * 
 * Enterprise-grade drawer component with slide-out panels, positioning,
 * and accessibility features. Follows decoupled architecture with clean
 * separation of interfaces, styles, and component logic.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Drawer extends PureComponent<IDrawerProps> {
  /**
   * Handle overlay click
   */
  private handleOverlayClick = (event: React.MouseEvent) => {
    const { closeOnOverlayClick, onClose } = this.props;

    if (closeOnOverlayClick && onClose) {
      // Only close if clicking directly on overlay, not on content
      if (event.target === event.currentTarget) {
        onClose();
      }
    }
  };

  /**
   * Handle escape key press
   */
  private handleKeyDown = (event: KeyboardEvent) => {
    const { closeOnEsc, onClose } = this.props;

    if (event.key === 'Escape' && closeOnEsc && onClose) {
      onClose();
    }
  };

  /**
   * Handle close button click
   */
  private handleCloseClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    const { onClose } = this.props;

    if (onClose) {
      onClose();
    }
  };

  override componentDidMount() {
    const { keyboard, preventBodyScroll, open } = this.props;

    // Add keyboard listener
    if (keyboard) {
      document.addEventListener('keydown', this.handleKeyDown);
    }

    // Prevent body scroll
    if (preventBodyScroll && open) {
      document.body.style.overflow = 'hidden';
    }
  }

  override componentDidUpdate(prevProps: IDrawerProps) {
    const { preventBodyScroll, open } = this.props;

    // Handle body scroll prevention
    if (preventBodyScroll) {
      if (open && !prevProps.open) {
        document.body.style.overflow = 'hidden';
      } else if (!open && prevProps.open) {
        document.body.style.overflow = '';
      }
    }
  }

  override componentWillUnmount() {
    // Remove keyboard listener
    document.removeEventListener('keydown', this.handleKeyDown);

    // Restore body scroll
    if (this.props.preventBodyScroll) {
      document.body.style.overflow = '';
    }
  }

  /**
   * Render drawer header
   */
  private renderHeader = (theme: any) => {
    const { title, closable, header, headerClassName } = this.props;

    if (!title && !header && !closable) {
      return null;
    }

    return (
      <div css={drawerHeaderStyles(theme)} className={headerClassName}>
        {title && (
          <h3 css={drawerTitleStyles(theme)}>
            {title}
          </h3>
        )}

        {header}

        {closable && (
          <button
            css={drawerCloseButtonStyles(theme)}
            onClick={this.handleCloseClick}
            aria-label="Close drawer"
          >
            ×
          </button>
        )}
      </div>
    );
  };

  /**
   * Render drawer footer
   */
  private renderFooter = (theme: any) => {
    const { footer, footerClassName } = this.props;

    if (!footer) {
      return null;
    }

    return (
      <div css={drawerFooterStyles(theme)} className={footerClassName}>
        {footer}
      </div>
    );
  };

  /**
   * Render drawer content
   */
  private renderContent = (theme: any) => {
    const { children, bodyClassName } = this.props;

    return (
      <div css={drawerBodyStyles(theme)} className={bodyClassName}>
        {children}
      </div>
    );
  };

  public override render(): ReactNode {
    const theme = undefined; // Theme will be passed through CSS prop context
    const {
      open,
      position = 'right',
      size = 'medium',
      showOverlay = true,
      closeOnOverlayClick = true,
      className,
      drawerClassName,
      overlayClassName,
      style,
      zIndex
    } = this.props;

    if (!open) {
      return null;
    }

    return (
      <div
        css={drawerOverlayStyles(theme)}
        className={overlayClassName}
        onClick={closeOnOverlayClick ? this.handleOverlayClick : undefined}
        style={{ zIndex: zIndex || 999 }}
      >
        <div
          css={[
            drawerContainerStyles(theme, position, size),
            drawerAnimationStyles(position, true)
          ]}
          className={`${drawerClassName} ${className || ''}`}
          style={style}
          role="dialog"
          aria-modal="true"
          aria-labelledby={this.props.title ? 'drawer-title' : undefined}
        >
          {this.renderHeader(theme)}
          {this.renderContent(theme)}
          {this.renderFooter(theme)}
        </div>
      </div>
    );
  }
}

export default Drawer;
