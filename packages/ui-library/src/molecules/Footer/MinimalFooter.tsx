/**
 * Minimal Footer Component
 * 
 * Enterprise-grade minimal footer with clean design,
 * essential links, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createFooterStyles,
  createResponsiveStyles,
  createFooterAnimations
} from './styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Minimal Footer Props
 */
export interface IMinimalFooterProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Company name */
  companyName?: string;
  
  /** Company logo */
  logo?: React.ReactNode;
  
  /** Copyright text */
  copyright?: string;
  
  /** Essential links */
  links?: Array<{
    label: string;
    href?: string;
    onClick?: () => void;
  }>;
  
  /** Social links */
  socialLinks?: Array<{
    platform: string;
    href?: string;
    icon: React.ReactNode;
    onClick?: () => void;
  }>;
  
  /** Footer size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Footer variant */
  variant?: 'default' | 'inverted' | 'bordered';
  
  /** Layout style */
  layout?: 'horizontal' | 'vertical' | 'centered';
  
  /** Show logo */
  showLogo?: boolean;
  
  /** Show copyright */
  showCopyright?: boolean;
  
  /** Show links */
  showLinks?: boolean;
  
  /** Show social links */
  showSocialLinks?: boolean;
  
  /** Divider */
  showDivider?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Minimal Footer Component
 * 
 * A comprehensive minimal footer that provides clean design,
 * essential links, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class MinimalFooter extends React.PureComponent<IMinimalFooterProps> {
  static defaultProps: Partial<IMinimalFooterProps> = {
    companyName: 'Company',
    copyright: `© ${new Date().getFullYear()} Company. All rights reserved.`,
    size: 'md',
    variant: 'default',
    layout: 'horizontal',
    showLogo: true,
    showCopyright: true,
    showLinks: true,
    showSocialLinks: true,
    showDivider: false,
    testId: 'minimal-footer'
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IMinimalFooterProps): boolean => {
    if (!props.theme) {
      console.warn('MinimalFooter: theme prop is required');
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
   * Get footer styles
   */
  private getFooterStyles = (): React.CSSProperties => {
    const { theme, size, variant, showDivider } = this.props;
    
    const baseStyles = createFooterStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        backgroundColor: theme.colors.background.primary,
        color: theme.colors.text.primary,
        borderTop: showDivider ? `1px solid ${theme.colors.border.primary}` : 'none'
      },
      inverted: {
        backgroundColor: theme.colors.text.primary,
        color: theme.colors.text.inverse || '#ffffff',
        borderTop: showDivider ? `1px solid ${theme.colors.border.secondary}` : 'none'
      },
      bordered: {
        backgroundColor: theme.colors.background.primary,
        color: theme.colors.text.primary,
        borderTop: `2px solid ${theme.colors.brand?.['500'] || '#3b82f6'}`
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[variant || 'default'],
      padding: `${theme.spacing.lg} ${theme.spacing.xl}`
    };
  };

  /**
   * Get content styles
   */
  private getContentStyles = (): React.CSSProperties => {
    const { theme, layout } = this.props;
    
    const layoutStyles: Record<string, React.CSSProperties> = {
      horizontal: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      vertical: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: theme.spacing.lg
      },
      centered: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: theme.spacing.md
      }
    };
    
    return layoutStyles[layout || 'horizontal'] || layoutStyles.horizontal;
  };

  /**
   * Get text color based on variant
   */
  private getTextColor = (): string => {
    const { theme, variant } = this.props;
    
    return variant === 'inverted' ? 
      (theme.colors.text.inverse || '#ffffff') : 
      theme.colors.text.secondary;
  };

  /**
   * Render logo section
   */
  private renderLogo = (): React.ReactNode => {
    const { theme, logo, showLogo, companyName } = this.props;
    
    if (!showLogo) return null;
    
    if (logo) {
      return (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {logo}
        </div>
      );
    }
    
    return (
      <Text
        theme={theme}
        variant="h5"
        weight="bold"
        color={this.getTextColor()}
      >
        {companyName}
      </Text>
    );
  };

  /**
   * Render links section
   */
  private renderLinks = (): React.ReactNode => {
    const { theme, links, showLinks, layout } = this.props;
    
    if (!showLinks || !links || links.length === 0) return null;
    
    const linksContainerStyles: React.CSSProperties = {
      display: 'flex',
      gap: theme.spacing.lg,
      ...(layout === 'vertical' ? { flexDirection: 'column', alignItems: 'center' } : {}),
      ...(layout === 'centered' ? { justifyContent: 'center' } : {})
    };
    
    return (
      <div style={linksContainerStyles}>
        {links.map((link, index) => (
          <Button
            key={index}
            theme={theme}
            variant="ghost"
            size="sm"
            href={link.href}
            onClick={link.onClick}
            style={{
              color: this.getTextColor(),
              padding: 0,
              textDecoration: 'none',
              ':hover': {
                textDecoration: 'underline'
              }
            }}
          >
            {link.label}
          </Button>
        ))}
      </div>
    );
  };

  /**
   * Render social links
   */
  private renderSocialLinks = (): React.ReactNode => {
    const { theme, socialLinks, showSocialLinks } = this.props;
    
    if (!showSocialLinks || !socialLinks || socialLinks.length === 0) return null;
    
    return (
      <div style={{
        display: 'flex',
        gap: theme.spacing.md,
        alignItems: 'center'
      }}>
        {socialLinks.map((social, index) => (
          <Button
            key={index}
            theme={theme}
            variant="ghost"
            size="sm"
            href={social.href}
            onClick={social.onClick}
            style={{
              color: this.getTextColor(),
              padding: theme.spacing.sm,
              borderRadius: theme.radius.full,
              minWidth: 'auto',
              ':hover': {
                backgroundColor: theme.colors.background.secondary
              }
            }}
            title={social.platform}
          >
            {social.icon}
          </Button>
        ))}
      </div>
    );
  };

  /**
   * Render copyright section
   */
  private renderCopyright = (): React.ReactNode => {
    const { theme, copyright, showCopyright, layout } = this.props;
    
    if (!showCopyright || !copyright) return null;
    
    return (
      <Text
        theme={theme}
        variant="caption"
        color={this.getTextColor()}
        style={{
          ...(layout === 'centered' ? { textAlign: 'center' } : {})
        }}
      >
        {copyright}
      </Text>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const footerTheme = this.getTheme();

    // Generate styles
    const footerStyles = this.getFooterStyles();
    const contentStyles = this.getContentStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <footer
        className={combinedClassName}
        data-testid={testId}
        style={footerStyles}
      >
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          <div style={contentStyles}>
            {/* Logo Section */}
            {this.renderLogo()}
            
            {/* Links Section */}
            {this.renderLinks()}
            
            {/* Social Links Section */}
            {this.renderSocialLinks()}
          </div>
          
          {/* Copyright Section */}
          {this.renderCopyright()}
        </div>
      </footer>
    );
  }
}

export default MinimalFooter;
