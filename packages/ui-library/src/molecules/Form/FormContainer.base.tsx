/**
 * Base FormContainer Component
 * 
 * Revolutionary atomic component with single responsibility for form layout display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseFormContainerProps } from './interfaces/IFormContainer.base';

/**
 * Base FormContainer Component - Single Responsibility: Form Layout Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseFormContainer extends PureComponentBase<IBaseFormContainerProps> {
  static displayName = 'BaseFormContainer';

  /**
   * Generate responsive column classes
   */
  private generateResponsiveClasses = (config: IBaseFormContainerProps['labelCol'] | IBaseFormContainerProps['wrapperCol']): string => {
    if (!config) return '';

    const classes: string[] = [];

    // Add span class
    if (config.span) {
      classes.push(`col-span-${config.span}`);
    }

    // Add offset class
    if (config.offset) {
      classes.push(`col-offset-${config.offset}`);
    }

    // Add responsive classes
    const responsiveKeys = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const;
    responsiveKeys.forEach(key => {
      if (config![key]) {
        classes.push(`col-${key}-${config![key]}`);
      }
    });

    return classes.join(' ');
  };

  /**
   * Render form content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const {
      children,
      formLayout = 'vertical',
      formSize = 'md',
      labelCol,
      wrapperCol,
      colon = true,
      requiredMark = true,
      validationStatus = 'default',
      disabled = false,
      readonly = false,
      spacing,
      padding,
      bordered = false,
      className,
      testId,
      style
    } = this.props;

    // Build form classes based on props
    const formClasses = [
      'form-container',
      `form-${formLayout}`,
      `form-${formSize}`,
      `form-${validationStatus}`,
      disabled && 'form-disabled',
      readonly && 'form-readonly',
      bordered && 'form-bordered',
      className
    ].filter(Boolean).join(' ');

    // Generate responsive column classes
    const labelColClasses = this.generateResponsiveClasses(labelCol);
    const wrapperColClasses = this.generateResponsiveClasses(wrapperCol);

    // Form container styles
    const containerStyle: React.CSSProperties = {
      gap: spacing ? (typeof spacing === 'number' ? `${spacing}px` : spacing) : undefined,
      padding: padding ? (typeof padding === 'number' ? `${padding}px` : padding) : undefined,
      ...style
    };

    // Form context for child components
    const formContext = {
      layout: formLayout,
      size: formSize,
      labelCol: labelColClasses,
      wrapperCol: wrapperColClasses,
      colon,
      requiredMark,
      validationStatus,
      disabled,
      readonly
    };

    return (
      <div
        data-testid={testId || 'base-form-container'}
        className={formClasses}
        style={containerStyle}
        {...this.getAriaProps()}
      >
        {children}
      </div>
    );
  }
}

export default BaseFormContainer;
