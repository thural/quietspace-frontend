
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createTitleStyles } from './styles/index';
import { ITitleProps } from './interfaces/ITitle';

/**
 * Enterprise Title Component
 * 
 * A specialized heading component for titles and headings
 * with consistent styling, theme integration, and responsive design.
 * Built with enterprise patterns and Emotion CSS for optimal performance.
 * 
 * @example
 * ```tsx
 * <Title 
 *   variant="h1" 
 *   size="32px" 
 *   color="text.primary"
 * >
 *   Page Title
 * </Title>
 * ```
 */
class Title extends PureComponent<ITitleProps> {
  /**
   * Renders the title element with enterprise styling
   * 
   * @returns JSX element representing the title component
   */
  override render(): ReactNode {
    const { children, theme, className, testId, ...typographyProps } = this.props;

    // Theme is required for proper styling. If not provided, we should not render
    // or use a minimal fallback. For now, we'll use a type-safe approach.
    if (!theme) {
      console.warn('Title component: theme prop is required for proper styling');
      // Return a minimal unstyled title when theme is not available
      return (
        <h1 className={className} data-testid={testId}>
          {children}
        </h1>
      );
    }

    return (
      <h1
        className={`${createTitleStyles(theme, typographyProps)} ${className || ''}`}
        data-testid={testId}
      >
        {children}
      </h1>
    );
  }
}

export default Title;
