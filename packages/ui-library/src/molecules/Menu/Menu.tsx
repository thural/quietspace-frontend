import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IMenuProps, IMenuState, IMenuItem } from './interfaces/IMenu';
import {
  createMenuStyles,
  createResponsiveStyles,
  createMenuAnimations
} from './styles/Menu.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Menu Component
 * 
 * Enterprise-grade menu component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Menu extends React.PureComponent<IMenuProps, IMenuState> {
  static defaultProps: Partial<IMenuProps> = {
    variant: 'default',
    size: 'md',
    mode: 'vertical',
    menuTheme: 'light',
    collapsed: false,
    inline: false,
    bordered: false,
    disabled: false,
    defaultSelectedKeys: [],
    defaultOpenKeys: [],
    multiple: false,
    selectable: true,
    expandable: true,
    showIcons: true,
    showArrows: true,
    ariaLive: 'polite'
  };

  constructor(props: IMenuProps) {
    super(props);

    this.state = {
      isMounted: false,
      selectedKeys: new Set(props.selectedKeys || props.defaultSelectedKeys || []),
      openKeys: new Set(props.openKeys || props.defaultOpenKeys || []),
      collapsed: props.collapsed || false
    };
  }

  /**
   * Component did mount - set up menu
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IMenuProps): void {
    const { selectedKeys, openKeys, collapsed } = this.props;
    const { selectedKeys: stateSelectedKeys, openKeys: stateOpenKeys, collapsed: stateCollapsed } = this.state;

    if (prevProps.selectedKeys !== selectedKeys) {
      this.setState({ selectedKeys: new Set(selectedKeys || []) });
    }

    if (prevProps.openKeys !== openKeys) {
      this.setState({ openKeys: new Set(openKeys || []) });
    }

    if (prevProps.collapsed !== collapsed) {
      this.setState({ collapsed: collapsed || false });
      this.props.onCollapse?.(collapsed || false);
    }
  }

  /**
   * Component will unmount - clean up menu
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle item click
   */
  private handleItemClick = (item: IMenuItem): void => {
    const { disabled, selectable, multiple, onSelect, onDeselect, onClick } = this.props;
    const { selectedKeys } = this.state;

    if (disabled || item.disabled) return;

    // Handle selection
    if (selectable && !item.children) {
      const newSelectedKeys = new Set(selectedKeys);

      if (multiple) {
        if (newSelectedKeys.has(item.key)) {
          newSelectedKeys.delete(item.key);
          onDeselect?.(Array.from(newSelectedKeys), this.getSelectedItems(newSelectedKeys));
        } else {
          newSelectedKeys.add(item.key);
          onSelect?.(Array.from(newSelectedKeys), this.getSelectedItems(newSelectedKeys));
        }
      } else {
        newSelectedKeys.clear();
        newSelectedKeys.add(item.key);
        onSelect?.(Array.from(newSelectedKeys), this.getSelectedItems(newSelectedKeys));
      }

      this.setState({ selectedKeys: newSelectedKeys });
    }

    // Call callbacks
    item.onClick?.(item);
    onClick?.(item);
  };

  /**
   * Handle submenu click
   */
  private handleSubmenuClick = (item: IMenuItem): void => {
    const { disabled, expandable, onOpenChange } = this.props;
    const { openKeys } = this.state;

    if (disabled || item.disabled || !expandable || !item.children) return;

    const newOpenKeys = new Set(openKeys);
    if (newOpenKeys.has(item.key)) {
      newOpenKeys.delete(item.key);
    } else {
      newOpenKeys.add(item.key);
    }

    this.setState({ openKeys: newOpenKeys });
    onOpenChange?.(Array.from(newOpenKeys));
  };

  /**
   * Get selected items
   */
  private getSelectedItems = (selectedKeys: Set<string>): IMenuItem[] => {
    const { items } = this.props;

    const findItems = (itemList: IMenuItem[]): IMenuItem[] => {
      const result: IMenuItem[] = [];

      itemList.forEach(item => {
        if (selectedKeys.has(item.key)) {
          result.push(item);
        }

        if (item.children) {
          result.push(...findItems(item.children));
        }
      });

      return result;
    };

    return findItems(items);
  };

  /**
   * Render icon
   */
  private renderIcon = (item: IMenuItem): ReactNode => {
    const { showIcons, iconRender } = this.props;

    if (!showIcons || !item.icon) return null;

    if (iconRender) {
      return iconRender(item.icon, item);
    }

    return (
      <span className="menu-item-icon">
        {item.icon}
      </span>
    );
  };

  /**
   * Render label
   */
  private renderLabel = (item: IMenuItem): ReactNode => {
    const { labelRender } = this.props;

    if (labelRender) {
      return labelRender(item.label, item);
    }

    return (
      <Text className="menu-item-label">
        {item.label}
      </Text>
    );
  };

  /**
   * Render arrow
   */
  private renderArrow = (expanded: boolean): ReactNode => {
    const { showArrows } = this.props;

    if (!showArrows) return null;

    return (
      <span className={`menu-item-arrow ${expanded ? 'expanded' : ''}`}>
        ▶
      </span>
    );
  };

  /**
   * Render menu item
   */
  private renderMenuItem = (item: IMenuItem, index: number): ReactNode => {
    const { itemRender, disabled, mode, collapsed, theme } = this.props;
    const { selectedKeys, openKeys } = this.state;
    const isSelected = selectedKeys.has(item.key);
    const isDisabled = disabled || item.disabled;
    const isExpanded = openKeys.has(item.key);

    if (itemRender) {
      return itemRender(item, index);
    }

    if (item.children && item.children.length > 0) {
      return (
        <Container key={item.key} className={`menu-submenu ${item.className || ''}`}>
          <Container
            className="menu-submenu-title"
            onClick={() => this.handleSubmenuClick(item)}
          >
            {this.renderIcon(item)}
            {this.renderLabel(item)}
            {this.renderArrow(isExpanded)}
          </Container>

          <Container className={`menu-submenu-children ${isExpanded ? 'expanded' : ''}`}>
            {item.children.map((child, childIndex) => this.renderMenuItem(child, childIndex))}
          </Container>
        </Container>
      );
    }

    return (
      <Button
        key={item.key}
        variant="ghost"
        theme={theme}
        className={`menu-item ${item.className || ''} ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''} ${item.danger ? 'danger' : ''}`}
        disabled={isDisabled}
        onClick={() => this.handleItemClick(item)}
      >
        {this.renderIcon(item)}
        {this.renderLabel(item)}
      </Button>
    );
  };

  /**
   * Render menu items
   */
  private renderMenuItems = (): ReactNode => {
    const { items } = this.props;

    return (
      <ul className="menu-list">
        {items.map((item, index) => (
          <li key={item.key}>
            {this.renderMenuItem(item, index)}
          </li>
        ))}
      </ul>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Menu Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      items,
      variant = 'default',
      size = 'md',
      mode = 'vertical',
      menuTheme = 'light',
      collapsed = false,
      inline = false,
      bordered = false,
      disabled = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    if (!items || items.length === 0) {
      return null;
    }

    const menuStyles = createMenuStyles(theme, {
      variant,
      size,
      mode,
      menuTheme,
      collapsed,
      inline,
      bordered,
      disabled,
      multiple: this.props.multiple,
      selectable: this.props.selectable,
      expandable: this.props.expandable,
      showIcons: this.props.showIcons,
      showArrows: this.props.showArrows
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createMenuAnimations();

    return (
      <nav
        className={css`${menuStyles} ${responsiveStyles} ${animations}`}
        role="menu"
        aria-label={ariaLabel || 'Menu'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {this.renderMenuItems()}
      </nav>
    );
  }
}

export default Menu;
