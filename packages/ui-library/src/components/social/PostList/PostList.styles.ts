/**
 * PostList Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostList component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacingValue, getColorValue, getTypographyValue, getRadiusValue, getShadowValue, getTransitionValue, getBorderWidthValue } from '../../utils';

export const PostListContainer = styled.div<{ theme: ThemeTokens }>`
  display: flex;
  flex-direction: column;
  gap: ${(props: any) => getSpacingValue(props.theme, 'md')};
  width: 100%;

  @media (max-width: 768px) {
    gap: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  }
`;

export const PostListLoading = styled.div<{ theme: ThemeTokens }>`
  display: flex;
  flex-direction: column;
  gap: ${(props: any) => getSpacingValue(props.theme, 'md')};
  width: 100%;
`;

export const PostSkeleton = styled.div<{ theme: ThemeTokens }>`
  padding: ${(props: any) => getSpacingValue(props.theme, 'md')};
  border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
  background-color: ${(props: any) => getColorValue(props.theme, 'background.secondary')};
  border: ${(props: any) => getBorderWidthValue(props.theme, 'sm')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};

  .skeleton-header {
    height: 24px;
    background: linear-gradient(90deg, ${(props: any) => getColorValue(props.theme, 'border.light')} 25%, ${(props: any) => getColorValue(props.theme, 'border.medium')} 50%, ${(props: any) => getColorValue(props.theme, 'border.light')} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
    margin-bottom: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  }

  .skeleton-content {
    height: 60px;
    background: linear-gradient(90deg, ${(props: any) => getColorValue(props.theme, 'border.light')} 25%, ${(props: any) => getColorValue(props.theme, 'border.medium')} 50%, ${(props: any) => getColorValue(props.theme, 'border.light')} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
    margin-bottom: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  }

  .skeleton-meta {
    height: 16px;
    width: 120px;
    background: linear-gradient(90deg, ${(props: any) => getColorValue(props.theme, 'border.light')} 25%, ${(props: any) => getColorValue(props.theme, 'border.medium')} 50%, ${(props: any) => getColorValue(props.theme, 'border.light')} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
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
    padding: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  }
`;

export const PostListEmpty = styled.div<{ theme: ThemeTokens }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${(props: any) => getSpacingValue(props.theme, 'xl')};
  text-align: center;
  background-color: ${(props: any) => getColorValue(props.theme, 'background.secondary')};
  border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
  border: ${(props: any) => getBorderWidthValue(props.theme, 'sm')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};

  p {
    margin: 0;
    font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColorValue(props.theme, 'text.primary')};
    font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.medium')};
    line-height: 1.3;
  }
`;

export const PostListItem = styled.div<{ theme: ThemeTokens }>`
  width: 100%;
`;

export const PostListItemCard = styled.div<{ theme: ThemeTokens }>`
  padding: ${(props: any) => getSpacingValue(props.theme, 'md')};
  border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
  background-color: ${(props: any) => getColorValue(props.theme, 'background.primary')};
  border: ${(props: any) => getBorderWidthValue(props.theme, 'sm')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};
  transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};
  box-shadow: ${(props: any) => getShadowValue(props.theme, 'sm')};

  &:hover {
    box-shadow: ${(props: any) => getShadowValue(props.theme, 'md')};
    transform: translateY(-2px);
  }

  .post-header {
    margin-bottom: ${(props: any) => getSpacingValue(props.theme, 'sm')};
    padding-bottom: ${(props: any) => getSpacingValue(props.theme, 'sm')};
    border-bottom: ${(props: any) => getBorderWidthValue(props.theme, 'xs')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};

    h3 {
      margin: 0;
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.lg')};
      font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.semibold')};
      color: ${(props: any) => getColorValue(props.theme, 'text.primary')};
      line-height: 1.3;
    }

    .post-author {
      margin: ${(props: any) => getSpacingValue(props.theme, 'xs')} 0 0 0;
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.sm')};
      color: ${(props: any) => getColorValue(props.theme, 'text.secondary')};
      font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.medium')};
    }
  }

  .post-content {
    margin-bottom: ${(props: any) => getSpacingValue(props.theme, 'md')};

    p {
      margin: 0;
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
      color: ${(props: any) => getColorValue(props.theme, 'text.primary')};
      line-height: 1.6;
      word-wrap: break-word;
    }
  }

  .post-meta {
    padding-top: ${(props: any) => getSpacingValue(props.theme, 'sm')};
    border-top: ${(props: any) => getBorderWidthValue(props.theme, 'xs')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};

    .post-timestamp {
      color: ${(props: any) => getColorValue(props.theme, 'text.tertiary')};
      font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.regular')};
    }
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacingValue(props.theme, 'sm')};

    .post-header h3 {
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
    }

    .post-content p {
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.sm')};
    }
  }
`;
