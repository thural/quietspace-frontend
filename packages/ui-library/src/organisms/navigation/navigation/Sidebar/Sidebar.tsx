import { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ISidebarProps, ISidebarSection, ISidebarState } from './interfaces';
import {
  sidebarContainerStyles,
  sidebarLogoStyles,
  sidebarLogoImageStyles,
  sidebarLogoTextStyles,
  sidebarUserStyles,
  sidebarUserAvatarStyles,
  sidebarUserInfoStyles,
  sidebarUserNameStyles,
  sidebarUserEmailStyles,
  sidebarContentStyles,
  sidebarSectionStyles,
  sidebarSectionHeaderStyles,
  sidebarSectionTitleContentStyles,
  sidebarSectionIconStyles,
  sidebarSectionTitleStyles,
  sidebarSectionArrowStyles,
  sidebarSectionContentStyles,
  sidebarSectionItemStyles,
  sidebarSectionItemLinkStyles,
  sidebarSectionItemIconStyles,
  sidebarFooterStyles,
  sidebarToggleStyles,
  sidebarResponsiveStyles
} from './styles';

// Define IMenuItem interface locally to avoid circular dependency
interface IMenuItem {
  key: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  disabled?: boolean;
  active?: boolean;
  children?: IMenuItem[];
  type?: 'item' | 'divider' | 'group';
  groupTitle?: string;
  onClick?: (item: IMenuItem) => void;
  render?: (item: IMenuItem) => ReactNode;
}

/**
 * Sidebar Component
 * 
 * Enterprise-grade sidebar navigation with comprehensive theme integration,
 * collapsible sections, user info, and responsive design.
 */
export class Sidebar extends PureComponent<ISidebarProps, ISidebarState> {
  static defaultProps: Partial<ISidebarProps> = {
    width: 280,
    collapsed: false,
    fixed: true,
    position: 'left',
    size: 'medium',
    showLogo: true,
  };

  private sidebarRef: RefObject<HTMLDivElement | null>;

  constructor(props: ISidebarProps) {
    super(props);

    this.state = {
      collapsedSections: new Set(
        props.sections
          .filter(section => section.defaultCollapsed)
          .map(section => section.key)
      ),
    };

    this.sidebarRef = createRef();
  }

  /**
   * Handle sidebar collapse
   */
  private handleCollapse = (): void => {
    const { onCollapse } = this.props;

    if (onCollapse) {
      onCollapse(!this.props.collapsed);
    }
  };

  /**
   * Handle section toggle
   */
  private handleSectionToggle = (sectionKey: string): void => {
    const { onSectionToggle } = this.props;

    this.setState(prevState => {
      const newCollapsedSections = new Set(prevState.collapsedSections);

      if (newCollapsedSections.has(sectionKey)) {
        newCollapsedSections.delete(sectionKey);
      } else {
        newCollapsedSections.add(sectionKey);
      }

      return { collapsedSections: newCollapsedSections };
    }, () => {
      if (onSectionToggle) {
        onSectionToggle(sectionKey, !this.state.collapsedSections.has(sectionKey));
      }
    });
  };

  /**
   * Render logo
   */
  private renderLogo = (): ReactNode => {
    const { logo, showLogo, collapsed } = this.props;
    const theme = (this.props.theme as ThemeTokens) || ({} as ThemeTokens);

    if (!showLogo || !logo) return null;

    const logoContent = (
      <div className={sidebarLogoStyles(theme, collapsed)}>
        <img src={logo.src} alt={logo.alt} className={sidebarLogoImageStyles(theme)} />
        {!collapsed && (
          <span className={sidebarLogoTextStyles(theme, collapsed)}>QuietSpace</span>
        )}
      </div>
    );

    return logo.href ? (
      <a href={logo.href} className={sidebarLogoStyles(theme, collapsed)}>
        {logoContent}
      </a>
    ) : (
      <div className={sidebarLogoStyles(theme, collapsed)}>
        {logoContent}
      </div>
    );
  };

