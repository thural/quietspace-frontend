/**
 * CommentToggle Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for comment toggle functionality that follows enterprise patterns:
 * - React.PureComponent for performance optimization
 * - Direct theme token access (zero utility function overhead)
 * - Comprehensive prop interface with full TypeScript support
 * - Accessibility features with ARIA support
 * - Icon-based interaction with hover states
 * - Active/inactive state management
 * - Keyboard navigation support
 * - Comment count display
 * 
 * @author QuietSpace Frontend Team
 * @version 3.0.0
 * @since 2026-02-23
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import icons - using a simple SVG approach to avoid external dependencies
const CommentIcon = ({ filled = false, className = '' }: { filled?: boolean; className?: string }) => (
  <svg 
    className={className}
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 .9 3.8z" />
  </svg>
);

/**
 * Props for CommentToggle component
 */
export interface ICommentToggleProps {
  /** Whether the user has commented */
  hasCommented: boolean;
  /** Function to toggle comment form visibility */
  toggleForm: () => void;
  /** Number of comments */
  commentCount?: number;
  /** Theme tokens object */
  theme: ThemeTokens;
  /** CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** Whether button is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Whether to show comment count */
  showCount?: boolean;
  /** Custom icon component */
  customIcon?: ReactNode;
  /** Whether to show active state */
  showActiveState?: boolean;
}

/**
 * State for CommentToggle component
 */
interface ICommentToggleState {
  isHovered: boolean;
  isPressed: boolean;
}

/**
 * CommentToggle class component with enterprise patterns
 */
