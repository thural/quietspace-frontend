/**
 * PostContent Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostContent component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates post content container styles
 */
export const createPostContentStyles = (theme: ThemeTokens) => {
  return css`
    width: 100%;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.8;
    }

    .post-photo {
      margin: ${theme.spacing.md} 0;
      border-radius: ${theme.radius.md};
      overflow: hidden;
      background-color: ${theme.colors.background.secondary};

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
      margin: ${theme.spacing.md} 0;
      padding: ${theme.spacing.sm};
      background-color: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.sm};
      border: 1px solid ${theme.colors.border.light};

      .poll-question {
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
        margin-bottom: ${theme.spacing.sm};
      }

      .poll-options {
        .poll-option {
          padding: ${theme.spacing.xs} ${theme.spacing.xs};

          span:first-child {
            font-size: ${theme.typography.fontSize.xs};
          }
        }

        .vote-count {
          font-size: ${theme.typography.fontSize.xs};
          color: ${theme.colors.text.secondary};
          font-weight: ${theme.typography.fontWeight.medium};
        }
      }
    }

    @media (max-width: 768px) {
      .post-photo {
        margin: ${theme.spacing.sm} 0;
      }

      .post-poll {
        margin: ${theme.spacing.sm} 0;
        padding: ${theme.spacing.xs};

        .poll-options {
          .poll-option {
            padding: ${theme.spacing.xs} ${theme.spacing.xs};
          }
        }
      }
    }
  `;
};
