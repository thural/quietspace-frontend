/**
 * 500 Error Page Component
 * 
 * Pre-configured 500 error page with optimized
 * content and actions for server error scenarios.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import ErrorPage from './ErrorPage';
import { ERROR_PAGE_CONFIGS } from './interfaces/ErrorPages.types';

/**
 * 500 Error Page Component
 * 
 * A specialized error page component specifically designed
 * for 500 Server Error scenarios with appropriate messaging
 * and recovery actions.
 */
export class ServerErrorPage extends React.PureComponent<{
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
  
  /** Custom error details */
  details?: string;
  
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
}> {
  static defaultProps = {
    testId: 'server-error-page'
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
      details,
      actions,
      contact
    } = this.props;

    // Create custom configuration with overrides
    const config = {
      ...ERROR_PAGE_CONFIGS['500'],
      title: title || ERROR_PAGE_CONFIGS['500'].title,
      subtitle: subtitle || ERROR_PAGE_CONFIGS['500'].subtitle,
      description: description || ERROR_PAGE_CONFIGS['500'].description,
      details,
      actions: actions || ERROR_PAGE_CONFIGS['500'].actions,
      contact: contact || ERROR_PAGE_CONFIGS['500'].contact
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

export default ServerErrorPage;
