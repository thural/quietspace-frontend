/**
 * Base Avatar Component
 * 
 * Revolutionary atomic component with single responsibility for avatar display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseAvatarProps } from './interfaces/IAvatar.base';

/**
 * Base Avatar Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseAvatar extends PureComponentBase<IBaseAvatarProps> {
  static displayName = 'BaseAvatar';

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
   * Render avatar content following base class component patterns
   * Uses renderContent() for clean JSX organization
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
      className,
      testId
    } = this.props;

    // Build avatar classes based on props
    const avatarClasses = [
      'avatar',
      `avatar-${avatarVariant}`,
      `avatar-${avatarSize}`,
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

    if (src) {
      avatarContent = (
        <img 
          src={src} 
          alt={alt || 'Avatar'}
          onError={(e) => {
            // Handle image load error by showing fallback
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.setAttribute('data-fallback', 'true');
            }
          }}
        />
      );
    } else if (children) {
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
        data-testid={testId || 'base-avatar'} 
        className={avatarClasses}
        style={avatarStyle}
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

export default BaseAvatar;
