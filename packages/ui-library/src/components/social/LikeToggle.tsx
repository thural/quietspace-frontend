/**
 * LikeToggle Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for like toggle functionality that follows enterprise patterns:
 * - React.PureComponent for performance optimization
 * - Direct theme token access (zero utility function overhead)
 * - Comprehensive prop interface with full TypeScript support
 * - Accessibility features with ARIA support
 * - Icon-based interaction with hover states
 * - Active/inactive state management
 * - Keyboard navigation support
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
const LikeIcon = ({ filled = false, className = '' }: { filled?: boolean; className?: string }) => (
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
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" />
  </svg>
);

/**
 * Props for LikeToggle component
 */
export interface ILikeToggleProps {
  /** Whether the like is currently active */
  isActive: boolean;
  /** Function to handle like toggle */
  onLike: () => void;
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
  /** Whether to show count */
  showCount?: boolean;
  /** Like count to display */
  count?: number;
  /** Custom icon component */
  customIcon?: ReactNode;
}

/**
 * State for LikeToggle component
 */
interface ILikeToggleState {
  isHovered: boolean;
  isPressed: boolean;
}

/**
 * LikeToggle class component with enterprise patterns
 */
class LikeToggle extends PureComponent<ILikeToggleProps, ILikeToggleState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ILikeToggleProps> = {
    isActive: false,
    disabled: false,
    size: 'md',
    showCount: false,
    testId: 'like-toggle'
  };

  /**
   * Constructor with proper initialization
   * @param {ILikeToggleProps} props - Component props
   */
  constructor(props: ILikeToggleProps) {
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
    const { theme, onLike } = this.props;

    if (!theme) {
      throw new Error('LikeToggle: theme prop is required for enterprise consistency');
    }

    if (!onLike || typeof onLike !== 'function') {
      throw new Error('LikeToggle: onLike prop is required and must be a function');
    }
  }

  /**
   * Creates styles for the component based on props and state
   * @returns {Object} Style object for component elements
   */
  private createStyles = () => {
    const { theme, isActive, disabled, size } = this.props;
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
      color: ${isActive ? theme.colors.brand[500] : theme.colors.text.secondary};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      transition: all 0.2s ease;
      font-size: ${currentSize.fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      position: relative;
      user-select: none;
      
      &:hover {
        color: ${disabled
        ? theme.colors.text.secondary
        : isActive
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
      color: ${isActive ? theme.colors.brand[500] : theme.colors.text.secondary};
      font-weight: ${theme.typography.fontWeight.medium};
      min-width: ${theme.spacing.lg};
      text-align: center;
    `;

    return {
      button: buttonStyles,
      iconWrapper: iconWrapperStyles,
      count: countStyles
    };
  };

  /**
   * Handles click event
   */
  private handleClick = (): void => {
    const { disabled, onLike } = this.props;

    if (!disabled) {
      onLike();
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
   * Renders the like icon
   * @returns {ReactNode} Icon component
   */
  private renderIcon = (): ReactNode => {
    const { isActive, customIcon } = this.props;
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
        <LikeIcon filled={isActive} />
      </div>
    );
  };

  /**
   * Renders the count if enabled
   * @returns {ReactNode | null} Count component
   */
  private renderCount = (): ReactNode | null => {
    const { showCount, count } = this.props;

    if (!showCount || count === undefined) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <span className={styles.count}>
        {count}
      </span>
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
      isActive
    } = this.props;

    const styles = this.createStyles();

    // Generate dynamic aria label
    const defaultAriaLabel = isActive ? 'Remove like' : 'Like this post';
    const finalAriaLabel = ariaLabel || defaultAriaLabel;

    return (
      <button
        className={cx(styles.button, className)}
        data-testid={testId}
        aria-label={finalAriaLabel}
        aria-pressed={isActive}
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
      </button>
    );
  }
}

export default LikeToggle;
