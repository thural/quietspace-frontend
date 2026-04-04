/** @jsx jsx */
import { css } from '@emotion/css';

import { BaseClassComponent } from '../../../shared/base/BaseClassComponent';
import type { IHeaderProps } from './interfaces/IHeader';
import { Avatar } from '../Avatar';
import { Text } from '../Text';

/**
 * Unified Header Component
 * 
 * Revolutionary atomic header component with all capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class Header extends BaseClassComponent<IHeaderProps> {
  protected getInitialState(): Partial<{}> {
    return {};
  }

  protected renderContent(): ReactNode {
    const { 
      title, 
      subtitle, 
      avatar, 
      actions, 
      variant = 'default', 
      size = 'md',
      clickable,
      onAvatarClick,
      onActionClick,
      onHeaderClick,
      keyboardNavigation = true,
      disabled,
      loading,
      className,
      testId,
      theme 
    } = this.props;

    return (
      <div
        className={css`
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${this.getPadding(variant, size)};
          background: ${theme.colors.background.primary};
          border-radius: ${theme.radius.md};
          border: 1px solid ${theme.colors.border.light};
          transition: all 0.2s ease;
          opacity: ${disabled ? 0.6 : 1};
          pointer-events: ${disabled ? 'none' : 'auto'};
          
          ${clickable && !disabled ? `
            cursor: pointer;
            &:hover {
              background: ${theme.colors.background.secondary};
              border-color: ${theme.colors.border.medium};
            }
          ` : ''}
          
          ${loading ? `
            position: relative;
            &::after {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: ${theme.colors.background.primary}80;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          ` : ''}
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="Header"
        onClick={onHeaderClick}
        onKeyDown={keyboardNavigation ? this.handleKeyDown : undefined}
        tabIndex={clickable && !disabled ? 0 : undefined}
        role={clickable ? 'button' : undefined}
        aria-label={clickable ? 'Header' : undefined}
        aria-disabled={disabled}
        aria-busy={loading}
      >
        {/* Left section: Avatar + Title */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          flex: 1;
          min-width: 0;
        `}>
          {avatar && this.renderAvatar(avatar, onAvatarClick)}
          
          <div className={css`
            display: flex;
            flex-direction: column;
            min-width: 0;
            flex: 1;
          `}>
            <Text
              variant={this.getTitleVariant(variant)}
              className={css`
                margin: 0;
                color: ${theme.colors.text.primary};
                font-weight: ${theme.typography.fontWeight.semibold};
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              `}
            >
              {title}
            </Text>
            
            {subtitle && (
              <Text
                variant="caption"
                className={css`
                  margin: ${theme.spacing.xs} 0 0 0;
                  color: ${theme.colors.text.secondary};
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                `}
              >
                {subtitle}
              </Text>
            )}
          </div>
        </div>

        {/* Right section: Actions */}
        {actions && actions.length > 0 && (
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            flex-shrink: 0;
          `}>
            {actions.map((action) => this.renderAction(action, onActionClick))}
          </div>
        )}

        {/* Loading overlay */}
        {loading && (
          <div className={css`
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: ${theme.colors.background.primary}80;
            border-radius: ${theme.radius.md};
          `}>
            <div className={css`
              width: 20px;
              height: 20px;
              border: 2px solid ${theme.colors.border.light};
              border-top: 2px solid ${theme.colors.brand[500]};
              border-radius: 50%;
              animation: spin 1s linear infinite;
            `} />
          </div>
        )}
      </div>
    );
  }

  /**
   * Render avatar component with optional click handling
   */
  private renderAvatar = (
    avatarConfig: IHeaderProps['avatar'], 
    onAvatarClick?: () => void
  ): ReactNode => {
    if (!avatarConfig) return null;

    const { src, fallback, size = 'md', shape = 'circle', status } = avatarConfig;

    const avatarContent = (
      <Avatar
        src={src}
        fallback={fallback || 'U'}
        size={this.getAvatarSize(size)}
        shape={shape}
        status={status}
        className={css`
          flex-shrink: 0;
        `}
      />
    );

    if (onAvatarClick) {
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
            onAvatarClick();
          }}
          className={css`
            cursor: pointer;
            border-radius: ${shape === 'circle' ? '50%' : this.props.theme.radius.sm};
            transition: transform 0.2s ease;
            
            &:hover {
              transform: scale(1.05);
            }
            
            &:active {
              transform: scale(0.95);
            }
          `}
          data-testid="avatar-clickable"
          role="button"
          aria-label="User avatar"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              onAvatarClick();
            }
          }}
        >
          {avatarContent}
        </div>
      );
    }

    return avatarContent;
  };

  /**
   * Render action button with click handling
   */
  private renderAction = (
    action: IHeaderProps['actions'][0],
    onActionClick?: (actionId: string) => void
  ): ReactNode => {
    const { id, icon, label, onClick, disabled, variant = 'ghost' } = action;

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      
      if (onActionClick) {
        onActionClick(id);
      }
      
      if (onClick) {
        onClick();
      }
    };

    return (
      <button
        key={id}
        onClick={handleClick}
        disabled={disabled}
        className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${this.props.theme.spacing.sm};
          border: none;
          border-radius: ${this.props.theme.radius.sm};
          background: ${this.getActionBackground(variant)};
          color: ${this.getActionColor(variant)};
          cursor: ${disabled ? 'not-allowed' : 'pointer'};
          transition: all 0.2s ease;
          font-size: ${this.props.theme.typography.fontSize.sm};
          position: relative;
          
          &:hover:not(:disabled) {
            background: ${this.getActionHoverBackground(variant)};
          }
          
          &:active:not(:disabled) {
            transform: translateY(1px);
          }
          
          &:focus-visible {
            outline: 2px solid ${this.props.theme.colors.brand[500]};
            outline-offset: 2px;
          }
        `}
        data-testid={`action-${id}`}
        data-action={id}
        aria-label={label || `Action ${id}`}
      >
        {icon && (
          <span className={css`
            margin-right: ${label ? this.props.theme.spacing.xs : '0'};
          `}>
            {icon}
          </span>
        )}
        {label}
      </button>
    );
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { onHeaderClick, onActionClick, actions } = this.props;

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        onHeaderClick?.();
        break;
      
      case 'ArrowRight':
        e.preventDefault();
        // Focus first action if available
        const firstAction = actions?.[0];
        if (firstAction && onActionClick) {
          onActionClick(firstAction.id);
        }
        break;
      
      case 'ArrowLeft':
        e.preventDefault();
        // Focus avatar if available
        if (this.props.avatar && this.props.onAvatarClick) {
          this.props.onAvatarClick();
        }
        break;
    }
  };

  /**
   * Get padding based on variant and size
   */
  private getPadding = (variant: string, size: string): string => {
    const { theme } = this.props;
    
    const sizeMap = {
      xs: theme.spacing.xs,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.xl
    };

    const variantMap = {
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      prominent: theme.spacing.lg
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  /**
   * Get title variant based on header variant
   */
  private getTitleVariant = (variant: string): string => {
    const variantMap = {
      compact: 'h6',
      default: 'h6',
      prominent: 'h4'
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  /**
   * Get avatar size based on header size
   */
  private getAvatarSize = (size: string): string => {
    const sizeMap = {
      xs: 'xs',
      sm: 'sm',
      md: 'md',
      lg: 'lg',
      xl: 'xl'
    };

    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  /**
   * Get action button background
   */
  private getActionBackground = (variant: string): string => {
    const { theme } = this.props;
    
    const variantMap = {
      primary: theme.colors.brand[500],
      secondary: theme.colors.background.secondary,
      ghost: 'transparent',
      danger: theme.colors.semantic.error
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.ghost;
  };

  /**
   * Get action button color
   */
  private getActionColor = (variant: string): string => {
    const { theme } = this.props;
    
    const variantMap = {
      primary: theme.colors.text.inverse,
      secondary: theme.colors.text.primary,
      ghost: theme.colors.text.secondary,
      danger: theme.colors.text.inverse
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.ghost;
  };

  /**
   * Get action button hover background
   */
  private getActionHoverBackground = (variant: string): string => {
    const { theme } = this.props;
    
    const variantMap = {
      primary: theme.colors.brand[600],
      secondary: theme.colors.background.tertiary,
      ghost: theme.colors.background.secondary,
      danger: theme.colors.semantic.errorHover
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.ghost;
  };
}

export default Header;
