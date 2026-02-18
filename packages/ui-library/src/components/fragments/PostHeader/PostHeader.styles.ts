/**
 * PostHeader Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostHeader component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '@core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils';

export const PostHeaderContainer = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${(props: any) => getSpacing(props.theme, 'sm')} 0;
  width: 100%;

  .author-info {
    display: flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'sm')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

    &:hover {
      opacity: 0.8;
    }

    .author-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    }

    .author-details {
      display: flex;
      flex-direction: column;
      gap: ${(props: any) => getSpacing(props.theme, 'xxs')};

      .author-name {
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
        font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
        color: ${(props: any) => getColor(props.theme, 'text.primary')};
        display: flex;
        align-items: center;
        gap: ${(props: any) => getSpacing(props.theme, 'xxs')};

        .verified-badge {
          font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
          color: ${(props: any) => getColor(props.theme, 'primary.main')};
          background-color: ${(props: any) => getColor(props.theme, 'primary.light')};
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
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
        font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.regular')};
      }
    }
  }

  .post-menu-button {
    background: none;
    border: none;
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
    color: ${(props: any) => getColor(props.theme, 'text.secondary')};
    cursor: pointer;
    padding: ${(props: any) => getSpacing(props.theme, 'xs')};
    border-radius: ${(props: any) => getRadius(props.theme, 'xs')};
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}40;
    }
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacing(props.theme, 'xs')} 0;

    .author-info {
      gap: ${(props: any) => getSpacing(props.theme, 'xs')};

      .author-avatar {
        width: 28px;
        height: 28px;
      }

      .author-details {
        .author-name {
          font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};

          .verified-badge {
            width: 14px;
            height: 14px;
            font-size: 10px;
          }
        }

        .post-timestamp {
          font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
        }
      }
    }

    .post-menu-button {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      padding: ${(props: any) => getSpacing(props.theme, 'xxs')};
    }
  }
`;
