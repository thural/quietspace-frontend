/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { jsx } from '@emotion/jsx';
import type { ThemeTokens } from '@quiet-space/core-theming';

import { BaseClassComponent } from '../../../shared/base/BaseClassComponent';
import type { IBaseHeaderProps } from './interfaces/IHeader.base';
import { Avatar } from '../Avatar';
import { Text } from '../Text';

/**
 * Base Header Component
 * 
 * Revolutionary atomic header component with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class BaseHeader extends BaseClassComponent<IBaseHeaderProps> {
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
          
          ${clickable ? `
            cursor: pointer;
            &:hover {
              background: ${theme.colors.background.secondary};
              border-color: ${theme.colors.border.medium};
            }
          ` : ''}
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="BaseHeader"
      >
        {/* Left section: Avatar + Title */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          flex: 1;
          min-width: 0;
        `}>
          {avatar && this.renderAvatar(avatar)}
          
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
            {actions.map((action) => this.renderAction(action))}
          </div>
        )}
      </div>
    );
  }

  /**
   * Render avatar component
   */
  private renderAvatar = (avatarConfig: IBaseHeaderProps['avatar']): ReactNode => {
    if (!avatarConfig) return null;

    const { src, fallback, size = 'md', shape = 'circle', status } = avatarConfig;

    return (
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
  };

  /**
   * Render action button
   */
  private renderAction = (action: IBaseHeaderProps['actions'][0]): ReactNode => {
    const { id, icon, label, onClick, disabled, variant = 'ghost' } = action;

    return (
      <button
        key={id}
        onClick={onClick}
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
          
          &:hover:not(:disabled) {
            background: ${this.getActionHoverBackground(variant)};
          }
          
          &:active:not(:disabled) {
            transform: translateY(1px);
          }
        `}
        data-testid={`action-${id}`}
        data-action={id}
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

export default BaseHeader;
