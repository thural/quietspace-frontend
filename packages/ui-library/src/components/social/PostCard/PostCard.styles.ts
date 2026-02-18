/**
 * PostCard Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostCard component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacingValue, getColorValue, getTypographyValue, getRadiusValue, getShadowValue, getTransitionValue, getBorderWidthValue } from '../../utils';

export const PostCardContainer = styled.div<{ theme: ThemeTokens }>`
  padding: ${(props: any) => getSpacingValue(props.theme, 'md')};
  position: relative;
  font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
  margin: ${(props: any) => `${getSpacingValue(props.theme, 'md')} 0`};
  border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
  background-color: ${(props: any) => getColorValue(props.theme, 'background.primary')};
  border: ${(props: any) => getBorderWidthValue(props.theme, 'sm')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};
  transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};
  box-shadow: ${(props: any) => getShadowValue(props.theme, 'sm')};

  &:hover {
    box-shadow: ${(props: any) => getShadowValue(props.theme, 'md')};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacingValue(props.theme, 'sm')};
    margin: ${(props: any) => `${getSpacingValue(props.theme, 'sm')} 0`};
  }
`;

export const PostHeader = styled.div<{ theme: ThemeTokens }>`
  display: flex;
  flex-direction: column;
  gap: ${(props: any) => getSpacingValue(props.theme, 'xs')};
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

  @media (max-width: 768px) {
    h3 {
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
    }
  }
`;

export const PostAuthor = styled.p<{ theme: ThemeTokens }>`
  margin: 0;
  font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.sm')};
  color: ${(props: any) => getColorValue(props.theme, 'text.secondary')};
  font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.medium')};
`;

export const PostContent = styled.div<{ theme: ThemeTokens }>`
  margin-bottom: ${(props: any) => getSpacingValue(props.theme, 'md')};
  
  p {
    margin: 0;
    font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColorValue(props.theme, 'text.primary')};
    line-height: 1.6;
    word-wrap: break-word;
  }

  @media (max-width: 768px) {
    p {
      font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.sm')};
    }
  }
`;

export const PostMeta = styled.div<{ theme: ThemeTokens }>`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-top: ${(props: any) => getSpacingValue(props.theme, 'sm')};
  border-top: ${(props: any) => getBorderWidthValue(props.theme, 'xs')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};
`;

export const PostTimestamp = styled.span<{ theme: ThemeTokens }>`
  font-size: ${(props: any) => getTypographyValue(props.theme, 'fontSize.xs')};
  color: ${(props: any) => getColorValue(props.theme, 'text.tertiary')};
  font-weight: ${(props: any) => getTypographyValue(props.theme, 'fontWeight.regular')};
`;

export const PostChildren = styled.div<{ theme: ThemeTokens }>`
  margin-top: ${(props: any) => getSpacingValue(props.theme, 'md')};
  padding-top: ${(props: any) => getSpacingValue(props.theme, 'md')};
  border-top: ${(props: any) => getBorderWidthValue(props.theme, 'xs')} solid ${(props: any) => getColorValue(props.theme, 'border.light')};
`;
