/**
 * PostContent Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostContent component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils';

export const PostContentContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  cursor: pointer;
  transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

  &:hover {
    opacity: 0.8;
  }

  .post-photo {
    margin: ${(props: any) => getSpacing(props.theme, 'md')} 0;
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    overflow: hidden;
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};

    img {
      width: 100%;
      height: auto;
      object-fit: cover;
      transition: ${(props: any) => getTransition(props.theme, 'transform', 'fast', 'ease')};

      &:hover {
        transform: scale(1.02);
      }
    }
  }

  .post-poll {
    margin: ${(props: any) => getSpacing(props.theme, 'md')} 0;
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

    .poll-question {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
    }

    .poll-options {
      display: flex;
      flex-direction: column;
      gap: ${(props: any) => getSpacing(props.theme, 'xs')};

      .poll-option {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: ${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')};
        background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
        border-radius: ${(props: any) => getRadius(props.theme, 'xs')};
        border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

        span:first-child {
          font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
          color: ${(props: any) => getColor(props.theme, 'text.primary')};
        }

        .vote-count {
          font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
          color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
          font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
        }
      }
    }
  }

  @media (max-width: 768px) {
    .post-photo {
      margin: ${(props: any) => getSpacing(props.theme, 'sm')} 0;
    }

    .post-poll {
      margin: ${(props: any) => getSpacing(props.theme, 'sm')} 0;
      padding: ${(props: any) => getSpacing(props.theme, 'xs')};

      .poll-question {
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      }

      .poll-options {
        .poll-option {
          padding: ${(props: any) => getSpacing(props.theme, 'xxs')} ${(props: any) => getSpacing(props.theme, 'xs')};

          span:first-child {
            font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
          }
        }
      }
    }
  }
`;
