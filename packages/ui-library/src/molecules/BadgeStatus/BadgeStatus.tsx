/**
 * BadgeStatus Molecule Component
 * 
 * Enterprise-grade badge and status indicator molecule that combines
 * badge display with status indicator functionality for consistent
 * badge patterns across the UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { PureComponent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Text from '../../atoms/Text/Text';
import StatusIndicator from '../../atoms/StatusIndicator/StatusIndicator';
import type { 
  IBadgeStatusProps, 
  IBadgeStatusState,
  IBadgeStyleConfig,
  IBadgePositionConfig,
  IBadgeAnimationConfig,
  DEFAULT_BADGE_STATUS_PROPS,
  BADGE_TYPE_MAPPINGS,
  BADGE_SIZE_MAPPINGS,
  BADGE_VARIANT_MAPPINGS
} from './interfaces/IBadgeStatus';

/**
 * BadgeStatus Molecule Component
 */
export class BadgeStatus extends PureComponent<IBadgeStatusProps, IBadgeStatusState> {
  static displayName = 'BadgeStatus';
  
  static defaultProps: Partial<IBadgeStatusProps> = DEFAULT_BADGE_STATUS_PROPS;

  constructor(props: IBadgeStatusProps) {
    super(props);

    this.state = {
      visible: true,
      currentType: props.type || 'default',
      isHovered: false,
      isFocused: false,
    };

    // Set up auto-hide if duration is specified
    if (props.duration && props.duration > 0) {
      setTimeout(() => {
        this.setState({ visible: false });
      }, props.duration);
    }
  }

