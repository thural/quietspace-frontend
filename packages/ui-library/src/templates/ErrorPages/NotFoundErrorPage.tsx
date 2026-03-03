/**
 * 404 Error Page Component
 * 
 * Pre-configured 404 error page with optimized
 * content and actions for page not found scenarios.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import ErrorPage from './ErrorPage';
import { ERROR_PAGE_CONFIGS } from './interfaces/ErrorPages.types';

/**
 * 404 Error Page Component
 * 
 * A specialized error page component specifically designed
 * for 404 Page Not Found errors with optimized content
 * and user-friendly navigation options.
 */
export class NotFoundErrorPage extends React.PureComponent<{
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
  
  /** Custom actions */
  actions?: Array<{
    id: string;
    label: string;
    onClick?: () => void;
    url?: string;
  }>;
  
  /** Search handler */
  onSearch?: (query: string) => void;
}> {
  static defaultProps = {
    testId: 'not-found-error-page'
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
      actions,
      onSearch
    } = this.props;

    // Create custom configuration with overrides
    const config = {
      ...ERROR_PAGE_CONFIGS['404'],
      title: title || ERROR_PAGE_CONFIGS['404'].title,
      subtitle: subtitle || ERROR_PAGE_CONFIGS['404'].subtitle,
      description: description || ERROR_PAGE_CONFIGS['404'].description,
      actions: actions || ERROR_PAGE_CONFIGS['404'].actions
    };

    return (
      <ErrorPage
        theme={theme}
        config={config}
        className={className}
        testId={testId}
        onSearch={onSearch}
      />
    );
  }
}

export default NotFoundErrorPage;
