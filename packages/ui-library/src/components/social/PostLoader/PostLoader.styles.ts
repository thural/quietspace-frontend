/**
 * PostLoader Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostLoader component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getShadow, getTransition, getBorderWidth } from '../../utils';

export const PostLoaderContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  position: relative;
`;

export const PostLoaderLoading = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
`;

export const PostLoaderSkeleton = styled.div<{ theme: EnhancedTheme }>`
  padding: ${(props: any) => getSpacing(props.theme, 'md')};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
  border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};

  .skeleton-header {
    height: 24px;
    background: linear-gradient(90deg, ${(props: any) => getColor(props.theme, 'border.light')} 25%, ${(props: any) => getColor(props.theme, 'border.medium')} 50%, ${(props: any) => getColor(props.theme, 'border.light')} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
  }

  .skeleton-content {
    height: 60px;
    background: linear-gradient(90deg, ${(props: any) => getColor(props.theme, 'border.light')} 25%, ${(props: any) => getColor(props.theme, 'border.medium')} 50%, ${(props: any) => getColor(props.theme, 'border.light')} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
  }

  .skeleton-meta {
    height: 16px;
    width: 120px;
    background: linear-gradient(90deg, ${(props: any) => getColor(props.theme, 'border.light')} 25%, ${(props: any) => getColor(props.theme, 'border.medium')} 50%, ${(props: any) => getColor(props.theme, 'border.light')} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
  }

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
  }
`;

export const PostLoaderError = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${(props: any) => getSpacing(props.theme, 'xl')};
  text-align: center;
  background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.danger')};

  .error-message {
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColor(props.theme, 'text.danger')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};
  }

  .retry-button {
    padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'md')}`};
    background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
    color: ${(props: any) => getColor(props.theme, 'text.inverse')};
    border: none;
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

    &:hover {
      background-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
    }

    &:active {
      transform: translateY(1px);
    }
  }
`;

export const PostLoaderEmpty = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${(props: any) => getSpacing(props.theme, 'xl')};
  text-align: center;
  background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};

  p {
    margin: 0;
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColor(props.theme, 'text.secondary')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
  }
`;

export const PostLoaderContent = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;

  .post-card {
    padding: ${(props: any) => getSpacing(props.theme, 'md')};
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
    border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    box-shadow: ${(props: any) => getShadow(props.theme, 'sm')};

    &:hover {
      box-shadow: ${(props: any) => getShadow(props.theme, 'md')};
      transform: translateY(-2px);
    }

    .post-header {
      margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
      padding-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
      border-bottom: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

      h3 {
        margin: 0;
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
        font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
        color: ${(props: any) => getColor(props.theme, 'text.primary')};
        line-height: 1.3;
      }

      .post-author {
        margin: ${(props: any) => getSpacing(props.theme, 'xs')} 0 0 0;
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
        color: ${(props: any) => getColor(props.theme, 'text.secondary')};
        font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
      }
    }

    .post-content {
      margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};

      p {
        margin: 0;
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
        color: ${(props: any) => getColor(props.theme, 'text.primary')};
        line-height: 1.6;
        word-wrap: break-word;
      }
    }

    .post-meta {
      padding-top: ${(props: any) => getSpacing(props.theme, 'sm')};
      border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

      .post-timestamp {
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
        font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.regular')};
      }
    }

    @media (max-width: 768px) {
      padding: ${(props: any) => getSpacing(props.theme, 'sm')};

      .post-header h3 {
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      }

      .post-content p {
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      }
    }
  }
`;
