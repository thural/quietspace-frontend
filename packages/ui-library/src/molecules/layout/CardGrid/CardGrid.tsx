/**
 * CardGrid Molecule - Grid layout for Card organisms
 * 
 * Provides responsive grid layout for Card components with consistent
 * spacing, alignment, and responsive behavior. Built using atomic
 * Container components for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import type { IContainerProps } from '../../../atoms/Container/interfaces';

/**
 * CardGrid props interface
 */
export interface ICardGridProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Cards to display in grid */
  children: ReactNode;

  /** Number of columns in grid */
  columns?: 1 | 2 | 3 | 4 | 6 | 12;

  /** Responsive columns */
  responsiveColumns?: {
    xs?: 1 | 2 | 3 | 4 | 6 | 12;
    sm?: 1 | 2 | 3 | 4 | 6 | 12;
    md?: 1 | 2 | 3 | 4 | 6 | 12;
    lg?: 1 | 2 | 3 | 4 | 6 | 12;
    xl?: 1 | 2 | 3 | 4 | 6 | 12;
  };

  /** Gap between cards */
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

  /** Grid alignment */
  align?: 'start' | 'center' | 'end' | 'stretch';

  /** Grid justification */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

  /** Component size */
  size?: ComponentSize;
}

/**
 * CardGrid Molecule Component
 * 
 * Enterprise-grade grid layout molecule for organizing Card components
 * with responsive design and atomic composition.
 */
export class CardGrid extends PureComponent<ICardGridProps> {
  static displayName = 'CardGrid';

  static defaultProps: Partial<ICardGridProps> = {
    columns: 3,
    gap: 'md',
    align: 'stretch',
    justify: 'start',
    size: 'md'
  };

  /**
   * Get grid gap styles
   */
  private getGapStyles = (gap: string, theme: ThemeTokens): React.CSSProperties => {
    const gapMap = {
      xs: theme.spacing.xs,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.xl
    };

    return {
      gap: gapMap[gap as keyof typeof gapMap] || gap
    };
  };

  /**
   * Get grid template columns
   */
  private getGridColumns = (columns: number): string => {
    return `repeat(${columns}, 1fr)`;
  };

  /**
   * Get responsive grid styles
   */
  private getGridStyles = (): React.CSSProperties => {
    const { columns, responsiveColumns, gap, align, justify, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const gridStyles: React.CSSProperties = {
      display: 'grid',
      gridTemplateColumns: this.getGridColumns(columns || 3),
      alignItems: align,
      justifyContent: justify,
      ...this.getGapStyles(gap || 'md', currentTheme)
    };

    // Add responsive columns if provided
    if (responsiveColumns) {
      const mediaQueries: string[] = [];

      if (responsiveColumns.xs) {
        mediaQueries.push(`
          @media (max-width: 576px) {
            grid-template-columns: ${this.getGridColumns(responsiveColumns.xs)};
          }
        `);
      }

      if (responsiveColumns.sm) {
        mediaQueries.push(`
          @media (min-width: 576px) and (max-width: 768px) {
            grid-template-columns: ${this.getGridColumns(responsiveColumns.sm)};
          }
        `);
      }

      if (responsiveColumns.md) {
        mediaQueries.push(`
          @media (min-width: 768px) and (max-width: 992px) {
            grid-template-columns: ${this.getGridColumns(responsiveColumns.md)};
          }
        `);
      }

      if (responsiveColumns.lg) {
        mediaQueries.push(`
          @media (min-width: 992px) and (max-width: 1200px) {
            grid-template-columns: ${this.getGridColumns(responsiveColumns.lg)};
          }
        `);
      }

      if (responsiveColumns.xl) {
        mediaQueries.push(`
          @media (min-width: 1200px) {
            grid-template-columns: ${this.getGridColumns(responsiveColumns.xl)};
          }
        `);
      }

      // Add media query styles
      return {
        ...gridStyles,
        // Add responsive styles via CSS-in-JS
        '@media': mediaQueries.join('\n')
      } as any;
    }

    return gridStyles;
  };

  /**
   * Render CardGrid molecule
   */
  public render(): ReactNode {
    const {
      children,
      className = '',
      testId,
      size = 'md',
      theme
    } = this.props;

    return (
      <Container
        variant="default"
        className={cx('card-grid', className)}
        style={this.getGridStyles()}
        testId={testId}
        theme={theme}
      >
        {children}
      </Container>
    );
  }
}

export default CardGrid;
