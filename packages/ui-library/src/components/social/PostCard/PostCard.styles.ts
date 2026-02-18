/**
 * PostCard Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostCard component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getShadow, getTransition, getBorderWidth } from '../../utils';

export const PostCardContainer = styled.div<{ theme: EnhancedTheme }>`
  padding: ${(props: any) => getSpacing(props.theme, 'md')};
  position: relative;
  font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
  margin: ${(props: any) => `${getSpacing(props.theme, 'md')} 0`};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
  border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
  transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
  box-shadow: ${(props: any) => getShadow(props.theme, 'sm')};

  &:hover {
    box-shadow: ${(props: any) => getShadow(props.theme, 'md')};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
    margin: ${(props: any) => `${getSpacing(props.theme, 'sm')} 0`};
  }
`;

export const PostHeader = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  flex-direction: column;
  gap: ${(props: any) => getSpacing(props.theme, 'xs')};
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

  @media (max-width: 768px) {
    h3 {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    }
  }
`;

export const PostAuthor = styled.p<{ theme: EnhancedTheme }>`
  margin: 0;
  font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
  color: ${(props: any) => getColor(props.theme, 'text.secondary')};
  font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
`;

export const PostContent = styled.div<{ theme: EnhancedTheme }>`
  margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};
  
  p {
    margin: 0;
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColor(props.theme, 'text.primary')};
    line-height: 1.6;
    word-wrap: break-word;
  }

  @media (max-width: 768px) {
    p {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    }
  }
`;

export const PostMeta = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-top: ${(props: any) => getSpacing(props.theme, 'sm')};
  border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
`;

export const PostTimestamp = styled.span<{ theme: EnhancedTheme }>`
  font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
  color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
  font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.regular')};
`;

export const PostChildren = styled.div<{ theme: EnhancedTheme }>`
  margin-top: ${(props: any) => getSpacing(props.theme, 'md')};
  padding-top: ${(props: any) => getSpacing(props.theme, 'md')};
  border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
`;
