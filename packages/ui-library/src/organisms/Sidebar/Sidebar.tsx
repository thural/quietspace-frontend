/** @jsx jsx */
import { css } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import type { ISidebarProps, ISidebarState } from './interfaces/ISidebar';
import { createResponsiveStyles, createSidebarItemStyles, createSidebarStyles } from './styles/Sidebar.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';

/**
 * Sidebar Organism Component
 * 
 * Enterprise-grade sidebar navigation component with molecular composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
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
      <div
        key={item.id}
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
          <span className={css`
            margin-right: ${theme.spacing.sm};
            display: flex;
            align-items: center;
          `}>
            {item.icon}
          </span>
        )}

        <span className={css`
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        `}>
          {item.label}
        </span>

        {item.badge && (
          <span className={css`
            background-color: ${theme.colors.semantic.error};
            color: ${theme.colors.background.transparent};
            font-size: ${theme.typography.fontSize.xs};
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border-radius: ${theme.radius.full};
            margin-left: ${theme.spacing.sm};
          `}>
            {item.badge}
          </span>
        )}
      </div>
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
      <div className={css`
        padding: ${theme.spacing.lg};
        border-bottom: 1px solid ${theme.colors.neutral[200]};
        display: flex;
        align-items: center;
        justify-content: space-between;
        background-color: ${theme.colors.neutral[50]};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
        `}>
          {logo && (
            <div className={css`
              width: 32px;
              height: 32px;
              display: flex;
              align-items: center;
              justify-content: center;
            `}>
              {logo}
            </div>
          )}

          {title && !isCollapsed && (
            <h3 className={css`
              margin: 0;
              font-size: ${theme.typography.fontSize.lg};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${theme.colors.text.primary};
            `}>
              {title}
            </h3>
          )}
        </div>

        {showToggle && (
          <button
            className={css`
              background: none;
              border: none;
              padding: ${theme.spacing.sm};
              cursor: pointer;
              border-radius: ${theme.radius.sm};
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
              
              &:hover {
                background-color: ${theme.colors.neutral[100]};
              }
            `}
            onClick={this.handleToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={css`
                transition: transform ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
                ${isCollapsed && css`
                  transform: rotate(180deg);
                `}
              `}
            >
              {isCollapsed ? (
                <path d="M9 18l6-6 6-6" />
              ) : (
                <path d="M15 18l-6-6-6 6" />
              )}
            </svg>
          </button>
        )}
      </div>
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
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isMobileOpen ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </Button>
    );
  };

  render(): ReactNode {
    const { theme, style, testId, position = 'left' } = this.props;
    const { isCollapsed } = this.state;

    return (
      <>
        {this.renderMobileToggle()}
        {this.renderMobileOverlay()}

        <aside
          style={style}
          test-id={testId}
          className={this.getSidebarClasses()}
          aria-label="Sidebar navigation"
          aria-expanded={!isCollapsed}
        >
          {this.renderHeader()}
          {this.renderContent()}
        </aside>
      </>
    );
  }
}

export default Sidebar;
