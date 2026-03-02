/** @jsx jsx */
import { css } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import type { IFooterProps, IFooterState } from './interfaces/IFooter';
import { createFooterLinkStyles, createFooterSectionStyles, createFooterStyles, createResponsiveStyles } from './styles/Footer.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

/**
 * Footer Organism Component
 * 
 * Enterprise-grade footer component with molecular composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Footer extends PureComponent<IFooterProps, IFooterState> {
  constructor(props: IFooterProps) {
    super(props);
    this.state = {
      isNewsletterSubscribed: false,
      contactFormVisible: false
    };
  }

  /**
   * Handle newsletter subscription
   */
  private handleNewsletterSubscribe = (email: string): void => {
    this.setState({ isNewsletterSubscribed: true });

    if (this.props.onNewsletterSubscribe) {
      this.props.onNewsletterSubscribe(email);
    }
  };

  /**
   * Toggle contact form visibility
   */
  private toggleContactForm = (): void => {
    this.setState(prevState => ({
      contactFormVisible: !prevState.contactFormVisible
    }));
  };

  /**
   * Get footer CSS classes
   */
  private getFooterClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className } = this.props;

    const baseStyles = createFooterStyles(theme, variant, size);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${className || ''}
    `;
  };

  /**
   * Render footer section
   */
  private renderSection = (section: any, index: number): ReactNode => {
    const { theme, size = 'md' } = this.props;

    if (!section || !section.items || section.items.length === 0) return null;

    const sectionStyles = createFooterSectionStyles(theme, size);

    return (
      <div
        key={section.id || `section-${index}`}
        className={css`
          ${sectionStyles}
          ${section.className || ''}
        `}
      >
        {section.title && (
          <h4 className={css`
            font-size: ${theme.typography.fontSize.md};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.md};
            text-transform: uppercase;
            letter-spacing: 0.05em;
          `}>
            {section.title}
          </h4>
        )}

        <div className={css`
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        `}>
          {section.items.map((item: any, itemIndex: number) => this.renderFooterItem(item, itemIndex))}
        </div>
      </div>
    );
  };

  /**
   * Render footer item
   */
  private renderFooterItem = (item: any, index: number): ReactNode => {
    const { theme } = this.props;

    if (item.type === 'link') {
      return this.renderFooterLink(item, index);
    }

    if (item.type === 'social') {
      return this.renderSocialLink(item, index);
    }

    if (item.type === 'newsletter') {
      return this.renderNewsletter(item, index);
    }

    if (item.type === 'contact') {
      return this.renderContactButton(item, index);
    }

    return null;
  };

  /**
   * Render footer link
   */
  private renderFooterLink = (item: any, index: number): ReactNode => {
    const { theme } = this.props;
    const linkStyles = createFooterLinkStyles(theme);

    return (
      <a
        key={item.id || `link-${index}`}
        href={item.href}
        className={css`
          ${linkStyles}
          ${item.className || ''}
        `}
        onClick={item.onClick}
      >
        {item.icon && (
          <span className={css`
            margin-right: ${theme.spacing.sm};
            display: flex;
            align-items: center;
          `}>
            {item.icon}
          </span>
        )}

        <span>{item.label}</span>
      </a>
    );
  };

  /**
   * Render social link
   */
  private renderSocialLink = (item: any, index: number): ReactNode => {
    const { theme } = this.props;
    const linkStyles = createFooterLinkStyles(theme);

    return (
      <a
        key={item.id || `social-${index}`}
        href={item.href}
        className={css`
          ${linkStyles}
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: ${theme.radius.full};
          background-color: ${theme.colors.neutral[100]};
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
          
          &:hover {
            background-color: ${theme.colors.neutral[200]};
            transform: translateY(-2px);
          }
        `}
        onClick={item.onClick}
        aria-label={item.label}
        target="_blank"
        rel="noopener noreferrer"
      >
        {item.icon}
      </a>
    );
  };

  /**
   * Render newsletter signup
   */
  private renderNewsletter = (item: any, index: number): ReactNode => {
    const { theme } = this.props;
    const { isNewsletterSubscribed } = this.state;

    return (
      <div
        key={item.id || `newsletter-${index}`}
        className={css`
          background-color: ${theme.colors.neutral[100]};
          padding: ${theme.spacing.lg};
          border-radius: ${theme.radius.md};
          border: 1px solid ${theme.colors.neutral[200]};
        `}
      >
        {item.title && (
          <h4 className={css`
            font-size: ${theme.typography.fontSize.md};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.md};
          `}>
            {item.title}
          </h4>
        )}

        {item.description && (
          <p className={css`
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
            margin-bottom: ${theme.spacing.md};
            line-height: 1.5;
          `}>
            {item.description}
          </p>
        )}

        {!isNewsletterSubscribed ? (
          <form
            className={css`
              display: flex;
              gap: ${theme.spacing.sm};
            `}
            onSubmit={(e: React.FormEvent) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const email = formData.get('email') as string;
              this.handleNewsletterSubscribe(email);
            }}
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className={css`
                flex: 1;
                padding: ${theme.spacing.sm} ${theme.spacing.md};
                border: 1px solid ${theme.colors.neutral[300]};
                border-radius: ${theme.radius.sm};
                font-size: ${theme.typography.fontSize.base};
                outline: none;
                
                &:focus {
                  border-color: ${theme.colors.brand[500]};
                  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                }
              `}
              required
            />

            <button
              type="submit"
              className={css`
                background-color: ${theme.colors.brand[500]};
                color: ${theme.colors.background.transparent};
                border: none;
                padding: ${theme.spacing.sm} ${theme.spacing.lg};
                border-radius: ${theme.radius.sm};
                font-weight: ${theme.typography.fontWeight.medium};
                cursor: pointer;
                transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                
                &:hover {
                  background-color: ${theme.colors.brand[600]};
                }
              `}
            >
              Subscribe
            </button>
          </form>
        ) : (
          <div className={css`
            text-align: center;
            color: ${theme.colors.semantic.success};
            font-weight: ${theme.typography.fontWeight.medium};
          `}>
            ✓ Successfully subscribed!
          </div>
        )}
      </div>
    );
  };

  /**
          className={css`
            display: flex;
            gap: ${theme.spacing.sm};
          `}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const email = formData.get('email') as string;
            this.handleNewsletterSubscribe(email);
          }}
        >
          <Input
            type="email"
            name="email"
            placeholder="Enter your email"
            className={css`
              flex: 1;
              padding: ${theme.spacing.sm} ${theme.spacing.md};
              border: 1px solid ${theme.colors.neutral[300]};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.base};
              outline: none;
              
              &:focus {
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
              }
            `}
            required
          />

          <Button
            variant="primary"
            size="md"
            theme={theme}
            className={css`
              background-color: ${theme.colors.brand[500]};
              color: ${theme.colors.background.transparent};
              border: none;
              padding: ${theme.spacing.sm} ${theme.spacing.lg};
              border-radius: ${theme.radius.sm};
              font-weight: ${theme.typography.fontWeight.medium};
              cursor: pointer;
              transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
              
              &:hover {
                background-color: ${theme.colors.brand[600]};
              }
            `}
          >
            Subscribe
          </Button>
        </form>
      ) : (
        <Text variant="body2" className={css`
          text-align: center;
          color: ${theme.colors.semantic.success};
          font-weight: ${theme.typography.fontWeight.medium};
        `}>
          Successfully subscribed!
        </Text>
      )}
    </Container>
  );
};

/**
 * Render contact button
 */
  private renderContactButton = (item: any, index: number): ReactNode => {
    const { theme } = this.props;
    const { contactFormVisible } = this.state;

    return (
      <Container
        key={item.id || `contact-${index}`}
        variant="default"
        className={css`
        text-align: center;
      `}
      >
        <Button
          variant="primary"
          size="md"
          theme={theme}
          className={css`
          background-color: ${theme.colors.brand[500]};
          color: ${theme.colors.background.transparent};
          border: none;
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border-radius: ${theme.radius.sm};
          font-weight: ${theme.typography.fontWeight.medium};
          cursor: pointer;
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
          
          &:hover {
            background-color: ${theme.colors.brand[600]};
          }
        `}
          onClick={this.toggleContactForm}
        >
          <Text variant="body2">{contactFormVisible ? 'Close Contact Form' : item.label}</Text>
        </Button>

        {contactFormVisible && item.form && (
          <Container variant="default" className={css`
          margin-top: ${theme.spacing.lg};
          padding: ${theme.spacing.lg};
          background-color: ${theme.colors.neutral[50]};
          border-radius: ${theme.radius.md};
          border: 1px solid ${theme.colors.neutral[200]};
        `}>
            {item.form}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render copyright
   */
  private renderCopyright = (): ReactNode => {
    const { theme, copyright } = this.props;

    if (!copyright) return null;

    return (
      <Container variant="default" className={css`
      text-align: center;
      padding: ${theme.spacing.lg} 0;
      border-top: 1px solid ${theme.colors.neutral[200]};
      margin-top: ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
    `}>
        <Text variant="caption"> {new Date().getFullYear()} {copyright}</Text>
      </Container>
    );
  };

  render(): ReactNode {
    const { theme, style, testId, sections, bottomContent } = this.props;

    return (
      <footer
        style={style}
        test-id={testId}
        className={this.getFooterClasses()}
        role="contentinfo"
      >
        <Container variant="default" className={css`
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 ${theme.spacing.xl};
      `}>
          {sections && sections.map((section: any, index: number) =>
            this.renderSection(section, index)
          )}

          {bottomContent && (
            <Container variant="default" className={css`
            border-top: 1px solid ${theme.colors.neutral[200]};
            margin-top: ${theme.spacing.xl};
            padding-top: ${theme.spacing.xl};
            text-align: center;
          `}>
              {bottomContent}
            </Container>
          )}

          {this.renderCopyright()}
        </Container>
      </footer>
    );
  }
}

export default Footer;
