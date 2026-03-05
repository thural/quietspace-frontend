/**
 * Base Card Component
 * 
 * Revolutionary atomic component with single responsibility for card display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseCardProps } from './interfaces/ICard.base';

/**
 * Base Card Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseCard extends PureComponentBase<IBaseCardProps> {
  static displayName = 'BaseCard';

  /**
   * Render card content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      cardVariant = 'default',
      title,
      subtitle,
      footer,
      header,
      image,
      imageAlt,
      imagePosition = 'top',
      radius = 'md',
      shadow = false,
      border = false,
      padding = 'md',
      className,
      testId
    } = this.props;

    // Build card classes based on props
    const cardClasses = [
      'card',
      `card-${cardVariant}`,
      `card-radius-${radius}`,
      shadow && 'card-shadow',
      border && 'card-border',
      `card-padding-${padding}`,
      className
    ].filter(Boolean).join(' ');

    // Render image if provided
    const renderImage = () => {
      if (!image) return null;

      const imageClasses = [
        'card-image',
        `card-image-${imagePosition}`
      ].filter(Boolean).join(' ');

      return (
        <div className={imageClasses}>
          <img src={image} alt={imageAlt || 'Card image'} />
        </div>
      );
    };

    // Render header if provided
    const renderHeader = () => {
      if (header) return header;
      
      if (title || subtitle) {
        return (
          <div className="card-header">
            {title && <div className="card-title">{title}</div>}
            {subtitle && <div className="card-subtitle">{subtitle}</div>}
          </div>
        );
      }
      
      return null;
    };

    // Render footer if provided
    const renderFooter = () => {
      if (!footer) return null;
      return <div className="card-footer">{footer}</div>;
    };

    // Determine content layout based on image position
    const renderContent = () => {
      const content = (
        <>
          {renderHeader()}
          {children && <div className="card-content">{children}</div>}
          {renderFooter()}
        </>
      );

      if (imagePosition === 'background') {
        return (
          <div className="card-background" style={{ backgroundImage: `url(${image})` }}>
            {content}
          </div>
        );
      }

      if (imagePosition === 'left') {
        return (
          <div className="card-layout-horizontal">
            {renderImage()}
            <div className="card-body">
              {content}
            </div>
          </div>
        );
      }

      if (imagePosition === 'right') {
        return (
          <div className="card-layout-horizontal">
            <div className="card-body">
              {content}
            </div>
            {renderImage()}
          </div>
        );
      }

      // Default: top or bottom
      return (
        <>
          {imagePosition === 'top' && renderImage()}
          <div className="card-body">
            {content}
          </div>
          {imagePosition === 'bottom' && renderImage()}
        </>
      );
    };

    return (
      <div 
        data-testid={testId || 'base-card'} 
        className={cardClasses}
        {...this.getAriaProps()}
      >
        {renderContent()}
      </div>
    );
  }
}

export default BaseCard;
