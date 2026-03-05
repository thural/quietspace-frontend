/**
 * Base Skeleton Component
 * 
 * Revolutionary atomic component with single responsibility for skeleton display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { CSSProperties, ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseSkeletonProps } from './interfaces/ISkeleton.base';

/**
 * Base Skeleton Component - Single Responsibility: Skeleton Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseSkeleton extends PureComponentBase<IBaseSkeletonProps> {
  static displayName = 'BaseSkeleton';

  /**
   * Render text skeleton
   */
  private renderTextSkeleton = (): ReactNode => {
    const {
      rows = 1,
      width,
      height,
      size = 'md',
      variant = 'default',
      animation = 'pulse',
      borderRadius
    } = this.props;

    const textClasses = [
      'skeleton-text',
      `skeleton-text-${size}`,
      `skeleton-text-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const textStyle: CSSProperties = {
      width: width || '100%',
      height: height || '1em',
      borderRadius: borderRadius || '4px',
    };

    return (
      <div className={textClasses} style={textStyle}>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="skeleton-text-line" />
        ))}
      </div>
    );
  };

  /**
   * Render paragraph skeleton
   */
  private renderParagraphSkeleton = (): ReactNode => {
    const {
      paragraphLines = 3,
      size = 'md',
      variant = 'default',
      animation = 'pulse',
      title = true,
      titleWidth = '40%'
    } = this.props;

    const paragraphClasses = [
      'skeleton-paragraph',
      `skeleton-paragraph-${size}`,
      `skeleton-paragraph-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    return (
      <div className={paragraphClasses}>
        {title && (
          <div
            className="skeleton-paragraph-title"
            style={{ width: titleWidth }}
          />
        )}
        {Array.from({ length: paragraphLines }, (_, index) => (
          <div
            key={index}
            className="skeleton-paragraph-line"
            style={{ width: index === paragraphLines - 1 ? '60%' : '100%' }}
          />
        ))}
      </div>
    );
  };

  /**
   * Render avatar skeleton
   */
  private renderAvatarSkeleton = (): ReactNode => {
    const {
      avatarSize = 40,
      avatarShape = 'circle',
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const avatarClasses = [
      'skeleton-avatar',
      `skeleton-avatar-${avatarShape}`,
      `skeleton-avatar-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const avatarStyle: CSSProperties = {
      width: avatarSize,
      height: avatarSize,
      borderRadius: avatarShape === 'circle' ? '50%' : '4px',
    };

    return <div className={avatarClasses} style={avatarStyle} />;
  };

  /**
   * Render image skeleton
   */
  private renderImageSkeleton = (): ReactNode => {
    const {
      imageWidth = '100%',
      imageHeight = 200,
      variant = 'default',
      animation = 'pulse',
      borderRadius = '4px'
    } = this.props;

    const imageClasses = [
      'skeleton-image',
      `skeleton-image-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const imageStyle: CSSProperties = {
      width: imageWidth,
      height: imageHeight,
      borderRadius: borderRadius,
    };

    return <div className={imageClasses} style={imageStyle} />;
  };

  /**
   * Render button skeleton
   */
  private renderButtonSkeleton = (): ReactNode => {
    const {
      buttonWidth = 120,
      buttonHeight = 32,
      variant = 'default',
      animation = 'pulse',
      borderRadius = '4px'
    } = this.props;

    const buttonClasses = [
      'skeleton-button',
      `skeleton-button-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const buttonStyle: CSSProperties = {
      width: buttonWidth,
      height: buttonHeight,
      borderRadius: borderRadius,
    };

    return <div className={buttonClasses} style={buttonStyle} />;
  };

  /**
   * Render input skeleton
   */
  private renderInputSkeleton = (): ReactNode => {
    const {
      inputWidth = '100%',
      inputHeight = 32,
      variant = 'default',
      animation = 'pulse',
      borderRadius = '4px'
    } = this.props;

    const inputClasses = [
      'skeleton-input',
      `skeleton-input-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const inputStyle: CSSProperties = {
      width: inputWidth,
      height: inputHeight,
      borderRadius: borderRadius,
    };

    return <div className={inputClasses} style={inputStyle} />;
  };

  /**
   * Render card skeleton
   */
  private renderCardSkeleton = (): ReactNode => {
    const {
      cardWidth = '100%',
      cardHeight = 200,
      avatar = true,
      title = true,
      paragraph = true,
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const cardClasses = [
      'skeleton-card',
      `skeleton-card-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const cardStyle: CSSProperties = {
      width: cardWidth,
      height: cardHeight,
    };

    return (
      <div className={cardClasses} style={cardStyle}>
        <div className="skeleton-card-content">
          {avatar && this.renderAvatarSkeleton()}
          <div className="skeleton-card-text">
            {title && <div className="skeleton-card-title" />}
            {paragraph && <div className="skeleton-card-paragraph" />}
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render list skeleton
   */
  private renderListSkeleton = (): ReactNode => {
    const {
      listItems = 3,
      avatar = true,
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const listClasses = [
      'skeleton-list',
      `skeleton-list-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    return (
      <div className={listClasses}>
        {Array.from({ length: listItems }, (_, index) => (
          <div key={index} className="skeleton-list-item">
            {avatar && this.renderAvatarSkeleton()}
            <div className="skeleton-list-content">
              <div className="skeleton-list-title" />
              <div className="skeleton-list-description" />
            </div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render table skeleton
   */
  private renderTableSkeleton = (): ReactNode => {
    const {
      tableRows = 5,
      tableColumns = 4,
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const tableClasses = [
      'skeleton-table',
      `skeleton-table-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    return (
      <div className={tableClasses}>
        <div className="skeleton-table-header">
          {Array.from({ length: tableColumns }, (_, index) => (
            <div key={index} className="skeleton-table-header-cell" />
          ))}
        </div>
        <div className="skeleton-table-body">
          {Array.from({ length: tableRows }, (_, rowIndex) => (
            <div key={rowIndex} className="skeleton-table-row">
              {Array.from({ length: tableColumns }, (_, colIndex) => (
                <div key={colIndex} className="skeleton-table-cell" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render circular skeleton
   */
  private renderCircularSkeleton = (): ReactNode => {
    const {
      width = 40,
      height = 40,
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const circularClasses = [
      'skeleton-circular',
      `skeleton-circular-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const circularStyle: CSSProperties = {
      width: width,
      height: height,
      borderRadius: '50%',
    };

    return <div className={circularClasses} style={circularStyle} />;
  };

  /**
   * Render rectangular skeleton
   */
  private renderRectangularSkeleton = (): ReactNode => {
    const {
      width = '100%',
      height = 20,
      borderRadius = '4px',
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const rectangularClasses = [
      'skeleton-rectangular',
      `skeleton-rectangular-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const rectangularStyle: CSSProperties = {
      width: width,
      height: height,
      borderRadius: borderRadius,
    };

    return <div className={rectangularClasses} style={rectangularStyle} />;
  };

  /**
   * Render skeleton content based on shape
   */
  private renderSkeletonContent = (): ReactNode => {
    const {
      shape = 'text',
      paragraph = false,
      avatar = false,
      image = false,
      button = false,
      input = false,
      card = false,
      list = false,
      table = false,
      circular = false,
      rounded = false
    } = this.props;

    switch (shape) {
      case 'text':
        return paragraph ? this.renderParagraphSkeleton() : this.renderTextSkeleton();
      case 'avatar':
        return this.renderAvatarSkeleton();
      case 'image':
        return this.renderImageSkeleton();
      case 'button':
        return this.renderButtonSkeleton();
      case 'input':
        return this.renderInputSkeleton();
      case 'card':
        return this.renderCardSkeleton();
      case 'list':
        return this.renderListSkeleton();
      case 'table':
        return this.renderTableSkeleton();
      case 'circular':
      case 'circle':
        return this.renderCircularSkeleton();
      case 'rounded':
        return this.renderRectangularSkeleton();
      case 'rectangular':
      case 'rect':
        return this.renderRectangularSkeleton();
      case 'square':
        return this.renderRectangularSkeleton();
      case 'pill':
        return this.renderButtonSkeleton();
      default:
        return this.renderTextSkeleton();
    }
  };

  /**
   * Render base skeleton content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const {
      loading = true,
      shape = 'text',
      size = 'md',
      variant = 'default',
      animation = 'pulse',
      active = true,
      centered = false,
      inline = false,
      block = false,
      flex = false,
      grid = false,
      gridColumns = 1,
      gridGap = 16,
      className,
      testId,
      style,
      backgroundColor,
      highlightColor
    } = this.props;

    // Build skeleton classes based on props
    const skeletonClasses = [
      'skeleton',
      `skeleton-${shape}`,
      `skeleton-${size}`,
      `skeleton-${variant}`,
      `skeleton-animation-${animation}`,
      active && 'skeleton-active',
      centered && 'skeleton-centered',
      inline && 'skeleton-inline',
      block && 'skeleton-block',
      flex && 'skeleton-flex',
      grid && 'skeleton-grid',
      !loading && 'skeleton-hidden',
      className
    ].filter(Boolean).join(' ');

    // Skeleton container styles
    const containerStyle: CSSProperties = {
      ...style,
      ...(backgroundColor && { backgroundColor }),
      ...(highlightColor && { ['--skeleton-highlight']: highlightColor }),
      ...(grid && {
        display: 'grid',
        gridTemplateColumns: `repeat(${gridColumns}, 1fr)`,
        gap: gridGap,
      })
    };

    if (!loading) {
      return null;
    }

    return (
      <div
        data-testid={testId || 'base-skeleton'}
        className={skeletonClasses}
        style={containerStyle}
        role="status"
        aria-label="Loading content"
        {...this.getAriaProps()}
      >
        {this.renderSkeletonContent()}
      </div>
    );
  }
}

export default BaseSkeleton;
