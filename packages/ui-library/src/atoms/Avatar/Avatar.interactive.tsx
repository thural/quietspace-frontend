/**
 * Interactive Avatar Component
 * 
 * Revolutionary atomic component with single responsibility for interactive avatar display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveAvatarProps } from './interfaces/IAvatar.interactive';

/**
 * Interactive Avatar Component State
 */
interface IInteractiveAvatarState extends IBaseComponentState {
    /** Hover state for visual feedback */
    isHovered?: boolean;
    
    /** Active/clicked state for visual feedback */
    isActive?: boolean;
    
    /** Focus state for visual feedback */
    isFocused?: boolean;
    
    /** Image load state */
    imageLoaded?: boolean;
    
    /** Image error state */
    imageError?: boolean;
}

/**
 * Interactive Avatar Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isHovered, isActive, isFocused, imageLoaded, imageError)
 * - Has side effects (event handling, image loading, debouncing)
 * - Follows proper base class component decision logic
 */
export class InteractiveAvatar extends BaseClassComponent<IInteractiveAvatarProps, IInteractiveAvatarState> {
  static displayName = 'InteractiveAvatar';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveAvatarState> {
    return {
      isHovered: false,
      isActive: false,
      isFocused: false,
      imageLoaded: false,
      imageError: false,
    };
  }

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.hoverable) {
      this.safeSetState({ isHovered: true });
    }
    this.props.onMouseEnter?.(event);
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.hoverable) {
      this.safeSetState({ isHovered: false });
    }
    this.props.onMouseLeave?.(event);
  };

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.clickable) {
      this.safeSetState({ isActive: true });
    }
  };

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
    if (this.props.clickable) {
      this.safeSetState({ isActive: false });
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    this.safeSetState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    this.safeSetState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handle click event with debouncing if configured
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const { clickable, onClick, debounceMs } = this.props;
    
    if (!clickable) return;

    if (debounceMs && this._clickTimeout) return;

    onClick?.(event);

    if (debounceMs) {
      this._clickTimeout = setTimeout(() => {
        this._clickTimeout = null;
      }, debounceMs);
    }
  };

  /**
   * Handle image load
   */
  private handleImageLoad = () => {
    this.safeSetState({ imageLoaded: true, imageError: false });
  };

  /**
   * Handle image error
   */
  private handleImageError = () => {
    this.safeSetState({ imageError: true, imageLoaded: false });
  };

  private _clickTimeout: NodeJS.Timeout | null = null;

  /**
   * Cleanup timeout on unmount
   */
  protected onUnmount(): void {
    if (this._clickTimeout) {
      clearTimeout(this._clickTimeout);
      this._clickTimeout = null;
    }
  }

  /**
   * Get initials from text for fallback
   */
  private getInitials = (text: string): string => {
    if (!text) return '';
    
    const words = text.trim().split(' ');
    if (words.length >= 2) {
      return words[0][0] + words[words.length - 1][0];
    }
    
    return words[0].substring(0, 2).toUpperCase();
  };

  /**
   * Generate background color based on text
   */
  private generateBackgroundColor = (text: string): string => {
    if (!text) return '#6b7280';
    
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = text.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const colors = [
      '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
      '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
      '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
      '#ec4899', '#f43f5e'
    ];
    
    return colors[Math.abs(hash) % colors.length];
  };

  /**
   * Render interactive avatar content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      avatarVariant = 'circle',
      avatarSize = 'md',
      src,
      alt,
      fallback = 'initials',
      fallbackText,
      backgroundColor,
      textColor = '#ffffff',
      borderColor,
      borderWidth = 0,
      showStatus = false,
      statusColor = '#22c55e',
      statusPosition = 'bottom-right',
      clickable = false,
      hoverable = false,
      selectable = false,
      selected = false,
      className,
      testId
    } = this.props;

    const { isHovered, isActive, isFocused, imageLoaded, imageError } = this.state;

    // Build avatar classes based on props and state
    const avatarClasses = [
      'avatar',
      `avatar-${avatarVariant}`,
      `avatar-${avatarSize}`,
      clickable && 'avatar-clickable',
      hoverable && 'avatar-hoverable',
      selectable && 'avatar-selectable',
      selected && 'avatar-selected',
      isHovered && 'avatar-hovered',
      isActive && 'avatar-active',
      isFocused && 'avatar-focused',
      className
    ].filter(Boolean).join(' ');

    // Build status classes
    const statusClasses = [
      'avatar-status',
      `avatar-status-${statusPosition}`
    ].filter(Boolean).join(' ');

    // Determine avatar content
    let avatarContent: ReactNode = null;
    let bgColor = backgroundColor;
    let textContent = '';

    const shouldShowImage = src && !imageError;
    const shouldShowFallback = !shouldShowImage || !imageLoaded;

    if (shouldShowImage) {
      avatarContent = (
        <img 
          src={src} 
          alt={alt || 'Avatar'}
          onLoad={this.handleImageLoad}
          onError={this.handleImageError}
        />
      );
    } else if (shouldShowFallback) {
      if (children) {
        avatarContent = children;
      } else if (fallback === 'initials' && fallbackText) {
        textContent = this.getInitials(fallbackText);
        bgColor = backgroundColor || this.generateBackgroundColor(fallbackText);
        avatarContent = (
          <span 
            className="avatar-text"
            style={{ color: textColor }}
          >
            {textContent}
          </span>
        );
      } else if (fallback === 'icon') {
        avatarContent = (
          <span className="avatar-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </span>
        );
      } else {
        avatarContent = (
          <span className="avatar-placeholder">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </span>
        );
      }
    }

    // Avatar styles
    const avatarStyle: React.CSSProperties = {
      backgroundColor: bgColor,
      borderColor,
      borderWidth: borderWidth > 0 ? `${borderWidth}px` : undefined,
      borderStyle: borderWidth > 0 ? 'solid' : undefined,
    };

    // Status indicator styles
    const statusStyle: React.CSSProperties = {
      backgroundColor: statusColor,
    };

    return (
      <div 
        data-testid={testId || 'interactive-avatar'} 
        className={avatarClasses}
        style={avatarStyle}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleClick}
        tabIndex={clickable ? 0 : undefined}
        role={clickable ? 'button' : undefined}
        {...this.getAriaProps()}
      >
        {avatarContent}
        {showStatus && (
          <div className={statusClasses} style={statusStyle} />
        )}
      </div>
    );
  }
}

export default InteractiveAvatar;
