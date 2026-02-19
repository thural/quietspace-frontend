/**
 * PostContent Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostContent component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

export const PostContentContainer = styled.div<{ theme?: ThemeTokens }>`
  width: 100%;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    opacity: 0.8;
  }

  .post-photo {
    margin: ${(props) => (props.theme || THEME_DEFAULTS).spacing.md} 0;
    border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.md};
    overflow: hidden;
    background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.secondary};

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
    margin: ${(props) => (props.theme || THEME_DEFAULTS).spacing.md} 0;
    padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm};
    background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.secondary};
    border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.sm};
    border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};

    .poll-question {
      font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.base};
      font-weight: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontWeight.semibold};
      color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.primary};
      margin-bottom: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm};
    }

    .poll-options {
      display: flex;
      flex-direction: column;
      gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};

      .poll-option {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs} ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm};
        background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.primary};
        border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.xs};
        border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};

        span:first-child {
          font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.sm};
          color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.primary};
        }

        .vote-count {
          font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.xs};
          color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.secondary};
          font-weight: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontWeight.medium};
        }
      }
    }
  }

  @media (max-width: 768px) {
    .post-photo {
      margin: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm} 0;
    }

    .post-poll {
      margin: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm} 0;
      padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};

      .poll-question {
        font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.sm};
      }

      .poll-options {
        .poll-option {
          padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs} ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};

          span:first-child {
            font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.xs};
          }
        }
      }
    }
  }
`;
