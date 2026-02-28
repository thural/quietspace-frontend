/**
 * Unified Modal Component - Consolidated Implementation
 * 
 * Consolidates all modal implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - ModalStyled.tsx (components/feedback/ModalStyled) - Pure component implementation
 * - Modal.tsx (organisms/Modal) - BaseClassComponent implementation with enhanced features
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, createRef } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Modal size options
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal position options
 */
export type ModalPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/**
 * Modal animation state
 */
export type ModalAnimationState = 'entering' | 'entered' | 'exiting' | 'exited';

/**
 * Modal action interface
 */
export interface IModalAction {
  /** Action key */
  key: string;
  /** Action label */
  label: string;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Whether action is disabled */
  disabled?: boolean;
  /** Action icon */
  icon?: ReactNode;
  /** Click handler */
  onClick: () => void;
}

/**
 * Enhanced Modal component props interface
 * Consolidated from all implementations
 */
export interface IModalProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Whether modal is open */
  open?: boolean;

  /** Whether modal is open (alias for open) */
  isOpen?: boolean;

  /** Modal title */
  title?: ReactNode;

  /** Modal content */
  children: ReactNode;

  /** Modal footer content */
  footer?: ReactNode;

  /** Modal actions */
  actions?: IModalAction[];

  /** Modal size */
  size?: ModalSize;

  /** Modal position */
  position?: ModalPosition;

  /** Whether to show overlay */
  showOverlay?: boolean;

  /** Whether to show backdrop blur */
  backdropBlur?: boolean | 'sm' | 'md' | 'lg';

  /** Whether to close on overlay click */
  closeOnOverlayClick?: boolean;

  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean;

  /** Whether to close on escape key */
  closeOnEscape?: boolean;

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Whether to prevent body scroll */
  preventBodyScroll?: boolean;

  /** Whether modal is centered */
  centered?: boolean;

  /** Modal z-index */
  zIndex?: number;

  /** Additional overlay class name */
  overlayClassName?: string;

  /** Additional container class name */
  containerClassName?: string;

  /** Ref for component */
  ref?: RefObject<HTMLDivElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Close handler */
  onClose?: () => void;

  /** Focus handlers */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
}

/**
 * Modal component state interface
 */
export interface IModalState {
  /** Animation state */
  animationState: ModalAnimationState;

  /** Whether modal is animating */
  isAnimating: boolean;

