import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBreadcrumbProps, IBreadcrumbState, IBreadcrumbItem } from './interfaces/IBreadcrumb';
import {
  createBreadcrumbStyles,
  createResponsiveStyles,
  createBreadcrumbAnimations
} from './styles/Breadcrumb.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Breadcrumb Component
 * 
 * Enterprise-grade breadcrumb component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Breadcrumb extends React.PureComponent<IBreadcrumbProps, IBreadcrumbState> {
  static defaultProps: Partial<IBreadcrumbProps> = {
    variant: 'default',
    size: 'md',
    separator: 'slash',
    disabled: false,
    showHome: false,
    showEllipsis: true,
    homeHref: '/',
    ariaLive: 'polite'
  };

  constructor(props: IBreadcrumbProps) {
    super(props);

    this.state = {
      isMounted: false,
      displayItems: this.getDisplayItems(props),
      hasOverflow: this.hasOverflow(props)
    };
  }

  /**
   * Component did mount - set up breadcrumb
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IBreadcrumbProps): void {
    const { items, maxItems } = this.props;

    if (prevProps.items !== items || prevProps.maxItems !== maxItems) {
      this.setState({
        displayItems: this.getDisplayItems(this.props),
        hasOverflow: this.hasOverflow(this.props)
      });
    }
  }

  /**
   * Component will unmount - clean up breadcrumb
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Check if breadcrumb has overflow
   */
  private hasOverflow = (props: IBreadcrumbProps): boolean => {
    const { items, maxItems } = props;
    return maxItems !== undefined && items.length > maxItems;
  };

  /**
   * Get display items (with truncation)
   */
  private getDisplayItems = (props: IBreadcrumbProps): IBreadcrumbItem[] => {
    const { items, maxItems, showEllipsis = true } = props;

    if (!maxItems || items.length <= maxItems) {
      return items;
    }

    if (!showEllipsis) {
      return items.slice(-maxItems);
    }

    // Show first item, ellipsis, and last items
    const firstItem = items[0];
    const lastItems = items.slice(-(maxItems - 2));

    return [
      firstItem,
      {
        key: 'ellipsis',
        label: '...',
        disabled: true
      } as IBreadcrumbItem,
      ...lastItems
    ];
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: IBreadcrumbItem, index: number): void => {
    const { disabled, onChange } = this.props;

    if (disabled || item.disabled) return;

    // Call item's onClick if provided
    if (item.onClick) {
      item.onClick();
    }

    // Call onChange callback
    onChange?.(item, index);
  };

  /**
   * Handle home click
   */
  private handleHomeClick = (): void => {
    const { disabled, onHomeClick } = this.props;

    if (disabled) return;

    onHomeClick?.();
  };

  /**
   * Render breadcrumb item
   */
  private renderItem = (item: IBreadcrumbItem, index: number): ReactNode => {
    const { disabled, itemRender } = this.props;
    const { displayItems } = this.state;

    const isActive = index === displayItems.length - 1;
    const isDisabled = disabled || item.disabled;

    let content = (
      <>
        {item.icon && <span className="breadcrumb-item-icon">{item.icon}</span>}
        <span className="breadcrumb-item-content">{item.label}</span>
      </>
    );

    if (itemRender) {
      content = itemRender(item, index);
    }

    if (item.href && !isDisabled) {
      return (
        <a
          key={item.key}
          href={item.href}
          className={`breadcrumb-item ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            this.handleItemClick(item, index);
          }}
          aria-current={isActive ? 'page' : undefined}
          aria-disabled={isDisabled}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        key={item.key}
        type="button"
        className={`breadcrumb-item ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
        disabled={isDisabled}
        onClick={() => this.handleItemClick(item, index)}
        aria-current={isActive ? 'page' : undefined}
        aria-disabled={isDisabled}
      >
        {content}
      </button>
    );
  };

  /**
   * Render separator
   */
  private renderSeparator = (index: number): ReactNode => {
    const { separator, customSeparator, separatorRender } = this.props;

    if (separatorRender) {
      return separatorRender(index);
    }

    if (customSeparator) {
      return (
        <span key={`separator-${index}`} className="breadcrumb-separator custom-separator">
          {customSeparator}
        </span>
      );
    }

    const separatorContent = separator === 'arrow'
      ? <span className="breadcrumb-separator" />
      : separator === 'slash'
        ? <span className="breadcrumb-separator">/</span>
        : separator === 'dot'
          ? <span className="breadcrumb-separator" />
          : separator === 'chevron'
            ? <span className="breadcrumb-separator">›</span>
            : <span className="breadcrumb-separator custom-separator">{customSeparator}</span>;

    return (
      <span key={`separator-${index}`} className="breadcrumb-separator">
        {separatorContent}
      </span>
    );
  };

  /**
   * Render home button
   */
  private renderHome = (): ReactNode => {
    const { disabled, showHome, homeIcon, homeHref, onHomeClick, theme } = this.props;

    if (!showHome) return null;

    const defaultIcon = homeIcon || '🏠';

    if (homeHref && !disabled) {
      return (
        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          className="breadcrumb-home"
          onClick={(e) => {
            e.preventDefault();
            this.handleHomeClick();
          }}
          aria-label="Home"
        >
          <span className="breadcrumb-home-icon">{defaultIcon}</span>
        </Button>
      );
    }

    return (
      <Button
        variant="ghost"
        size="sm"
        theme={theme}
        className="breadcrumb-home"
        disabled={disabled}
        onClick={this.handleHomeClick}
        aria-label="Home"
      >
        <span className="breadcrumb-home-icon">{defaultIcon}</span>
      </Button>
    );
  };

  /**
   * Render ellipsis
   */
  private renderEllipsis = (): ReactNode => {
    const { showEllipsis } = this.props;
    const { hasOverflow } = this.state;

    if (!showEllipsis || !hasOverflow) return null;

    return (
      <span className="breadcrumb-ellipsis" aria-label="More items">
        ...
      </span>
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
          🚨 Breadcrumb Error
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
      variant = 'default',
      size = 'md',
      separator = 'slash',
      disabled = false,
      showHome = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, displayItems } = this.state;

    if (!isMounted) {
      return null;
    }

    const breadcrumbStyles = createBreadcrumbStyles(theme, {
      variant,
      size,
      disabled,
      separator,
      showHome
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createBreadcrumbAnimations();

    return (
      <nav
        className={css`${breadcrumbStyles} ${responsiveStyles} ${animations}`}
        role="navigation"
        aria-label={ariaLabel || 'Breadcrumb navigation'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className={`breadcrumb-container ${className || ''}`}>
          <div className="breadcrumb-list">
            {this.renderHome()}

            {displayItems.map((item, index) => (
              <React.Fragment key={item.key}>
                {index > 0 && this.renderSeparator(index)}
                {this.renderItem(item, index)}
              </React.Fragment>
            ))}

            {this.renderEllipsis()}
          </div>
        </div>
      </nav>
    );
  }
}

export default Breadcrumb;
