/**
 * Mega Footer Component
 * 
 * Enterprise-grade comprehensive footer with multiple sections,
 * rich content, and extensive theming.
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
 * Footer Section Item
 */
export interface IFooterSectionItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item href */
  href?: string;
  /** Item description */
  description?: string;
  /** Item icon */
  icon?: React.ReactNode;
  /** On click handler */
  onClick?: () => void;
}

/**
 * Footer Section
 */
export interface IFooterSection {
  /** Section ID */
  id: string;
  /** Section title */
  title: string;
  /** Section items */
  items: IFooterSectionItem[];
  /** Section type */
  type?: 'links' | 'contact' | 'newsletter' | 'apps';
}

/**
 * Mega Footer Props
 */
export interface IMegaFooterProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Company information */
  company?: {
    name: string;
    logo?: React.ReactNode;
    description?: string;
    address?: string;
    phone?: string;
    email?: string;
  };
  
  /** Footer sections */
  sections?: IFooterSection[];
  
  /** Newsletter configuration */
  newsletter?: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
    onSubmit?: (email: string) => void;
  };
  
  /** App store links */
  appStores?: Array<{
    platform: string;
    href?: string;
    icon: React.ReactNode;
    onClick?: () => void;
  }>;
  
  /** Social links */
  socialLinks?: Array<{
    platform: string;
    href?: string;
    icon: React.ReactNode;
    onClick?: () => void;
  }>;
  
  /** Legal links */
  legalLinks?: Array<{
    label: string;
    href?: string;
    onClick?: () => void;
  }>;
  
  /** Copyright text */
  copyright?: string;
  
  /** Footer size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Footer variant */
  variant?: 'default' | 'inverted' | 'gradient';
  
  /** Layout columns */
  columns?: number;
  
  /** Show company info */
  showCompanyInfo?: boolean;
  
  /** Show newsletter */
  showNewsletter?: boolean;
  
  /** Show app stores */
  showAppStores?: boolean;
  
  /** Show social links */
  showSocialLinks?: boolean;
  
  /** Show legal links */
  showLegalLinks?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Mega Footer Component
 * 
 * A comprehensive mega footer that provides multiple sections,
 * rich content, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class MegaFooter extends React.PureComponent<IMegaFooterProps, { 
  newsletterEmail: string;
}> {
  static defaultProps: Partial<IMegaFooterProps> = {
    size: 'md',
    variant: 'default',
    columns: 4,
    showCompanyInfo: true,
    showNewsletter: true,
    showAppStores: false,
    showSocialLinks: true,
    showLegalLinks: true,
    copyright: `© ${new Date().getFullYear()} Company. All rights reserved.`,
    testId: 'mega-footer'
  };

  /**
   * Component state
   */
  public state = {
    newsletterEmail: ''
  };

  /**
   * Handle newsletter submit
   */
  private handleNewsletterSubmit = (): void => {
    const { newsletter } = this.props;
    const { newsletterEmail } = this.state;
    
    if (newsletter && newsletterEmail) {
      if (newsletter.onSubmit) {
        newsletter.onSubmit(newsletterEmail);
      }
      this.setState({ newsletterEmail: '' });
    }
  };

  /**
   * Handle newsletter email change
   */
  private handleNewsletterEmailChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ newsletterEmail: event.target.value });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IMegaFooterProps): boolean => {
    if (!props.theme) {
      console.warn('MegaFooter: theme prop is required');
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
    const { theme, size, variant } = this.props;
    
    const baseStyles = createFooterStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        backgroundColor: theme.colors.background.secondary,
        color: theme.colors.text.primary
      },
      inverted: {
        backgroundColor: theme.colors.text.primary,
        color: theme.colors.text.inverse || '#ffffff'
      },
      gradient: {
        background: `linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#3b82f6'}, ${theme.colors.brand?.['600'] || '#2563eb'})`,
        color: theme.colors.text.inverse || '#ffffff'
      }
    };
    
    return {
      ...baseStyles,
      ...variantStyles[variant || 'default'],
      padding: `${theme.spacing.xl} ${theme.spacing.xl}`
    };
  };

  /**
   * Get text color based on variant
   */
  private getTextColor = (): string => {
    const { theme, variant } = this.props;
    
    return variant === 'inverted' || variant === 'gradient' ? 
      (theme.colors.text.inverse || '#ffffff') : 
      theme.colors.text.primary;
  };

  /**
   * Get secondary text color
   */
  private getSecondaryTextColor = (): string => {
    const { theme, variant } = this.props;
    
    return variant === 'inverted' || variant === 'gradient' ? 
      (theme.colors.text.inverse || '#ffffff') : 
      theme.colors.text.secondary;
  };

  /**
   * Render company section
   */
  private renderCompanySection = (): React.ReactNode => {
    const { theme, company, showCompanyInfo } = this.props;
    
    if (!showCompanyInfo || !company) return null;
    
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        {/* Logo */}
        {company.logo && (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {company.logo}
          </div>
        )}
        
        {/* Company Name */}
        <Text
          theme={theme}
          variant="h5"
          weight="bold"
          color={this.getTextColor()}
        >
          {company.name}
        </Text>
        
        {/* Company Description */}
        {company.description && (
          <Text
            theme={theme}
            variant="body2"
            color={this.getSecondaryTextColor()}
            style={{ lineHeight: 1.6 }}
          >
            {company.description}
          </Text>
        )}
        
        {/* Contact Information */}
        {(company.address || company.phone || company.email) && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing.sm
          }}>
            {company.address && (
              <Text
                theme={theme}
                variant="body2"
                color={this.getSecondaryTextColor()}
              >
                📍 {company.address}
              </Text>
            )}
            {company.phone && (
              <Text
                theme={theme}
                variant="body2"
                color={this.getSecondaryTextColor()}
              >
                📞 {company.phone}
              </Text>
            )}
            {company.email && (
              <Text
                theme={theme}
                variant="body2"
                color={this.getSecondaryTextColor()}
              >
                ✉️ {company.email}
              </Text>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render footer section
   */
  private renderFooterSection = (section: IFooterSection): React.ReactNode => {
    const { theme } = this.props;
    
    return (
      <div key={section.id} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        {/* Section Title */}
        <Text
          theme={theme}
          variant="h6"
          weight="semibold"
          color={this.getTextColor()}
        >
          {section.title}
        </Text>
        
        {/* Section Items */}
        {section.type === 'links' && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing.sm
          }}>
            {section.items.map(item => (
              <Button
                key={item.id}
                theme={theme}
                variant="ghost"
                size="sm"
                href={item.href}
                onClick={item.onClick}
                style={{
                  color: this.getSecondaryTextColor(),
                  padding: 0,
                  textAlign: 'left',
                  justifyContent: 'flex-start',
                  textDecoration: 'none',
                  ':hover': {
                    color: this.getTextColor(),
                    textDecoration: 'underline'
                  }
                }}
              >
                {item.icon && <span style={{ marginRight: theme.spacing.sm }}>{item.icon}</span>}
                {item.title}
              </Button>
            ))}
          </div>
        )}
        
        {/* Contact Section */}
        {section.type === 'contact' && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing.sm
          }}>
            {section.items.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: theme.spacing.sm
              }}>
                {item.icon && (
                  <span style={{ marginTop: '2px' }}>
                    {item.icon}
                  </span>
                )}
                <div>
                  <Text
                    theme={theme}
                    variant="body2"
                    weight="medium"
                    color={this.getTextColor()}
                  >
                    {item.title}
                  </Text>
                  {item.description && (
                    <Text
                      theme={theme}
                      variant="caption"
                      color={this.getSecondaryTextColor()}
                    >
                      {item.description}
                    </Text>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render newsletter section
   */
  private renderNewsletterSection = (): React.ReactNode => {
    const { theme, newsletter, showNewsletter } = this.props;
    const { newsletterEmail } = this.state;
    
    if (!showNewsletter || !newsletter) return null;
    
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        {/* Newsletter Title */}
        <Text
          theme={theme}
          variant="h6"
          weight="semibold"
          color={this.getTextColor()}
        >
          {newsletter.title}
        </Text>
        
        {/* Newsletter Description */}
        <Text
          theme={theme}
          variant="body2"
          color={this.getSecondaryTextColor()}
          style={{ lineHeight: 1.6 }}
        >
          {newsletter.description}
        </Text>
        
        {/* Newsletter Form */}
        <div style={{
          display: 'flex',
          gap: theme.spacing.sm,
          flexDirection: 'column'
        }}>
          <input
            type="email"
            placeholder={newsletter.placeholder}
            value={newsletterEmail}
            onChange={this.handleNewsletterEmailChange}
            style={{
              padding: theme.spacing.md,
              border: `1px solid ${theme.colors.border.primary}`,
              borderRadius: theme.radius.md,
              backgroundColor: theme.colors.background.primary,
              color: theme.colors.text.primary,
              fontSize: theme.typography.fontSize.md
            }}
          />
          <Button
            theme={theme}
            variant="primary"
            size="md"
            onClick={this.handleNewsletterSubmit}
            disabled={!newsletterEmail}
          >
            {newsletter.buttonText}
          </Button>
        </div>
      </div>
    );
  };

  /**
   * Render app stores section
   */
  private renderAppStoresSection = (): React.ReactNode => {
    const { theme, appStores, showAppStores } = this.props;
    
    if (!showAppStores || !appStores || appStores.length === 0) return null;
    
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text
          theme={theme}
          variant="h6"
          weight="semibold"
          color={this.getTextColor()}
        >
          Download Our App
        </Text>
        
        <div style={{
          display: 'flex',
          gap: theme.spacing.md,
          flexWrap: 'wrap'
        }}>
          {appStores.map((app, index) => (
            <Button
              key={index}
              theme={theme}
              variant="outline"
              size="sm"
              href={app.href}
              onClick={app.onClick}
              style={{
                color: this.getTextColor(),
                borderColor: this.getTextColor(),
                backgroundColor: 'transparent',
                ':hover': {
                  backgroundColor: this.getTextColor(),
                  color: variant === 'inverted' || variant === 'gradient' ? 
                    theme.colors.text.primary : 
                    theme.colors.text.inverse || '#ffffff'
                }
              }}
            >
              {app.icon}
            </Button>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render social links section
   */
  private renderSocialLinksSection = (): React.ReactNode => {
    const { theme, socialLinks, showSocialLinks } = this.props;
    
    if (!showSocialLinks || !socialLinks || socialLinks.length === 0) return null;
    
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text
          theme={theme}
          variant="h6"
          weight="semibold"
          color={this.getTextColor()}
        >
          Follow Us
        </Text>
        
        <div style={{
          display: 'flex',
          gap: theme.spacing.md
        }}>
          {socialLinks.map((social, index) => (
            <Button
              key={index}
              theme={theme}
              variant="outline"
              size="sm"
              href={social.href}
              onClick={social.onClick}
              style={{
                color: this.getTextColor(),
                borderColor: this.getTextColor(),
                backgroundColor: 'transparent',
                borderRadius: theme.radius.full,
                minWidth: 'auto',
                padding: theme.spacing.sm,
                ':hover': {
                  backgroundColor: this.getTextColor(),
                  color: variant === 'inverted' || variant === 'gradient' ? 
                    theme.colors.text.primary : 
                    theme.colors.text.inverse || '#ffffff'
                }
              }}
              title={social.platform}
            >
              {social.icon}
            </Button>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render bottom section
   */
  private renderBottomSection = (): React.ReactNode => {
    const { theme, legalLinks, copyright, showLegalLinks } = this.props;
    
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: theme.spacing.lg,
        marginTop: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.primary}`,
        flexWrap: 'wrap',
        gap: theme.spacing.md
      }}>
        {/* Copyright */}
        <Text
          theme={theme}
          variant="caption"
          color={this.getSecondaryTextColor()}
        >
          {copyright}
        </Text>
        
        {/* Legal Links */}
        {showLegalLinks && legalLinks && legalLinks.length > 0 && (
          <div style={{
            display: 'flex',
            gap: theme.spacing.lg,
            flexWrap: 'wrap'
          }}>
            {legalLinks.map((link, index) => (
              <Button
                key={index}
                theme={theme}
                variant="ghost"
                size="xs"
                href={link.href}
                onClick={link.onClick}
                style={{
                  color: this.getSecondaryTextColor(),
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
        )}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      columns,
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
          {/* Main Content */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns || 4}, 1fr)`,
            gap: theme.spacing.xl,
            marginBottom: theme.spacing.xl
          }}>
            {/* Company Section */}
            {this.renderCompanySection()}
            
            {/* Footer Sections */}
            {this.props.sections?.map(section => 
              this.renderFooterSection(section)
            )}
            
            {/* Newsletter Section */}
            {this.renderNewsletterSection()}
            
            {/* App Stores Section */}
            {this.renderAppStoresSection()}
            
            {/* Social Links Section */}
            {this.renderSocialLinksSection()}
          </div>
          
          {/* Bottom Section */}
          {this.renderBottomSection()}
        </div>
      </footer>
    );
  }
}

export default MegaFooter;
