/**
 * Base Breadcrumb Component
 * 
 * Revolutionary atomic component with single responsibility for breadcrumb display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseBreadcrumbProps, IBreadcrumbItem } from './interfaces/IBreadcrumb.base';

/**
 * Base Breadcrumb Component - Single Responsibility: Breadcrumb Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseBreadcrumb extends PureComponentBase<IBaseBreadcrumbProps> {
  static displayName = 'BaseBreadcrumb';

  /**
   * Render breadcrumb item
   */
  private renderBreadcrumbItem = (item: IBreadcrumbItem, index: number): ReactNode => {
    const { 
      itemRender, 
      separatorRender, 
      separator = 'chevron',
      variant = 'default',
      size = 'md',
      disabled = false
    } = this.props;

    const itemClasses = [
      'breadcrumb-item',
      `breadcrumb-item-${variant}`,
      `breadcrumb-item-${size}`,
      item.active && 'breadcrumb-item-active',
      item.disabled && 'breadcrumb-item-disabled'
    ].filter(Boolean).join(' ');

    const itemContent = itemRender ? itemRender(item, index) : (
      <span className="breadcrumb-item-content">
        {item.icon && <span className="breadcrumb-item-icon">{item.icon}</span>}
        {item.label}
      </span>
    );

    const itemElement = item.href ? (
      <a
        href={item.href}
        className={itemClasses}
        onClick={item.onClick}
        aria-current={item.active ? 'page' : undefined}
      >
        {itemContent}
      </a>
    ) : (
      <button
        type="button"
        className={itemClasses}
        onClick={item.onClick}
        disabled={item.disabled || disabled}
        aria-current={item.active ? 'page' : undefined}
      >
        {itemContent}
      </button>
    );

    return (
      <li key={item.key} className="breadcrumb-item-wrapper">
        {itemElement}
      </li>
    );
  };

  /**
   * Render breadcrumb separator
   */
  private renderSeparator = (index: number): ReactNode => {
    const { separatorRender, separator = 'chevron', variant = 'default' } = this.props;

    if (separatorRender) {
      return separatorRender(index);
    }

    const separatorClasses = [
      'breadcrumb-separator',
      `breadcrumb-separator-${variant}`,
      `breadcrumb-separator-${separator}`
    ].filter(Boolean).join(' ');

    const separatorContent = this.getSeparatorContent(separator);

    return (
      <li key={`separator-${index}`} className="breadcrumb-separator-wrapper">
        <span className={separatorClasses}>
          {separatorContent}
        </span>
      </li>
    );
  };

  /**
   * Get separator content based on separator type
   */
  private getSeparatorContent = (separator: string): ReactNode => {
    switch (separator) {
      case 'arrow':
        return '→';
      case 'slash':
        return '/';
      case 'dot':
        return '•';
      case 'chevron':
        return '›';
      case 'custom':
        return null;
      default:
        return '›';
    }
  };

  /**
   * Render home breadcrumb item
   */
  private renderHomeItem = (): ReactNode => {
    const { 
      showHome = false, 
      homeIcon, 
      homeHref = '/', 
      variant = 'default',
      size = 'md',
      disabled = false,
      onHomeClick
    } = this.props;

    if (!showHome) return null;

    const homeItem: IBreadcrumbItem = {
      key: 'home',
      label: homeIcon || 'Home',
      href: homeHref,
      onClick: onHomeClick
    };

    return this.renderBreadcrumbItem(homeItem, -1);
  };

  /**
   * Render breadcrumb ellipsis
   */
  private renderEllipsis = (items: IBreadcrumbItem[]): ReactNode => {
    const { showEllipsis = true } = this.props;

    if (!showEllipsis) return null;

    return (
      <li key="ellipsis" className="breadcrumb-ellipsis">
        <span className="breadcrumb-ellipsis-content">...</span>
      </li>
    );
  };

  /**
   * Get display items after truncation
   */
  private getDisplayItems = (items: IBreadcrumbItem[]): { displayItems: IBreadcrumbItem[], hasOverflow: boolean } => {
    const { maxItems } = this.props;

    if (!maxItems || items.length <= maxItems) {
      return { displayItems: items, hasOverflow: false };
    }

    const displayItems = items.slice(-maxItems);
    return { displayItems, hasOverflow: true };
  };

  /**
   * Render breadcrumb content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      items = [], 
      variant = 'default',
      size = 'md',
      disabled = false,
      customSeparator,
      className,
      testId,
      style,
      ariaLabel,
      ariaDescribedBy,
      ariaLive
    } = this.props;

    const { displayItems, hasOverflow } = this.getDisplayItems(items);

    // Build breadcrumb classes based on props
    const breadcrumbClasses = [
      'breadcrumb',
      `breadcrumb-${variant}`,
      `breadcrumb-${size}`,
      disabled && 'breadcrumb-disabled',
      className
    ].filter(Boolean).join(' ');

    // Breadcrumb container styles
    const containerStyle: React.CSSProperties = {
      ...style,
    };

    return (
      <nav 
        data-testid={testId || 'base-breadcrumb'} 
        className={breadcrumbClasses}
        style={containerStyle}
        aria-label={ariaLabel || 'Breadcrumb navigation'}
        aria-describedby={ariaDescribedBy}
        aria-live={ariaLive}
        role="navigation"
        {...this.getAriaProps()}
      >
        <ol className="breadcrumb-list">
          {this.renderHomeItem()}
          {hasOverflow && this.renderEllipsis(items)}
          {displayItems.map((item, index) => (
            <React.Fragment key={item.key}>
              {index > 0 && this.renderSeparator(index - 1)}
              {this.renderBreadcrumbItem(item, index)}
            </React.Fragment>
          ))}
        </ol>
      </nav>
    );
  }
}

export default BaseBreadcrumb;
