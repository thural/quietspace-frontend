/**
 * Media Query Utilities.
 *
 * Responsive design utilities for media queries.
 * Provides clean separation of media query logic.
 * 
 * Moved from core theming to shared UI utilities.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';

/**
 * Responsive utility for media queries
 */
export const mediaQuery = {
  mobile: '@media (max-width: 768px)',
  wide: '@media (min-width: 769px)',
  tablet: '@media (min-width: 769px) and (max-width: 1024px)',
  desktop: '@media (min-width: 1025px)'
};

/**
 * Create responsive styles
 */
export const createResponsiveStyles = (breakpoint: keyof typeof mediaQuery) => (styles: any) => css`
    ${mediaQuery[breakpoint]} {
      ${styles}
    }
  `;
