/**
 * PostLoader Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostLoader component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacingValue, getColorValue, getTypographyValue, getRadiusValue, getShadowValue, getTransitionValue, getBorderWidthValue } from '../../utils';

export const PostLoaderContainer = styled.div<{ theme: ThemeTokens }>`
  width: 100%;
  position: relative;
`;

export const PostLoaderLoading = styled.div<{ theme: ThemeTokens }>`
  width: 100%;
`;

export const PostLoaderSkeleton = styled.div<{ theme: ThemeTokens }>`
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

export const PostLoaderError = styled.div<{ theme: ThemeTokens }>`
  padding: ${(props: any) => getSpacingValue(props.theme, 'md')};
  border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
  background-color: ${(props: any) => getColorValue(props.theme, 'background.secondary')};
  border: ${(props: any) => getBorderWidthValue(props.theme, 'sm')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};

  p {
    margin: 0;
    font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColorValue(props.theme, 'text.secondary')};
    font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.medium')};
    line-height: 1.3;
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  }
`;

export const PostLoaderRetry = styled.div<{ theme: ThemeTokens }>`
  margin-top: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  text-align: center;

  button {
    padding: ${(props: any) => getSpacingValue(props.theme, 'sm')} ${(props: any) => getSpacingValue(props.theme, 'md')};
    border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
    background-color: ${(props: any) => getColorValue(props.theme, 'primary.main')};
    border: ${(props: any) => getBorderWidthValue(props.theme, 'sm')} solid ${(props: any) => getColorValue(props.theme, 'primary.main')};
    color: ${(props: any) => getColorValue(props.theme, 'text.primary')};
    font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.sm')};
    font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

    &:hover {
      background-color: ${(props: any) => getColorValue(props.theme, 'primary.dark')};
      border-color: ${(props: any) => getColorValue(props.theme, 'primary.dark')};
      transform: translateY(-1px);
      box-shadow: ${(props: any) => getShadowValue(props.theme, 'md')};
    }

    &:active {
      transform: translateY(0);
      box-shadow: ${(props: any) => getShadowValue(props.theme, 'sm')};
    }
  }
`;

export const PostLoaderEmpty = styled.div<{ theme: ThemeTokens }>`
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

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  }
`;
