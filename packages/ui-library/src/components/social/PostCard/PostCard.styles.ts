/**
 * PostCard Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostCard component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const postCardContainer = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  position: relative;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  box-shadow: ${theme.shadows.sm};

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
    margin: ${theme.spacing.sm} 0;
  }
`;

export const postHeader = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.sm};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: ${theme.border.xs} solid ${theme.colors.border.light};

  h3 {
    margin: 0;
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    line-height: 1.3;
  }

  @media (max-width: 768px) {
    h3 {
      font-size: ${theme.typography.fontSize.base};
    }
  }
`;

export const postAuthor = (theme: ThemeTokens) => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.typography.fontWeight.medium};
`;

export const postContent = (theme: ThemeTokens) => css`
  margin-bottom: ${theme.spacing.md};
  
  p {
    margin: 0;
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    line-height: 1.6;
    word-wrap: break-word;
  }

  @media (max-width: 768px) {
    p {
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

export const postMeta = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-top: ${theme.spacing.sm};
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
`;

export const postTimestamp = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
  font-weight: ${theme.typography.fontWeight.normal};
`;

export const postChildren = (theme: ThemeTokens) => css`
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
`;
