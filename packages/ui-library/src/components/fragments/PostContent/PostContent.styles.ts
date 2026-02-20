/**
 * PostContent Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostContent component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Creates post content container styles
 */
export const createPostContentStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;

  return css`
    width: 100%;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.8;
    }

    .post-photo {
      margin: ${currentTheme.spacing.md} 0;
      border-radius: ${currentTheme.radius.md};
      overflow: hidden;
      background-color: ${currentTheme.colors.background.secondary};

      img {
        width: 100%;
        height: auto;
        object-fit: cover;
        transition: transform 0.2s ease;

        &:hover {
          transform: scale(1.02);
        }
      }
    }

    .post-poll {
      margin: ${currentTheme.spacing.md} 0;
      padding: ${currentTheme.spacing.sm};
      background-color: ${currentTheme.colors.background.secondary};
      border-radius: ${currentTheme.radius.sm};
      border: 1px solid ${currentTheme.colors.border.light};

      .poll-question {
        font-size: ${currentTheme.typography.fontSize.base};
        font-weight: ${currentTheme.typography.fontWeight.semibold};
        color: ${currentTheme.colors.text.primary};
        margin-bottom: ${currentTheme.spacing.sm};
      }

      .poll-options {
        .poll-option {
          padding: ${currentTheme.spacing.xs} ${currentTheme.spacing.xs};

          span:first-child {
            font-size: ${currentTheme.typography.fontSize.xs};
          }
        }

        .vote-count {
          font-size: ${currentTheme.typography.fontSize.xs};
          color: ${currentTheme.colors.text.secondary};
          font-weight: ${currentTheme.typography.fontWeight.medium};
        }
      }
    }

    @media (max-width: 768px) {
      .post-photo {
        margin: ${currentTheme.spacing.sm} 0;
      }

      .post-poll {
        margin: ${currentTheme.spacing.sm} 0;
        padding: ${currentTheme.spacing.xs};

        .poll-options {
          .poll-option {
            padding: ${currentTheme.spacing.xs} ${currentTheme.spacing.xs};
          }
        }
      }
    }
  `;
};