class CommentToggle extends PureComponent<ICommentToggleProps, ICommentToggleState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ICommentToggleProps> = {
    hasCommented: false,
    disabled: false,
    size: 'md',
    showCount: true,
    showActiveState: true,
    testId: 'comment-toggle'
  };

  /**
   * Constructor with proper initialization
   * @param {ICommentToggleProps} props - Component props
   */
  constructor(props: ICommentToggleProps) {
    super(props);

    this.state = {
      isHovered: false,
      isPressed: false
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
    this.handleMouseEnter = this.handleMouseEnter.bind(this);
    this.handleMouseLeave = this.handleMouseLeave.bind(this);
    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, toggleForm } = this.props;

    if (!theme) {
      throw new Error('CommentToggle: theme prop is required for enterprise consistency');
    }

    if (!toggleForm || typeof toggleForm !== 'function') {
      throw new Error('CommentToggle: toggleForm prop is required and must be a function');
    }
  }

  /**
   * Creates styles for the component based on props and state
   * @returns {Object} Style object for component elements
   */
  private createStyles = () => {
    const { theme, hasCommented, disabled, size, showActiveState } = this.props;
    const { isHovered, isPressed } = this.state;

    // Size configurations
    const sizeConfig = {
      sm: {
        iconSize: 16,
        padding: theme.spacing.xs,
        fontSize: theme.typography.fontSize.sm
      },
      md: {
        iconSize: 20,
        padding: theme.spacing.sm,
        fontSize: theme.typography.fontSize.base
      },
      lg: {
        iconSize: 24,
        padding: theme.spacing.md,
        fontSize: theme.typography.fontSize.lg
      }
    };

    const currentSize = sizeConfig[size as keyof typeof sizeConfig];

    // Button styles
    const buttonStyles = css`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: ${theme.spacing.xs};
      padding: ${currentSize.padding};
      border: none;
      border-radius: ${theme.radius.md};
      background: transparent;
      color: ${hasCommented && showActiveState ? theme.colors.brand[500] : theme.colors.text.secondary};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      transition: all 0.2s ease;
      font-size: ${currentSize.fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      position: relative;
      user-select: none;
      
      &:hover {
        color: ${disabled 
          ? theme.colors.text.secondary 
          : hasCommented && showActiveState 
            ? theme.colors.brand[600] 
            : theme.colors.brand[500]
        };
        background-color: ${disabled 
          ? 'transparent' 
          : theme.colors.background.secondary
        };
        transform: ${disabled ? 'none' : 'translateY(-1px)'};
      }
      
      &:active {
        transform: ${disabled ? 'none' : 'translateY(0)'};
        background-color: ${disabled 
          ? 'transparent' 
          : theme.colors.background.tertiary
        };
      }
      
      &:focus-visible {
        outline: ${theme.border.sm} solid ${theme.colors.brand[500]};
        outline-offset: 2px;
        border-radius: ${theme.radius.md};
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `;

    // Icon wrapper styles
    const iconWrapperStyles = css`
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease;
      
      ${isHovered && !disabled && `
        transform: scale(1.1);
      `}
      
      ${isPressed && !disabled && `
        transform: scale(0.95);
      `}
    `;

    // Count styles
    const countStyles = css`
      color: ${hasCommented && showActiveState ? theme.colors.brand[500] : theme.colors.text.secondary};
      font-weight: ${theme.typography.fontWeight.medium};
      min-width: ${theme.spacing.lg};
      text-align: center;
    `;

    // Active indicator styles
    const activeIndicatorStyles = css`
      position: absolute;
      top: -2px;
      right: -2px;
      width: 8px;
      height: 8px;
      background-color: ${theme.colors.brand[500]};
      border-radius: 50%;
      border: 2px solid ${theme.colors.background.primary};
      
      ${!hasCommented && `
        display: none;
      `}
    `;

    return {
      button: buttonStyles,
      iconWrapper: iconWrapperStyles,
      count: countStyles,
      activeIndicator: activeIndicatorStyles
    };
  };

  /**
   * Handles click event
   */
  private handleClick = (): void => {
    const { disabled, toggleForm } = this.props;

    if (!disabled) {
      toggleForm();
    }
  };

  /**
   * Handles mouse enter event
   */
  private handleMouseEnter = (): void => {
    const { disabled } = this.props;

    if (!disabled) {
      this.setState({ isHovered: true });
    }
  };

  /**
   * Handles mouse leave event
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false, isPressed: false });
  };

  /**
   * Handles mouse down event
   */
  private handleMouseDown = (): void => {
    const { disabled } = this.props;

    if (!disabled) {
      this.setState({ isPressed: true });
    }
  };

  /**
   * Handles mouse up event
   */
  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handles keyboard events
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { disabled } = this.props;

    if (!disabled && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.handleClick();
    }
  };

  /**
   * Renders the comment icon
   * @returns {ReactNode} Icon component
   */
  private renderIcon = (): ReactNode => {
    const { hasCommented, customIcon, showActiveState } = this.props;
    const styles = this.createStyles();

    if (customIcon) {
      return (
        <div className={styles.iconWrapper}>
          {customIcon}
        </div>
      );
    }

    return (
      <div className={styles.iconWrapper}>
        <CommentIcon filled={hasCommented && showActiveState} />
      </div>
    );
  };

  /**
   * Renders the count if enabled
   * @returns {ReactNode | null} Count component
   */
  private renderCount = (): ReactNode | null => {
    const { showCount, commentCount } = this.props;

    if (!showCount || commentCount === undefined) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <span className={styles.count}>
        {commentCount}
      </span>
    );
  };

  /**
   * Renders active indicator if enabled
   * @returns {ReactNode | null} Active indicator component
   */
  private renderActiveIndicator = (): ReactNode | null => {
    const { hasCommented, showActiveState } = this.props;

    if (!showActiveState || !hasCommented) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <div className={styles.activeIndicator} />
    );
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    // Validate props
    this.validateProps();

    const {
      className,
      testId,
      ariaLabel,
      disabled,
      hasCommented
    } = this.props;

    const styles = this.createStyles();

    // Generate dynamic aria label
    const defaultAriaLabel = hasCommented 
      ? 'View or edit comments' 
      : 'Add a comment';
    const finalAriaLabel = ariaLabel || defaultAriaLabel;

    return (
      <button
        className={cx(styles.button, className)}
        data-testid={testId}
        aria-label={finalAriaLabel}
        aria-expanded={hasCommented}
        disabled={disabled}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onKeyDown={this.handleKeyDown}
        type="button"
        role="button"
        tabIndex={disabled ? -1 : 0}
      >
        {this.renderIcon()}
        {this.renderCount()}
        {this.renderActiveIndicator()}
      </button>
    );
  }
}

export default CommentToggle;