  /** Whether component has error */
  hasError: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Modal Component - Forward Ref Wrapper
 */
const UnifiedModal = React.forwardRef<HTMLDivElement, IModalProps>(
  (
    {
      open = false,
      isOpen,
      title,
      children,
      footer,
      actions = [],
      size = 'md',
      position = 'center',
      showOverlay = true,
      backdropBlur = false,
      closeOnOverlayClick = true,
      closeOnOutsideClick = true,
      closeOnEscape = true,
      showCloseButton = true,
      preventBodyScroll = true,
      centered = true,
      zIndex,
      overlayClassName = '',
      containerClassName = '',
      className = '',
      testId = 'modal',
      onClose,
      onFocus,
      onBlur,
      ariaLabel,
      ariaLabelledBy,
      ariaDescribedBy,
      theme,
      ...rest
    },
    ref
  ) => {
    // Normalize open prop (support both open and isOpen)
    const isOpenNormalized = open !== undefined ? open : (isOpen !== undefined ? isOpen : false);

    return (
      <ModalComponent
        ref={ref as any}
        open={isOpenNormalized}
        title={title}
        children={children}
        footer={footer}
        actions={actions}
        size={size as ModalSize}
        position={position as ModalPosition}
        showOverlay={showOverlay}
        backdropBlur={backdropBlur}
        closeOnOverlayClick={closeOnOverlayClick}
        closeOnOutsideClick={closeOnOutsideClick}
        closeOnEscape={closeOnEscape}
        showCloseButton={showCloseButton}
        preventBodyScroll={preventBodyScroll}
        centered={centered}
        zIndex={zIndex}
        overlayClassName={overlayClassName}
        containerClassName={containerClassName}
        className={className}
        testId={testId}
        onClose={onClose}
        onFocus={onFocus}
        onBlur={onBlur}
        ariaLabel={ariaLabel}
        ariaLabelledBy={ariaLabelledBy}
        ariaDescribedBy={ariaDescribedBy}
        theme={theme}
        {...rest}
      />
    );
  }
);

/**
 * Unified Modal Component Class
 * 
 * Enterprise-grade modal component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class ModalComponent extends PureComponent<IModalProps, IModalState> {
  private modalRef = createRef<HTMLDivElement>();
  private escapeKeyHandler = (event: KeyboardEvent): void => this.handleEscapeKey(event);
  private outsideClickHandler = (event: MouseEvent): void => this.handleOutsideClick(event);

  static displayName = 'Modal';

  static defaultProps: Partial<IModalProps> = {
    open: false,
    size: 'md',
    position: 'center',
    showOverlay: true,
    backdropBlur: false,
    closeOnOverlayClick: true,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    showCloseButton: true,
    preventBodyScroll: true,
    centered: true,
    overlayClassName: '',
    containerClassName: '',
    className: '',
    testId: 'modal'
  };

  constructor(props: IModalProps) {
    super(props);

    this.state = {
      animationState: 'exited',
      isAnimating: false,
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  componentDidMount(): void {
    this.validateProps();
    this.addEventListeners();
    this.handleBodyScroll();
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IModalProps): void {
    const { open: prevOpen } = prevProps;
    const { open } = this.props;

    if (open !== prevOpen) {
      if (open) {
        this.handleOpen();
      } else {
        this.handleClose();
      }
    }

    this.handleBodyScroll();
  }

  /**
   * Component will unmount lifecycle
   */
  componentWillUnmount(): void {
    this.removeEventListeners();
    this.restoreBodyScroll();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Modal component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Modal component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ModalSize
   * @param {ModalSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ModalSize): string => {
    const sizeMap: Record<ModalSize, string> = {
      xs: '320px',
      sm: '400px',
      md: '500px',
      lg: '600px',
      xl: '800px',
      full: '95%'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Adds event listeners
   */
  private addEventListeners = (): void => {
    const { closeOnEscape, closeOnOutsideClick } = this.props;

    if (closeOnEscape) {
      document.addEventListener('keydown', this.escapeKeyHandler);
    }

    if (closeOnOutsideClick) {
      document.addEventListener('mousedown', this.outsideClickHandler);
    }
  };

  /**
   * Removes event listeners
   */
  private removeEventListeners = (): void => {
    document.removeEventListener('keydown', this.escapeKeyHandler);
    document.removeEventListener('mousedown', this.outsideClickHandler);
  };

  /**
   * Handles body scroll prevention
   */
  private handleBodyScroll = (): void => {
    const { preventBodyScroll, open } = this.props;

    if (preventBodyScroll) {
      if (open) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  };

  /**
   * Restores body scroll
   */
  private restoreBodyScroll = (): void => {
    document.body.style.overflow = '';
  };

  /**
   * Handles modal open
   */
  private handleOpen = (): void => {
    this.setState({
      animationState: 'entering',
      isAnimating: true
    });

    // Focus management
    setTimeout(() => {
      this.setState({ animationState: 'entered' });
      if (this.modalRef.current) {
        this.modalRef.current.focus();
      }
    }, 50);
  };

  /**
   * Handles modal close
   */
  private handleClose = (): void => {
    const { onClose } = this.props;

    this.setState({
      animationState: 'exiting',
      isAnimating: true
    });

    setTimeout(() => {
      this.setState({ animationState: 'exited' });
      if (onClose) {
        onClose();
      }
    }, 300);
  };

  /**
   * Handles escape key press
   * @param {KeyboardEvent} event - Keyboard event
   */
  private handleEscapeKey = (event: KeyboardEvent): void => {
    const { open, closeOnEscape } = this.props;

    if (event.key === 'Escape' && open && closeOnEscape) {
      event.preventDefault();
      this.handleClose();
    }
  };

  /**
   * Handles outside click
   * @param {MouseEvent} event - Mouse event
   */
  private handleOutsideClick = (event: MouseEvent): void => {
    const { open, closeOnOutsideClick } = this.props;

    if (
      closeOnOutsideClick &&
      open &&
      this.modalRef.current &&
      !this.modalRef.current.contains(event.target as Node)
    ) {
      event.preventDefault();
      this.handleClose();
    }
  };

  /**
   * Handles overlay click
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleOverlayClick = (event: React.MouseEvent): void => {
    const { closeOnOverlayClick } = this.props;

    if (closeOnOverlayClick) {
      // Only close if clicking directly on overlay, not on content
      if (event.target === event.currentTarget) {
        this.handleClose();
      }
    }
  };

  /**
   * Gets overlay styles
   * @returns {string} CSS styles for overlay
   */
  private getOverlayStyles = (): string => {
    const theme = this.getTheme();
    const { showOverlay = true, backdropBlur, zIndex } = this.props;
    const { animationState } = this.state;

    const isVisible = animationState === 'entering' || animationState === 'entered';
    const isAnimating = animationState === 'entering' || animationState === 'exiting';

    const blurMap: Record<string, string> = {
      'true': 'blur(4px)',
      'sm': 'blur(2px)',
      'md': 'blur(4px)',
      'lg': 'blur(8px)',
      'false': 'none'
    };

    return css`
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: ${showOverlay ? theme.colors.background.overlay : 'transparent'};
      backdrop-filter: ${blurMap[String(backdropBlur || false)]};
      display: ${isVisible ? 'flex' : 'none'};
      align-items: center;
      justify-content: center;
      z-index: ${zIndex || 999};
      
      ${isAnimating && css`
        transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        opacity: ${animationState === 'entering' || animationState === 'exiting' ? 0 : 1};
      `}
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        background-color: ${showOverlay ? theme.colors.background.secondary : 'transparent'};
      }
    `;
  };

  /**
   * Gets container styles
   * @returns {string} CSS styles for container
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { size = 'md', position = 'center', centered = true } = this.props;
    const { animationState } = this.state;

    const isVisible = animationState === 'entering' || animationState === 'entered';
    const isAnimating = animationState === 'entering' || animationState === 'exiting';

    const positionMap: Record<string, string> = {
      center: css`align-items: center; justify-content: center;`,
      top: css`align-items: flex-start; justify-content: center; padding-top: 10vh;`,
      bottom: css`align-items: flex-end; justify-content: center; padding-bottom: 10vh;`,
      left: css`align-items: center; justify-content: flex-start; padding-left: 10vw;`,
      right: css`align-items: center; justify-content: flex-end; padding-right: 10vw;`
    };

    return css`
      background-color: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.lg};
      box-shadow: ${theme.shadows.lg};
      max-width: ${this.getSizeValue(size)};
      max-height: 90vh;
      overflow-y: auto;
      ${positionMap[position]}
      ${centered && css`margin: auto;`}
      
      ${isAnimating && css`
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        transform: ${animationState === 'entering' ? 'scale(0.9)' : animationState === 'exiting' ? 'scale(0.95)' : 'scale(1)'};
        opacity: ${animationState === 'entering' || animationState === 'exiting' ? 0 : 1};
      `}
      
      /* Responsive design */
      @media (max-width: 768px) {
        max-width: 95vw;
        margin: ${theme.spacing.md};
      }
    `;
  };

  /**
   * Gets header styles
   * @returns {string} CSS styles for header
   */
  private getHeaderStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${theme.spacing.lg} ${theme.spacing.xl};
      border-bottom: 1px solid ${theme.colors.border.light};
      
      h2 {
        margin: 0;
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
      }
    `;
  };

  /**
   * Gets content styles
   * @returns {string} CSS styles for content
   */
  private getContentStyles = (): string => {
    const theme = this.getTheme();

    return css`
      padding: ${theme.spacing.xl};
      color: ${theme.colors.text.primary};
      line-height: ${theme.typography.lineHeight.normal};
    `;
  };

  /**
   * Gets footer styles
   * @returns {string} CSS styles for footer
   */
  private getFooterStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${theme.spacing.lg} ${theme.spacing.xl};
      border-top: 1px solid ${theme.colors.border.light};
      gap: ${theme.spacing.md};
    `;
  };

  /**
   * Gets action button styles
   * @param {string} variant - Button variant
   * @param {boolean} disabled - Whether button is disabled
   * @returns {string} CSS styles for action button
   */
  private getActionStyles = (variant: string = 'primary', disabled?: boolean): string => {
    const theme = this.getTheme();

    const variantMap: Record<string, string> = {
      primary: css`
        background-color: ${theme.colors.brand[500]};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.brand[500]};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.brand[600]};
        }
      `,

      secondary: css`
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
        border-color: ${theme.colors.border.medium};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.tertiary};
        }
      `,

      danger: css`
        background-color: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.semantic.error};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.semantic.error}80;
        }
      `
    };

    return css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      border: 1px solid;
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      ${variantMap[variant]}
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Renders modal header
   * @returns {ReactNode} Rendered header
   */
  private renderHeader = (): ReactNode => {
    const { title, showCloseButton } = this.props;

    if (!title && !showCloseButton) return null;

    return (
      <div className={this.getHeaderStyles()}>
        {title && <h2 id="modal-title">{title}</h2>}
        {showCloseButton && (
          <button
            onClick={this.handleClose}
            aria-label="Close modal"
            className={css`
              background: none;
              border: none;
              font-size: ${this.getTheme().typography.fontSize.lg};
              cursor: pointer;
              padding: ${this.getTheme().spacing.xs};
              border-radius: ${this.getTheme().radius.sm};
              
              &:hover {
                background-color: ${this.getTheme().colors.background.secondary};
              }
            `}
          >
            ✕
          </button>
        )}
      </div>
    );
  };

  /**
   * Renders modal content
   * @returns {ReactNode} Rendered content
   */
  private renderContent = (): ReactNode => {
    const { children } = this.props;

    return (
      <div className={this.getContentStyles()}>
        {children}
      </div>
    );
  };

  /**
   * Renders modal footer
   * @returns {ReactNode} Rendered footer
   */
  private renderFooter = (): ReactNode => {
    const { footer, actions = [] } = this.props;

    if (!footer && actions.length === 0) return null;

    return (
      <div className={this.getFooterStyles()}>
        {actions.length > 0 && (
          <div className={css`
            display: flex;
            gap: ${this.getTheme().spacing.sm};
            flex-wrap: wrap;
          `}>
            {actions.map((action) => (
              <button
                key={action.key}
                className={this.getActionStyles(action.variant, action.disabled)}
                onClick={action.onClick}
                disabled={action.disabled}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        )}
        {footer && (
          <div className={css`
            color: ${this.getTheme().colors.text.secondary};
            font-size: ${this.getTheme().typography.fontSize.sm};
          `}>
            {footer}
          </div>
        )}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered modal element
   */
  render(): React.ReactNode {
    const {
      open = false,
      overlayClassName = '',
      containerClassName = '',
      className = '',
      testId = 'modal',
      onFocus,
      onBlur,
      ariaLabel,
      ariaLabelledBy,
      ariaDescribedBy,
      theme,
      title, // Filter out title to avoid conflict with HTML div title
      ...rest
    } = this.props;

    const { animationState } = this.state;
    const isVisible = open && (animationState === 'entering' || animationState === 'entered');

    // Don't render if modal is not open and not animating
    if (!open && animationState === 'exited') {
      return null;
    }

    // Get theme for styling
    const modalTheme = this.getTheme();

    // Generate styles
    const overlayStyles = this.getOverlayStyles();
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedOverlayClassName = [
      overlayStyles,
      overlayClassName
    ].filter(Boolean).join(' ');

    const combinedContainerClassName = [
      containerStyles,
      containerClassName,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedOverlayClassName}
        data-testid={testId}
        onClick={this.handleOverlayClick}
        onFocus={onFocus}
        onBlur={onBlur}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy || (this.props.title ? 'modal-title' : undefined)}
        aria-describedby={ariaDescribedBy}
        {...rest}
      >
        <div
          ref={this.modalRef}
          className={combinedContainerClassName}
          tabIndex={-1}
          role="document"
        >
          {this.renderHeader()}
          {this.renderContent()}
          {this.renderFooter()}
        </div>
      </div>
    );
  }
}

// Set display names for debugging
UnifiedModal.displayName = 'Modal';
ModalComponent.displayName = 'Modal';

export default UnifiedModal;
export { UnifiedModal as Modal };