  /**
   * Handle badge click
   */
  private handleBadgeClick = (): void => {
    const { type, content, onBadgeClick, onClick } = this.props;

    if (onClick) {
      onClick();
    }

    if (onBadgeClick) {
      onBadgeClick(type || 'default', content);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Get badge style configuration
   */
  private getBadgeStyles = (): IBadgeStyleConfig => {
    const { theme, type, variant, size } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);
    
    const typeConfig = BADGE_TYPE_MAPPINGS[type || 'default'];
    const sizeConfig = BADGE_SIZE_MAPPINGS[size || 'sm'];
    const variantConfig = BADGE_VARIANT_MAPPINGS[variant || 'solid'];

    // Get color based on type
    let backgroundColor = currentTheme.colors.neutral[100];
    let textColor = currentTheme.colors.neutral[900];
    let borderColor = currentTheme.colors.neutral[300];

    switch (typeConfig.color) {
      case 'success':
        backgroundColor = variant === 'outline' ? 'transparent' : currentTheme.colors.success[100];
        textColor = currentTheme.colors.success[900];
        borderColor = currentTheme.colors.success[500];
        break;
      case 'error':
        backgroundColor = variant === 'outline' ? 'transparent' : currentTheme.colors.error[100];
        textColor = currentTheme.colors.error[900];
        borderColor = currentTheme.colors.error[500];
        break;
      case 'warning':
        backgroundColor = variant === 'outline' ? 'transparent' : currentTheme.colors.warning[100];
        textColor = currentTheme.colors.warning[900];
        borderColor = currentTheme.colors.warning[500];
        break;
      case 'info':
        backgroundColor = variant === 'outline' ? 'transparent' : currentTheme.colors.info[100];
        textColor = currentTheme.colors.info[900];
        borderColor = currentTheme.colors.info[500];
        break;
      case 'brand':
        backgroundColor = variant === 'outline' ? 'transparent' : currentTheme.colors.brand[100];
        textColor = currentTheme.colors.brand[900];
        borderColor = currentTheme.colors.brand[500];
        break;
      default:
        backgroundColor = variant === 'outline' ? 'transparent' : currentTheme.colors.neutral[100];
        textColor = currentTheme.colors.neutral[900];
        borderColor = currentTheme.colors.neutral[500];
    }

    return {
      backgroundColor,
      textColor,
      borderColor: variant === 'outline' ? borderColor : undefined,
      fontSize: currentTheme.typography.fontSize[sizeConfig.fontSize as keyof typeof currentTheme.typography.fontSize],
      padding: this.convertSpacingToPixels(sizeConfig.padding, currentTheme),
      borderRadius: currentTheme.radius[sizeConfig.borderRadius as keyof typeof currentTheme.radius],
      boxShadow: variant === 'solid' ? currentTheme.shadows.sm : undefined,
    };
  };

  /**
   * Get position configuration
   */
  private getPositionStyles = (): IBadgePositionConfig => {
    const { position } = this.props;
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    if (position === 'absolute') {
      return {
        top: currentTheme.spacing.xs,
        right: currentTheme.spacing.xs,
        zIndex: 10,
      };
    }

    return {};
  };

  /**
   * Convert spacing value to pixels
   */
  private convertSpacingToPixels = (spacing: string, theme: ThemeTokens): string => {
    const spacingMap: Record<string, string> = {
      '2px 6px': `${theme.spacing.xs} ${theme.spacing.sm}`,
      '4px 8px': `${theme.spacing.xs} ${theme.spacing.md}`,
      '6px 12px': `${theme.spacing.sm} ${theme.spacing.md}`,
      '8px 16px': `${theme.spacing.sm} ${theme.spacing.lg}`,
    };
    
    return spacingMap[spacing] || spacing;
  };

  /**
   * Get icon content
   */
  private getIconContent = (): React.ReactNode => {
    const { showIcon, icon, type } = this.props;
    
    if (!showIcon) return null;
    
    if (icon) return icon;
    
    const typeConfig = BADGE_TYPE_MAPPINGS[type || 'default'];
    return typeConfig.icon;
  };

  /**
   * Render badge content
   */
  private renderBadgeContent = (): React.ReactNode => {
    const { content, showDot } = this.props;
    const { isHovered, isFocused } = this.state;
    const badgeStyles = this.getBadgeStyles();
    const positionStyles = this.getPositionStyles();
    const iconContent = this.getIconContent();

    const badgeClassName = css`
      display: inline-flex;
      align-items: center;
      gap: ${this.props.theme?.spacing.xs || '4px'};
      background-color: ${badgeStyles.backgroundColor};
      color: ${badgeStyles.textColor};
      border: ${badgeStyles.borderColor ? `1px solid ${badgeStyles.borderColor}` : 'none'};
      padding: ${badgeStyles.padding};
      border-radius: ${badgeStyles.borderRadius};
      font-size: ${badgeStyles.fontSize};
      font-weight: 500;
      box-shadow: ${badgeStyles.boxShadow || 'none'};
      cursor: ${this.props.clickable ? 'pointer' : 'default'};
      transition: all 0.2s ease-in-out;
      opacity: ${BADGE_VARIANT_MAPPINGS[this.props.variant || 'solid'].opacity};
      position: ${this.props.position === 'absolute' ? 'absolute' : 'static'};
      top: ${positionStyles.top || 'auto'};
      right: ${positionStyles.right || 'auto'};
      bottom: ${positionStyles.bottom || 'auto'};
      left: ${positionStyles.left || 'auto'};
      z-index: ${positionStyles.zIndex || 'auto'};
      
      ${this.props.clickable && (isHovered || isFocused) && css`
        transform: translateY(-1px);
        box-shadow: ${this.props.theme?.shadows.md || '0 4px 6px -1px rgb(0 0 0 / 0.1)'};
      `}
      
      ${this.props.clickable && css`
        &:hover {
          transform: translateY(-1px);
          box-shadow: ${this.props.theme?.shadows.md || '0 4px 6px -1px rgb(0 0 0 / 0.1)'};
        }
        
        &:focus {
          outline: 2px solid ${this.props.theme?.colors.brand[500] || '#3b82f6'};
          outline-offset: 2px;
        }
      `}
    `;

    return (
      <div
        className={cx(badgeClassName, this.props.className)}
        onClick={this.handleBadgeClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        role={this.props.clickable ? 'button' : 'status'}
        aria-label={this.props.ariaLabel || content}
        tabIndex={this.props.clickable ? 0 : -1}
        data-testid={this.props.testId}
      >
        {showDot && (
          <div
            className={css`
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background-color: ${badgeStyles.textColor};
            `}
          />
        )}
        
        {iconContent && (
          <span className={css`font-size: 0.8em;`}>
            {iconContent}
          </span>
        )}
        
        {content && (
          <Text
            variant="caption"
            color="inherit"
            style={{ margin: 0 }}
          >
            {content}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render status indicator version
   */
  private renderStatusIndicator = (): React.ReactNode => {
    const { type, content, size, position, theme } = this.props;
    const typeConfig = BADGE_TYPE_MAPPINGS[type || 'default'];

    return (
      <StatusIndicator
        theme={theme}
        status={typeConfig.status}
        text={content}
        position={position || 'inline'}
        size={size || 'sm'}
        variant="subtle"
        className={this.props.className}
        testId={this.props.testId}
      />
    );
  };

  public override render(): React.ReactNode {
    const { visible } = this.state;
    const { useStatusIndicator } = this.props;

    if (!visible) return null;

    // Use StatusIndicator atom for simple status cases
    if (useStatusIndicator) {
      return this.renderStatusIndicator();
    }

    // Use custom badge implementation
    return this.renderBadgeContent();
  }
}

export default BadgeStatus;
