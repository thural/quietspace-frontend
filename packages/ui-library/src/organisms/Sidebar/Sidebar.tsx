/** @jsx jsx */
import {css} from '@emotion/css';
import {PureComponent, ReactNode} from 'react';
import type {ISidebarProps, ISidebarState} from './interfaces/ISidebar';
import {createResponsiveStyles, createSidebarItemStyles, createSidebarStyles} from './styles/Sidebar.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Sidebar Organism Component
 *
 * Enterprise-grade sidebar navigation component with atomic composition.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 *
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class Sidebar extends PureComponent<ISidebarProps, ISidebarState> {
  constructor(props: ISidebarProps) {
    super(props);
    this.state = {
      isCollapsed: props.defaultCollapsed || false,
      activeItem: props.defaultActiveItem || null,
      isMobileOpen: false
    };
  }

  /**
   * Toggle sidebar collapse state
   */
  private handleToggleCollapse = (): void => {
    this.setState(prevState => ({
      isCollapsed: !prevState.isCollapsed
    }));
  };

  /**
   * Handle sidebar item click
   */
  private handleItemClick = (itemId: string): void => {
    this.setState({ activeItem: itemId });

    if (this.props.onItemClick) {
      this.props.onItemClick(itemId);
    }
  };

  /**
   * Toggle mobile menu
   */
  private handleMobileToggle = (): void => {
    this.setState(prevState => ({
      isMobileOpen: !prevState.isMobileOpen
    }));
  };

  /**
   * Get sidebar CSS classes
   */
  private getSidebarClasses = (): string => {
    const { theme, variant, size = 'md', position = 'left', className } = this.props;
    const { isCollapsed, isMobileOpen } = this.state;

    const baseStyles = createSidebarStyles(theme, variant || 'default', size, position, isCollapsed);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${isCollapsed && css`
        transform: ${position === 'left' ? 'translateX(-100%)' : 'translateX(100%)'};
        ${position === 'left' ? 'margin-right' : 'margin-left'}: 0;
      `}
      ${isMobileOpen && css`
        transform: translateX(0);
      `}
      ${className || ''}
    `;
  };

  /**
   * Render sidebar item
   */
  private renderItem = (item: any): ReactNode => {
    const { theme, size = 'md' } = this.props;
    const { activeItem } = this.state;
    const isActive = activeItem === item.id;

    const itemStyles = createSidebarItemStyles(theme, size, isActive);

    return (
      <Container
        key={item.id}
        variant="default"
        className={css`
          ${itemStyles}
          cursor: pointer;
          transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};

          &:hover {
            background-color: ${theme.colors.neutral[100]};
          }

          ${isActive && css`
            background-color: ${theme.colors.brand[500]};
            color: ${theme.colors.background.transparent};

            &::before {
              content: '';
              position: absolute;
              left: 0;
              top: 50%;
              transform: translateY(-50%);
              width: 3px;
              height: 20px;
              background-color: ${theme.colors.brand[600]};
              border-radius: 0 ${theme.radius.sm} ${theme.radius.sm} 0;
            }
          `}
        `}
        onClick={() => this.handleItemClick(item.id)}
      >
        {item.icon && (
          <Text variant="body2" className={css`
            margin-right: ${theme.spacing.sm};
            display: flex;
            align-items: center;
          `}>
            {item.icon}
          </Text>
        )}

        <Text variant="body2" className={css`
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        `}>
          {item.label}
        </Text>

        {item.badge && (
          <StatusIndicator
            theme={theme}
            status="info"
            text={item.badge.toString()}
            position="inline"
            size="xs"
            variant="solid"
            className={css`
              margin-left: ${theme.spacing.sm};
            `}
          />
        )}
      </Container>
    );
  };

  /**
   * Render sidebar header
   */
  private renderHeader = (): ReactNode => {
    const { theme, title, logo, showToggle = true } = this.props;
    const { isCollapsed } = this.state;

    if (!title && !logo) return null;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        border-bottom: 1px solid ${theme.colors.neutral[200]};
        display: flex;
        align-items: center;
        justify-content: space-between;
        background-color: ${theme.colors.neutral[50]};
      `}>
        <Container variant="default" className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
        `}>
          {logo && (
            <Container variant="default" className={css`
              width: 32px;
              height: 32px;
              display: flex;
              align-items: center;
              justify-content: center;
            `}>
              <Image
                theme={theme}
                src={logo}
                alt={title || 'Logo'}
                fit="contain"
                className="sidebar-logo"
              />
            </Container>
          )}

          {title && !isCollapsed && (
            <Text variant="h3" className={css`
              margin: 0;
              font-size: ${theme.typography.fontSize.lg};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${theme.colors.text.primary};
            `}>
              {title}
            </Text>
          )}
        </Container>

        {showToggle && (
          <Button
            variant="ghost"
            size="sm"
            theme={theme}
            onClick={this.handleToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={css`
              padding: ${theme.spacing.sm};
              display: flex;
              align-items: center;
              justify-content: center;
            `}
          >
            <Text variant="body2">
              {isCollapsed ? '→' : '←'}
            </Text>
          </Button>
        )}
      </Container>
    );
  };

  /**
   * Render sidebar content
   */
  private renderContent = (): ReactNode => {
    const { items, children, theme } = this.props;
    const { isCollapsed } = this.state;

    return (
      <Container variant="default" className={css`
        flex: 1;
        overflow-y: auto;
        padding: ${theme.spacing.md} 0;
      `}>
        {items && items.map(item => this.renderItem(item))}
        {children && !isCollapsed && children}
      </Container>
    );
  };

  /**
   * Render mobile overlay
   */
  private renderMobileOverlay = (): ReactNode => {
    const { theme } = this.props;
    const { isMobileOpen } = this.state;

    return (
      <Container
        variant="default"
        className={css`
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          opacity: ${isMobileOpen ? 1 : 0};
          visibility: ${isMobileOpen ? 'visible' : 'hidden'};
          transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
        `}
        onClick={this.handleMobileToggle}
      />
    );
  };

  /**
   * Render mobile toggle button
   */
  private renderMobileToggle = (): ReactNode => {
    const { theme } = this.props;
    const { isMobileOpen } = this.state;

    return (
      <Button
        variant="primary"
        size="sm"
        theme={theme}
        className={css`
          position: fixed;
          top: ${theme.spacing.lg};
          left: ${theme.spacing.lg};
          z-index: 1001;
          background-color: ${theme.colors.brand[500]};
          color: ${theme.colors.background.transparent};
          border: none;
          padding: ${theme.spacing.sm};
          border-radius: ${theme.radius.sm};
          cursor: pointer;
          display: none;

          @media (max-width: ${theme.breakpoints.md}) {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        `}
        onClick={this.handleMobileToggle}
        aria-label="Toggle sidebar menu"
      >
        <Text variant="body2">
          {isMobileOpen ? '✕' : '☰'}
        </Text>
      </Button>
    );
  };

  render(): ReactNode {
    const { theme, style, testId, position = 'left' } = this.props;
    const { isCollapsed } = this.state;

    return (
      <Container>
        {this.renderMobileToggle()}
        {this.renderMobileOverlay()}

        <Container
          variant="default"
          as="aside"
          style={style}
          testId={testId}
          className={this.getSidebarClasses()}
          aria-label="Sidebar navigation"
          aria-expanded={!isCollapsed}
        >
          {this.renderHeader()}
          {this.renderContent()}
        </Container>
      </Container>
    );
  }
}

export default Sidebar;
