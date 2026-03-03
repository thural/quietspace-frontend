/**
 * Maintenance Page Component
 * 
 * Pre-configured maintenance page with optimized
 * content and actions for scheduled maintenance scenarios.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import ErrorPage from './ErrorPage';
import { ERROR_PAGE_CONFIGS } from './interfaces/ErrorPages.types';

/**
 * Maintenance Page Component
 * 
 * A specialized error page component specifically designed
 * for maintenance scenarios with appropriate messaging
 * and user notification options.
 */
export class MaintenancePage extends React.PureComponent<{
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Custom title override */
  title?: string;
  
  /** Custom subtitle override */
  subtitle?: string;
  
  /** Custom description override */
  description?: string;
  
  /** Estimated maintenance duration */
  estimatedDuration?: string;
  
  /** Custom actions */
  actions?: Array<{
    id: string;
    label: string;
    onClick?: () => void;
    url?: string;
  }>;
  
  /** Contact information override */
  contact?: {
    email?: string;
    phone?: string;
    supportUrl?: string;
    helpText?: string;
  };
  
  /** Progress percentage */
  progress?: number;
}> {
  static defaultProps = {
    testId: 'maintenance-page'
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      className,
      testId,
      title,
      subtitle,
      description,
      estimatedDuration,
      actions,
      contact,
      progress
    } = this.props;

    // Create custom configuration with overrides
    const config = {
      ...ERROR_PAGE_CONFIGS['maintenance'],
      title: title || ERROR_PAGE_CONFIGS['maintenance'].title,
      subtitle: subtitle || ERROR_PAGE_CONFIGS['maintenance'].subtitle,
      description: description || ERROR_PAGE_CONFIGS['maintenance'].description,
      actions: actions || ERROR_PAGE_CONFIGS['maintenance'].actions,
      contact: contact || ERROR_PAGE_CONFIGS['maintenance'].contact,
      customContent: progress !== undefined && (
        <div style={{
          marginTop: theme.spacing.lg,
          padding: theme.spacing.lg,
          background: theme.colors.background.secondary,
          borderRadius: theme.radius.lg,
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: theme.typography.fontSize.lg,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: theme.spacing.sm,
            color: theme.colors.text.primary
          }}>
            Maintenance Progress
          </div>
          <div style={{
            width: '100%',
            height: '8px',
            background: theme.colors.border.primary,
            borderRadius: theme.radius.full,
            overflow: 'hidden',
            marginBottom: theme.spacing.sm
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              background: theme.colors.brand?.['500'] || '#3b82f6',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary
          }}>
            {progress}% Complete
            {estimatedDuration && ` • Estimated time: ${estimatedDuration}`}
          </div>
        </div>
      )
    };

    return (
      <ErrorPage
        theme={theme}
        config={config}
        className={className}
        testId={testId}
      />
    );
  }
}

export default MaintenancePage;