  /**
   * Render user info
   */
  private renderUser = (): ReactNode => {
    const { user, collapsed } = this.props;
    const theme = (this.props.theme as ThemeTokens) || ({} as ThemeTokens);

    if (!user) return null;

    const userContent = (
      <div className={sidebarUserStyles(theme, collapsed)}>
        {user.avatar && (
          <img src={user.avatar} alt={user.name} className={sidebarUserAvatarStyles(theme)} />
        )}
        {!collapsed && (
          <div className={sidebarUserInfoStyles(theme, collapsed)}>
            <div className={sidebarUserNameStyles(theme, collapsed)}>{user.name}</div>
            {user.email && (
              <div className={sidebarUserEmailStyles(theme, collapsed)}>{user.email}</div>
            )}
          </div>
        )}
      </div>
    );

    return user.href ? (
      <a href={user.href} className={sidebarUserStyles(theme, collapsed)}>
        {userContent}
      </a>
    ) : (
      <div css={sidebarUserStyles(theme, collapsed)}>
        {userContent}
      </div>
    );
  };

  /**
   * Render section
   */
  private renderSection = (section: ISidebarSection): ReactNode => {
    const { collapsedSections } = this.state;
    const { collapsed, size = 'medium' } = this.props;
    const isCollapsed = collapsedSections.has(section.key);
    const theme = (this.props.theme as ThemeTokens) || ({} as ThemeTokens);

    return (
      <div key={section.key} className={sidebarSectionStyles(theme, collapsed)}>
        <div
          className={sidebarSectionHeaderStyles(theme, collapsed, section.collapsible || false)}
          onClick={() => section.collapsible && this.handleSectionToggle(section.key)}
        >
          <div className={sidebarSectionTitleContentStyles(theme, collapsed)}>
            {section.icon && (
              <span className={sidebarSectionIconStyles(theme, size)}>
                {section.icon}
              </span>
            )}
            <span className={sidebarSectionTitleStyles(theme, size as string)}>{section.title}</span>
          </div>
        </div>
        {section.items && (
          <div>
            {section.items.map(item => (
              <div key={item.key} className={sidebarSectionStyles(theme, collapsed)}>
                {item.href ? (
                  <a href={item.href} className={sidebarSectionStyles(theme, collapsed)}>
                    {item.icon && (
                      <span className={sidebarSectionIconStyles(theme, size)}>
                        {item.icon}
                      </span>
                    )}
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <span className={sidebarSectionStyles(theme, collapsed)}>
                    {item.icon && (
                      <span className={sidebarSectionIconStyles(theme, size)}>
                        {item.icon}
                      </span>
                    )}
                    <span>{item.label}</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render toggle button
   */
  private renderToggleButton = (): ReactNode => {
    const { collapsed, position = 'left' } = this.props;
    const theme = (this.props.theme as ThemeTokens) || ({} as ThemeTokens);

    return (
      <button
        className={sidebarToggleStyles(theme, position, collapsed)}
        onClick={this.handleCollapse}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <span>
          {collapsed ? '→' : '←'}
        </span>
      </button>
    );
  };

  override render(): ReactNode {
    const {
      sections,
      collapsed,
      fixed,
      position = 'left',
      width,
      size = 'medium',
      showLogo,
      logo,
      user,
      footer,
      theme,
      className,
      testId,
      id,
      onClick,
      style,
    } = this.props;

    const currentTheme = theme || ({} as ThemeTokens);

    const sidebarStyle = {
      width: collapsed ?
        (size === 'small' ? 60 : size === 'large' ? 100 : 80) :
        width,
      ...style,
    };

    return (
      <>
        <div
          ref={this.sidebarRef}
          className={`${sidebarContainerStyles(currentTheme, position, this.props.theme as string, size, collapsed, fixed)} ${sidebarResponsiveStyles(currentTheme)}`}
          data-testid={testId}
          id={id?.toString()}
          onClick={onClick}
          style={sidebarStyle}
          data-collapsed={collapsed}
        >
          {this.renderLogo()}

          <div className={sidebarContentStyles(currentTheme)}>
            {this.renderUser()}

            <div>
              {sections.map(section => this.renderSection(section))}
            </div>
          </div>

          {footer && (
            <div className={sidebarFooterStyles(currentTheme, collapsed)}>
              {footer}
            </div>
          )}
        </div>

        {fixed && this.renderToggleButton()}
      </>
    );
  }
}

export default Sidebar;
