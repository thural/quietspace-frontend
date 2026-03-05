/**
 * List Skeleton Component
 * 
 * Enterprise-grade list skeleton molecule that provides consistent
 * loading states for list components across the UI library.
 * Eliminates duplicate skeleton implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../shared/base/BaseClassComponent';
import { Skeleton } from '../../../atoms/Skeleton';
import { createListSkeletonStyles, getListSkeletonAnimationStyles } from './styles';
import type { IListSkeletonProps, ListSkeletonVariant } from './interfaces';

/**
 * List Skeleton Component State
 */
interface IListSkeletonState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  isMounted?: boolean;
}

/**
 * List Skeleton Component
 * 
 * A reusable skeleton molecule that provides consistent list
 * loading states across the UI library. Follows atomic design
 * principles as a molecule component.
 */
export class ListSkeleton extends BaseClassComponent<IListSkeletonProps, IListSkeletonState> {
  static displayName = 'ListSkeleton';

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IListSkeletonProps> = {
    count: 5,
    variant: 'default',
    linesPerItem: 3,
    showHeader: false,
    showFooter: false,
    showImage: false,
    showActions: false,
    itemClassName: '',
    headerClassName: '',
    contentClassName: ''
  };

  /**
   * Get initial state for component
   */
  protected override getInitialState(): Partial<IListSkeletonState> {
    return {
      hasError: false,
      error: null,
      isMounted: false
    };
  }

  /**
   * Component did mount
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component will unmount
   */
  public override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Render skeleton header
   */
  private renderHeader = (): ReactNode => {
    const { variant = 'default' } = this.props;

    if (variant === 'table') {
      return this.renderTableHeader();
    }

    return null;
  };

  /**
   * Render table header
   */
  private renderTableHeader = (): ReactNode => {
    const theme = this.props.theme || {};

    return (
      <div className="list-skeleton-header">
        <Skeleton theme={theme} width="60%" height={16} className="table-header-cell" />
        <Skeleton theme={theme} width="40%" height={16} className="table-header-cell" />
        <Skeleton theme={theme} width="30%" height={16} className="table-header-cell" />
        <Skeleton theme={theme} width="20%" height={16} className="table-header-cell" />
      </div>
    );
  };

  /**
   * Render skeleton item
   */
  private renderSkeletonItem = (index: number): ReactNode => {
    const {
      variant = 'default',
      linesPerItem = 3,
      showImage = false,
      showActions = false,
      itemHeight,
      itemClassName = '',
      contentClassName = '',
      customSkeleton
    } = this.props;

    // Use custom skeleton if provided
    if (customSkeleton) {
      return customSkeleton(index);
    }

    const theme = this.props.theme || {};
    const itemStyle = itemHeight ? { height: typeof itemHeight === 'number' ? `${itemHeight}px` : itemHeight } : {};

    return (
      <div
        key={index}
        className={`list-skeleton-item ${itemClassName}`}
        style={itemStyle}
      >
        {showImage && (
          <Skeleton theme={theme} width={48} height={48} className="list-skeleton-image" />
        )}

        <div className={`list-skeleton-content ${contentClassName}`}>
          {variant === 'card' || variant === 'feed' ? (
            <>
              <Skeleton theme={theme} width="80%" height={20} className="list-skeleton-title" />
              {Array.from({ length: linesPerItem - 1 }, (_, lineIndex) => (
                <Skeleton
                  key={lineIndex}
                  theme={theme}
                  width={lineIndex === linesPerItem - 2 ? '90%' : '100%'}
                  height={14}
                  className="list-skeleton-line"
                />
              ))}
            </>
          ) : variant === 'table' ? (
            <>
              <Skeleton theme={theme} width="100%" height={16} className="table-cell" />
              <Skeleton theme={theme} width="60%" height={16} className="table-cell" />
              <Skeleton theme={theme} width="80%" height={16} className="table-cell" />
              <Skeleton theme={theme} width="40%" height={16} className="table-cell" />
            </>
          ) : (
            Array.from({ length: linesPerItem }, (_, lineIndex) => (
              <Skeleton
                key={lineIndex}
                theme={theme}
                width={lineIndex === 0 ? '100%' : lineIndex === linesPerItem - 1 ? '60%' : '80%'}
                height={14}
                className="list-skeleton-line"
              />
            ))
          )}

          {showActions && (
            <div className="list-skeleton-actions">
              <Skeleton theme={theme} width={60} height={32} className="action-button" />
              <Skeleton theme={theme} width={60} height={32} className="action-button" />
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render skeleton footer
   */
  private renderFooter = (): ReactNode => {
    const { variant = 'default' } = this.props;

    if (variant === 'card' || variant === 'table') {
      return this.renderPagination();
    }

    return null;
  };

  /**
   * Render pagination skeleton
   */
  private renderPagination = (): ReactNode => {
    const theme = this.props.theme || {};

    return (
      <div className="list-skeleton-footer">
        <div className="list-skeleton-pagination">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton
              key={index}
              theme={theme}
              width={32}
              height={32}
              className="pagination-item"
            />
          ))}
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  protected override renderContent(): ReactNode {
    const {
      count = 5,
      variant = 'default',
      showHeader = false,
      showFooter = false,
      className = '',
      testId,
      theme
    } = this.props;

    // Generate skeleton items
    const skeletonItems = Array.from({ length: count }, (_, index) =>
      this.renderSkeletonItem(index)
    );

    return (
      <div
        className={`list-skeleton ${className} list-skeleton-${variant}`}
        data-testid={testId}
        role="status"
        aria-label="Loading list items"
      >
        {showHeader && this.renderHeader()}
        {skeletonItems}
        {showFooter && this.renderFooter()}
      </div>
    );
  }
}

export default ListSkeleton;
