/**
 * ListContainer Molecule - List management with ListItem atoms
 * 
 * Provides comprehensive list functionality with consistent styling,
 * spacing, and interaction patterns. Built using atomic Text and Container
 * components for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';

/**
 * List item configuration interface
 */
export interface IListItemConfig {
  /** Item unique identifier */
  id: string;

  /** Item content */
  content: ReactNode;

  /** Item title */
  title?: string;

  /** Item description */
  description?: string;

  /** Whether item is active */
  active?: boolean;

  /** Whether item is disabled */
  disabled?: boolean;

  /** Left section content */
  leftSection?: ReactNode;

  /** Right section content */
  rightSection?: ReactNode;

  /** Click handler */
  onClick?: () => void;
}

/**
 * ListContainer props interface
 */
export interface IListContainerProps extends Omit<BaseComponentProps, 'onClick'> {
  /** List items */
  items: IListItemConfig[];

  /** List variant */
  variant?: 'default' | 'ordered' | 'unordered' | 'description';

  /** Component size */
  size?: ComponentSize;

  /** Spacing between items */
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

  /** Show item dividers */
  showDividers?: boolean;

  /** Hoverable items */
  hoverable?: boolean;

  /** Clickable items */
  clickable?: boolean;
}

/**
 * ListContainer Molecule Component
 * 
 * Enterprise-grade list management molecule with atomic composition
 * and comprehensive interaction patterns.
 */
export class ListContainer extends PureComponent<IListContainerProps> {
  static displayName = 'ListContainer';

  static defaultProps: Partial<IListContainerProps> = {
    variant: 'default',
    size: 'md',
    spacing: 'md',
    showDividers: false,
    hoverable: true,
    clickable: false
  };

  /**
   * Get spacing styles
   */
  private getSpacingStyles = (spacing: string, theme: ThemeTokens): React.CSSProperties => {
    const spacingMap = {
      xs: theme.spacing.xs,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.xl
    };

    return {
      gap: spacingMap[spacing as keyof typeof spacingMap] || spacing
    };
  };

  /**
   * Get list container styles
   */
  private getListStyles = (): React.CSSProperties => {
    const { variant, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const baseStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      listStyle: 'none',
      padding: 0,
      margin: 0
    };

    if (variant === 'ordered') {
      return {
        ...baseStyles,
        listStyle: 'decimal',
        paddingLeft: currentTheme.spacing.lg
      };
    }

    if (variant === 'unordered') {
      return {
        ...baseStyles,
        listStyle: 'disc',
        paddingLeft: currentTheme.spacing.lg
      };
    }

    return baseStyles;
  };

  /**
   * Get list item styles
   */
  private getItemStyles = (item: IListItemConfig): React.CSSProperties => {
    const { size, spacing, showDividers, hoverable, clickable, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const itemStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      padding: currentTheme.spacing.md,
      borderRadius: currentTheme.radius.md,
      transition: 'all 0.2s ease',
      cursor: clickable && !item.disabled ? 'pointer' : 'default',
      opacity: item.disabled ? 0.6 : 1,
      backgroundColor: item.active ? currentTheme.colors.primary[50] : 'transparent',
      border: showDividers ? `1px solid ${currentTheme.colors.neutral[200]}` : 'none',
      marginBottom: spacing !== 'none' ? this.getSpacingStyles(spacing || 'md', currentTheme).gap : 0
    };

    return itemStyles;
  };

  /**
   * Get hover styles using CSS-in-JS
   */
  private getHoverStyles = (): string => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return `
      .list-item--clickable:hover {
        background-color: ${currentTheme.colors.neutral[50]};
        transform: translateY(-1px);
        box-shadow: ${currentTheme.shadows.sm};
      }
    `;
  };

  /**
   * Render list item content
   */
  private renderItemContent = (item: IListItemConfig): ReactNode => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
        {item.leftSection && (
          <Container variant="default" style={{ marginRight: currentTheme.spacing.sm }}>
            {item.leftSection}
          </Container>
        )}

        <Container variant="default" style={{ flex: 1, minWidth: 0 }}>
          {item.title && (
            <Text
              variant={item.active ? 'h6' : 'body1'}
              style={{
                fontWeight: item.active ? 'bold' : 'normal',
                color: item.active ? currentTheme.colors.primary[600] : currentTheme.colors.text.primary,
                marginBottom: currentTheme.spacing.xs
              }}
            >
              {item.title}
            </Text>
          )}

          {item.description && (
            <Text
              variant="body2"
              style={{
                color: currentTheme.colors.text.secondary,
                lineHeight: currentTheme.typography.lineHeight.tight
              }}
            >
              {item.description}
            </Text>
          )}

          {item.content && !item.title && !item.description && (
            <Text variant="body1" style={{ color: currentTheme.colors.text.primary }}>
              {item.content}
            </Text>
          )}
        </Container>

        {item.rightSection && (
          <Container variant="default" style={{ marginLeft: currentTheme.spacing.sm }}>
            {item.rightSection}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render list item
   */
  private renderItem = (item: IListItemConfig): ReactNode => {
    const { clickable, variant } = this.props;

    const itemContent = (
      <Container
        variant="default"
        className={cx('list-item', {
          'list-item--active': item.active,
          'list-item--disabled': item.disabled,
          'list-item--clickable': clickable && !item.disabled
        })}
        style={this.getItemStyles(item)}
        onClick={item.disabled ? undefined : item.onClick}
        testId={`list-item-${item.id}`}
      >
        {this.renderItemContent(item)}
      </Container>
    );

    if (variant === 'ordered' || variant === 'unordered') {
      return (
        <li key={item.id} style={{ marginBottom: this.getSpacingStyles('md', this.props.theme || ({} as ThemeTokens)).gap }}>
          {itemContent}
        </li>
      );
    }

    return itemContent;
  };

  /**
   * Render ListContainer molecule
   */
  public render(): ReactNode {
    const {
      items,
      variant = 'default',
      className = '',
      testId,
      theme
    } = this.props;

    if (!items || items.length === 0) {
      return (
        <Container variant="default" testId={testId} theme={theme}>
          <Text variant="body2" style={{ textAlign: 'center', color: theme?.colors.text.secondary }}>
            No items to display
          </Text>
        </Container>
      );
    }

    const listContent = items.map(item => this.renderItem(item));

    if (variant === 'ordered') {
      return (
        <Container variant="default" className={cx('list-container', className)} testId={testId} theme={theme}>
          <ol style={this.getListStyles()}>
            {listContent}
          </ol>
        </Container>
      );
    }

    if (variant === 'unordered') {
      return (
        <Container variant="default" className={cx('list-container', className)} testId={testId} theme={theme}>
          <ul style={this.getListStyles()}>
            {listContent}
          </ul>
        </Container>
      );
    }

    return (
      <Container
        variant="default"
        className={cx('list-container', className)}
        style={this.getListStyles()}
        testId={testId}
        theme={theme}
      >
        {listContent}
      </Container>
    );
  }
}

export default ListContainer;
