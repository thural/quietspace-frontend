/**
 * RepostCard Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for RepostCard component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getShadow, getTransition, getBorderWidth } from '../../utils';

export const RepostCardContainer = styled.div<{ theme: EnhancedTheme }>`
  padding: ${(props: any) => getSpacing(props.theme, 'md')};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
  border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
  transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
  box-shadow: ${(props: any) => getShadow(props.theme, 'sm')};
  position: relative;

  &:hover {
    box-shadow: ${(props: any) => getShadow(props.theme, 'md')};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
  }
`;

export const RepostHeader = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
  padding-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
  border-bottom: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
`;

export const RepostInfo = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  align-items: center;
  gap: ${(props: any) => getSpacing(props.theme, 'xs')};
  font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
  color: ${(props: any) => getColor(props.theme, 'text.secondary')};

  .repost-icon {
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
  }

  .repost-text {
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    color: ${(props: any) => getColor(props.theme, 'text.primary')};
  }

  .repost-timestamp {
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
    color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: ${(props: any) => getSpacing(props.theme, 'xxs')};
  }
`;

export const OriginalPost = styled.div<{ theme: EnhancedTheme }>`
  background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
  border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
  padding: ${(props: any) => getSpacing(props.theme, 'sm')};
  border-left: 3px solid ${(props: any) => getColor(props.theme, 'primary.main')};

  .post-header {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};

    h4 {
      margin: 0;
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      line-height: 1.3;
    }

    .post-author {
      margin: ${(props: any) => getSpacing(props.theme, 'xs')} 0 0 0;
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
      color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.regular')};
    }
  }

  .post-content {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};

    p {
      margin: 0;
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      line-height: 1.5;
      word-wrap: break-word;
    }
  }

  .post-meta {
    .post-timestamp {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
      color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.regular')};
    }
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacing(props.theme, 'xs')};

    .post-header h4 {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    }

    .post-content p {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
    }
  }
`;

export const RepostChildren = styled.div<{ theme: EnhancedTheme }>`
  margin-top: ${(props: any) => getSpacing(props.theme, 'md')};
  padding-top: ${(props: any) => getSpacing(props.theme, 'md')};
  border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
`;
