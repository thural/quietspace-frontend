/** @jsxImportSource @emotion/css */
/**
 * PostHeader Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostHeader component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const postHeaderStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.sm} 0;
  width: 100%;

  .author-info {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.8;
    }

    .author-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      border: 1px solid ${theme.colors.border.light};
    }

    .author-details {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};

      .author-name {
        font-size: ${theme.typography.fontSize.sm};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};

        .verified-badge {
          font-size: ${theme.typography.fontSize.xs};
          color: ${theme.colors.brand[600]};
          background-color: ${theme.colors.brand[100]};
          border-radius: 50%;
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
      }

      .post-timestamp {
        font-size: ${theme.typography.fontSize.xs};
        color: ${theme.colors.text.secondary};
        font-weight: ${theme.typography.fontWeight.normal};
      }
    }
  }

  .post-menu-button {
    background: none;
    border: none;
    font-size: ${theme.typography.fontSize.lg};
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${theme.colors.brand[100]}40;
    }
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.xs} 0;

    .author-info {
      gap: ${theme.spacing.xs};

      .author-avatar {
        width: 28px;
        height: 28px;
      }

      .author-details {
        .author-name {
          font-size: ${theme.typography.fontSize.xs};

          .verified-badge {
            width: 14px;
            height: 14px;
            font-size: 10px;
          }
        }

        .post-timestamp {
          font-size: ${theme.typography.fontSize.xs};
        }
      }
    }

    .post-menu-button {
      font-size: ${theme.typography.fontSize.base};
      padding: ${theme.spacing.xs};
    }
  }
`;
