/** @jsxImportSource @emotion/css */
/**
 * TruncatedContent Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for TruncatedContent component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const truncatedContentStyles = (theme: ThemeTokens) => css`
  width: 100%;

  .content-text {
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize.base};
    line-height: ${theme.typography.lineHeight.relaxed};
    margin-bottom: ${theme.spacing.sm};
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .toggle-button {
    background: none;
    border: none;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.sm};
    color: ${theme.colors.brand[600]};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing.xs};

    &:hover {
      background-color: ${theme.colors.brand[100]};
      color: ${theme.colors.brand[700]};
      text-decoration: underline;
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${theme.colors.brand[100]}40;
    }

    &::before {
      content: '';
      display: inline-block;
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid currentColor;
      margin-right: ${theme.spacing.xs};
      transition: transform 0.2s ease;
    }

    &[aria-expanded="true"]::before {
      transform: rotate(180deg);
    }
  }

  @media (max-width: 768px) {
    .content-text {
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.normal};
      margin-bottom: ${theme.spacing.xs};
    }

    .toggle-button {
      padding: ${theme.spacing.xs} ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;
