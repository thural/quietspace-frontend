/**
 * Action Header Component
 * 
 * Enterprise-grade action-oriented header with primary actions,
 * call-to-action buttons, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createHeaderStyles,
  createResponsiveStyles,
  createHeaderAnimations
} from './styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Action Item
 */
export interface IActionItem {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action icon */
  icon?: React.ReactNode;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /** Action size */
  size?: 'sm' | 'md' | 'lg';
  /** Action disabled state */
  disabled?: boolean;
  /** Action loading state */
  loading?: boolean;
  /** Action badge */
  badge?: string | number;
  /** On click handler */
  onClick?: () => void;
}

/**
 * Action Header Props
 */
export interface IActionHeaderProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Header title */
  title?: string;
  
  /** Header subtitle */
  subtitle?: string;
  
  /** Logo */
  logo?: React.ReactNode;
  
  /** Primary actions */
  primaryActions?: IActionItem[];
  
  /** Secondary actions */
  secondaryActions?: IActionItem[];
  
  /** Call to action */
  callToAction?: {
    label: string;
    icon?: React.ReactNode;
    variant?: 'primary' | 'secondary';
    onClick?: () => void;
  };
  
  /** Header size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Header variant */
  variant?: 'default' | 'prominent' | 'minimal';
  
  /** Action layout */
  actionLayout?: 'horizontal' | 'vertical' | 'stacked';
  
  /** Show logo */
  showLogo?: boolean;
  
  /** Show title */
  showTitle?: boolean;
  
  /** Show subtitle */
  showSubtitle?: boolean;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** User menu */
  user?: {
    name: string;
    avatar?: string;
    email?: string;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On user menu click */
  onUserMenuClick?: () => void;
}

