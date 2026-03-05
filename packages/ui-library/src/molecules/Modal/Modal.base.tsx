/**
 * Base Modal Component
 * 
 * Revolutionary atomic component with single responsibility for modal display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseModalProps } from './interfaces/IModal.base';

/**
 * Base Modal Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseModal extends PureComponentBase<IBaseModalProps> {
  static displayName = 'BaseModal';

  /**
   * Render modal content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      modalVariant = 'default',
      modalSize = 'md',
      modalPosition = 'center',
      title,
      subtitle,
      footer,
      header,
      closable = true,
      backdrop = true,
      open = false,
      className,
      testId
    } = this.props;

    // If modal is not open, render nothing
    if (!open) {
      return null;
    }

    // Build modal classes based on props
    const modalClasses = [
      'modal',
      `modal-${modalVariant}`,
      `modal-${modalSize}`,
      `modal-${modalPosition}`,
      className
    ].filter(Boolean).join(' ');

    // Build backdrop classes
    const backdropClasses = [
      'modal-backdrop',
      `modal-backdrop-${modalVariant}`
    ].filter(Boolean).join(' ');

    // Build content classes
    const contentClasses = [
      'modal-content',
      `modal-content-${modalVariant}`,
      `modal-content-${modalSize}`
    ].filter(Boolean).join(' ');

    // Render header if provided
    const renderHeader = () => {
      if (header) return header;
      
      if (title || subtitle) {
        return (
          <div className="modal-header">
            <div className="modal-header-content">
              {title && <div className="modal-title">{title}</div>}
              {subtitle && <div className="modal-subtitle">{subtitle}</div>}
            </div>
            {closable && (
              <button className="modal-close" aria-label="Close modal">
                ×
              </button>
            )}
          </div>
        );
      }
      
      return null;
    };

    // Render footer if provided
    const renderFooter = () => {
      if (!footer) return null;
      return <div className="modal-footer">{footer}</div>;
    };

    // Render backdrop
    const renderBackdrop = () => {
      if (!backdrop) return null;
      return <div className={backdropClasses} />;
    };

    return (
      <div className="modal-portal">
        {renderBackdrop()}
        <div 
          data-testid={testId || 'base-modal'} 
          className={modalClasses}
          role="dialog"
          aria-modal="true"
          {...this.getAriaProps()}
        >
          <div className={contentClasses}>
            {renderHeader()}
            {children && <div className="modal-body">{children}</div>}
            {renderFooter()}
          </div>
        </div>
      </div>
    );
  }
}

export default BaseModal;
