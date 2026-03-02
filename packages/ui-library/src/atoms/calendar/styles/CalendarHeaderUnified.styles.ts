/**
 * Unified CalendarHeader Component Styles
 * 
 * Consolidated styling functions combining features from both
 * CalendarHeader implementations with theme integration.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates styles for the unified CalendarHeader component
 * 
 * @param theme - Theme tokens object
 * @param size - Component size
 * @returns Style object with all CSS classes
 */
export const createCalendarHeaderStyles = (
  theme?: ThemeTokens,
  size: ComponentSize = 'md'
): {
  container: string;
  navigation: string;
  navButton: string;
  navButtonDisabled: string;
  title: string;
  titleText: string;
  selectors: string;
  select: string;
} => {
  const sizeConfig = {
    sm: {
      padding: theme?.spacing?.sm || '0.5rem',
      fontSize: theme?.typography?.fontSize?.sm || '0.875rem',
      buttonSize: theme?.spacing?.lg || '1.5rem',
      iconSize: theme?.spacing?.md || '1rem'
    },
    md: {
      padding: theme?.spacing?.md || '1rem',
      fontSize: theme?.typography?.fontSize?.base || '1rem',
      buttonSize: theme?.spacing?.xl || '2rem',
      iconSize: theme?.spacing?.lg || '1.5rem'
    },
    lg: {
      padding: theme?.spacing?.lg || '1.5rem',
      fontSize: theme?.typography?.fontSize?.lg || '1.125rem',
      buttonSize: '2.5rem',
      iconSize: theme?.spacing?.xl || '2rem'
    }
  };

  const config = sizeConfig[size as keyof typeof sizeConfig] || sizeConfig.md;

  return {
    container: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${config.padding};
      background-color: #ffffff;
      border-bottom: 1px solid #e5e7eb;
      font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
    `,

    navigation: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      gap: ${config.padding};
    `,

    navButton: css`
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${config.buttonSize};
      height: ${config.buttonSize};
      border: 1px solid #e5e7eb;
      background-color: #ffffff;
      color: #111827;
      border-radius: ${theme?.radius?.md || '0.375rem'};
      font-size: ${config.iconSize};
      cursor: pointer;
      transition: all 0.2s ease-in-out;

      &:hover:not(:disabled) {
        background-color: #f9fafb;
        border-color: #d1d5db;
      }

      &:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
      }

      &:active:not(:disabled) {
        background-color: #f3f4f6;
      }
    `,

    navButtonDisabled: css`
      opacity: 0.5;
      cursor: not-allowed;
      
      &:hover {
        background-color: #ffffff;
        border-color: #e5e7eb;
      }
    `,

    title: css`
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 1;
      font-weight: ${theme?.typography?.fontWeight?.semibold || '600'};
      color: #111827;
    `,

    titleText: css`
      font-size: ${config.fontSize};
      font-weight: inherit;
      color: inherit;
    `,

    selectors: css`
      display: flex;
      align-items: center;
      gap: ${theme?.spacing?.sm || '0.5rem'};
    `,

    select: css`
      padding: ${theme?.spacing?.xs || '0.25rem'} ${theme?.spacing?.sm || '0.5rem'};
      border: 1px solid #e5e7eb;
      background-color: #ffffff;
      color: #111827;
      border-radius: ${theme?.radius?.sm || '0.25rem'};
      font-size: ${config.fontSize};
      font-weight: inherit;
      cursor: pointer;
      transition: all 0.2s ease-in-out;

      &:hover {
        border-color: #d1d5db;
      }

      &:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
        border-color: #3b82f6;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `
  };
};