/**
 * Action Header Component
 * 
 * A comprehensive action-oriented header that provides primary actions,
 * call-to-action buttons, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class ActionHeader extends React.PureComponent<IActionHeaderProps, { 
  userMenuOpen: boolean;
}> {
  static defaultProps: Partial<IActionHeaderProps> = {
    size: 'md',
    variant: 'default',
    actionLayout: 'horizontal',
    showLogo: true,
    showTitle: true,
    showSubtitle: false,
    sticky: false,
    testId: 'action-header'
  };

  /**
   * Component state
   */
  public state = {
    userMenuOpen: false
  };

  /**
   * Handle user menu click
   */
  private handleUserMenuClick = (): void => {
    this.setState(prevState => ({ userMenuOpen: !prevState.userMenuOpen }));
    
    if (this.props.onUserMenuClick) {
      this.props.onUserMenuClick();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IActionHeaderProps): boolean => {
    if (!props.theme) {
      console.warn('ActionHeader: theme prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get header styles
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme, size, variant, sticky } = this.props;
    
    const baseStyles = createHeaderStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        backgroundColor: theme.colors.background.primary,
        borderBottom: `1px solid ${theme.colors.border.primary}`
      },
      prominent: {
        backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
        borderBottom: 'none'
      },
      minimal: {
        backgroundColor: 'transparent',
        borderBottom: 'none'
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[variant || 'default'],
      position: sticky ? 'sticky' : 'relative',
      top: sticky ? 0 : 'auto',
      zIndex: sticky ? 100 : 'auto',
      boxShadow: sticky ? '0 2px 8px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  /**
   * Get action container styles
   */
  private getActionContainerStyles = (): React.CSSProperties => {
    const { theme, actionLayout } = this.props;
    
    const layoutStyles: Record<string, React.CSSProperties> = {
      horizontal: {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.md
      },
      vertical: {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.sm
      },
      stacked: {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }
    };
    
    return layoutStyles[actionLayout || 'horizontal'] || layoutStyles.horizontal;
  };

  /**
   * Render logo section
   */
  private renderLogo = (): React.ReactNode => {
    const { theme, logo, showLogo } = this.props;
    
    if (!showLogo || !logo) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginRight: theme.spacing.xl
      }}>
        {logo}
      </div>
    );
  };

  /**
   * Render title section
   */
  private renderTitle = (): React.ReactNode => {
    const { theme, title, subtitle, showTitle, showSubtitle, variant } = this.props;
    
    if (!showTitle && !showSubtitle) return null;
    
    const textColor = variant === 'prominent' ? 'inverse' : 'primary';
    const subtitleColor = variant === 'prominent' ? 'inverse' : 'secondary';
    
    return (
      <div style={{
        marginRight: theme.spacing.xl,
        flex: 1
      }}>
        {showTitle && title && (
          <Text
            theme={theme}
            variant="h4"
            weight="bold"
            color={textColor}
            style={{ marginBottom: showSubtitle && subtitle ? theme.spacing.xs : 0 }}
          >
            {title}
          </Text>
        )}
        {showSubtitle && subtitle && (
          <Text
            theme={theme}
            variant="body1"
            color={subtitleColor}
          >
            {subtitle}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render action item
   */
  private renderActionItem = (action: IActionItem, isPrimary: boolean = false): React.ReactNode => {
    const { theme, variant } = this.props;
    
    const buttonVariant = variant === 'prominent' ? 
      (action.variant === 'primary' ? 'inverse' : 'ghost') : 
      action.variant;
    
    return (
      <Button
        key={action.id}
        theme={theme}
        variant={buttonVariant}
        size={action.size}
        disabled={action.disabled}
        loading={action.loading}
        onClick={action.onClick}
        style={{
          position: 'relative'
        }}
      >
        {action.icon && <span style={{ marginRight: theme.spacing.xs }}>{action.icon}</span>}
        {action.label}
        
        {/* Action Badge */}
        {action.badge && (
          <span style={{
            position: 'absolute',
            top: '-4px',
            right: '-4px',
            background: theme.colors.semantic?.error || '#ef4444',
            color: theme.colors.text.inverse || '#ffffff',
            borderRadius: '50%',
            width: '16px',
            height: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: theme.typography.fontSize.xs,
            fontWeight: theme.typography.fontWeight.bold
          }}>
            {action.badge}
          </span>
        )}
      </Button>
    );
  };

  /**
   * Render primary actions
   */
  private renderPrimaryActions = (): React.ReactNode => {
    const { primaryActions, actionLayout } = this.props;
    
    if (!primaryActions || primaryActions.length === 0) return null;
    
    const containerStyles = this.getActionContainerStyles();
    
    return (
      <div style={containerStyles}>
        {primaryActions.map(action => 
          this.renderActionItem(action, true)
        )}
      </div>
    );
  };

  /**
   * Render secondary actions
   */
  private renderSecondaryActions = (): React.ReactNode => {
    const { secondaryActions, actionLayout } = this.props;
    
    if (!secondaryActions || secondaryActions.length === 0) return null;
    
    const containerStyles = this.getActionContainerStyles();
    
    return (
      <div style={containerStyles}>
        {secondaryActions.map(action => 
          this.renderActionItem(action, false)
        )}
      </div>
    );
  };

  /**
   * Render call to action
   */
  private renderCallToAction = (): React.ReactNode => {
    const { theme, callToAction, variant } = this.props;
    
    if (!callToAction) return null;
    
    const buttonVariant = variant === 'prominent' ? 
      (callToAction.variant === 'primary' ? 'inverse' : 'outline') : 
      callToAction.variant || 'primary';
    
    return (
      <Button
        theme={theme}
        variant={buttonVariant}
        size="lg"
        onClick={callToAction.onClick}
        style={{
          fontWeight: theme.typography.fontWeight.semibold,
          padding: `${theme.spacing.md} ${theme.spacing.xl}`
        }}
      >
        {callToAction.icon && <span style={{ marginRight: theme.spacing.sm }}>{callToAction.icon}</span>}
        {callToAction.label}
      </Button>
    );
  };

  /**
   * Render user menu
   */
  private renderUserMenu = (): React.ReactNode => {
    const { theme, user } = this.props;
    const { userMenuOpen } = this.state;
    
    if (!user) return null;
    
    return (
      <div style={{ position: 'relative' }}>
        <Button
          theme={theme}
          variant="ghost"
          size="sm"
          onClick={this.handleUserMenuClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm
          }}
        >
          {user.avatar && (
            <img
              src={user.avatar}
              alt={user.name}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
          )}
          
          <div style={{ textAlign: 'left' }}>
            <Text
              theme={theme}
              variant="body2"
              weight="medium"
              color="primary"
            >
              {user.name}
            </Text>
            {user.email && (
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
              >
                {user.email}
              </Text>
            )}
          </div>
        </Button>
        
        {/* User Dropdown */}
        {userMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            background: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderRadius: theme.radius.md,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            minWidth: '200px',
            zIndex: 1000
          }}>
            <div style={{ padding: theme.spacing.sm }}>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Profile
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Settings
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Logout
              </Text>
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render actions section
   */
  private renderActionsSection = (): React.ReactNode => {
    const { theme, actionLayout } = this.props;
    
    const sectionStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.lg
    };
    
    if (actionLayout === 'vertical') {
      sectionStyles.flexDirection = 'column';
      sectionStyles.alignItems = 'flex-end';
    }
    
    return (
      <div style={sectionStyles}>
        {this.renderSecondaryActions()}
        {this.renderCallToAction()}
        {this.renderUserMenu()}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode => {
    const {
      theme,
      actionLayout,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const headerTheme = this.getTheme();

    // Generate styles
    const headerStyles = this.getHeaderStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    const contentStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      maxWidth: '1200px',
      margin: '0 auto',
      width: '100%'
    };

    if (actionLayout === 'vertical') {
      contentStyles.flexDirection = 'column';
      contentStyles.alignItems = 'stretch';
      contentStyles.gap = theme.spacing.lg;
    }

    return (
      <header
        className={combinedClassName}
        data-testid={testId}
        style={headerStyles}
      >
        <div style={contentStyles}>
          {/* Left Section: Logo, Title */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.lg,
            flex: actionLayout === 'vertical' ? 'none' : 1
          }}>
            {this.renderLogo()}
            {this.renderTitle()}
          </div>
          
          {/* Right Section: Primary Actions, Secondary Actions, CTA, User */}
          {actionLayout === 'vertical' ? (
            <>
              {this.renderPrimaryActions()}
              {this.renderActionsSection()}
            </>
          ) : (
            <>
              {this.renderPrimaryActions()}
              {this.renderActionsSection()}
            </>
          )}
        </div>
      </header>
    );
  }
}

export default ActionHeader;
