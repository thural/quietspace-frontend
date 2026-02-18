/**
 * PostCardContainer Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostCardContainer component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '@/shared/ui/components/utils';

export const PostCardContainerWrapper = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  position: relative;
`;

export const PostCardLoading = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  padding: ${(props: any) => getSpacing(props.theme, 'md')};

  .post-skeleton {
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
  }
`;

export const PostCardError = styled.div<{ theme: EnhancedTheme }>`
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

export const PostCardEditing = styled.div<{ theme: EnhancedTheme }>`
  padding: ${(props: any) => getSpacing(props.theme, 'md')};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
  border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.primary')};

  h3 {
    margin: 0 0 ${(props: any) => getSpacing(props.theme, 'md')} 0;
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
    color: ${(props: any) => getColor(props.theme, 'text.primary')};
  }

  .edit-textarea {
    width: 100%;
    min-height: 120px;
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
    border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColor(props.theme, 'text.primary')};
    background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
    resize: vertical;
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};

    &:focus {
      outline: none;
      border-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}20;
    }
  }

  .edit-actions {
    display: flex;
    gap: ${(props: any) => getSpacing(props.theme, 'sm')};
    justify-content: flex-end;

    .save-button, .cancel-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'md')}`};
      border: none;
      border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
      cursor: pointer;
      transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

      &:active {
        transform: translateY(1px);
      }
    }

    .save-button {
      background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      color: ${(props: any) => getColor(props.theme, 'text.inverse')};

      &:hover {
        background-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
      }
    }

    .cancel-button {
      background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};

      &:hover {
        background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
      }
    }
  }
`;

export const PostCardActions = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  gap: ${(props: any) => getSpacing(props.theme, 'xs')};
  padding: ${(props: any) => getSpacing(props.theme, 'sm')} 0;
  border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
  margin-top: ${(props: any) => getSpacing(props.theme, 'sm')};

  .action-button {
    padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'sm')}`};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    border-radius: ${(props: any) => getRadius(props.theme, 'xs')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    background-color: ${(props: any) => getColor(props.theme, 'background.primary')};

    &:hover:not(:disabled) {
      background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    }

    &:active:not(:disabled) {
      transform: translateY(1px);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &.edit-button {
      color: ${(props: any) => getColor(props.theme, 'primary.main')};
      border-color: ${(props: any) => getColor(props.theme, 'primary.main')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
        color: ${(props: any) => getColor(props.theme, 'text.inverse')};
      }
    }

    &.delete-button {
      color: ${(props: any) => getColor(props.theme, 'text.danger')};
      border-color: ${(props: any) => getColor(props.theme, 'border.danger')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'text.danger')};
        color: ${(props: any) => getColor(props.theme, 'text.inverse')};
      }
    }

    &.share-button {
      color: ${(props: any) => getColor(props.theme, 'text.secondary')};
      border-color: ${(props: any) => getColor(props.theme, 'border.medium')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'text.secondary')};
        color: ${(props: any) => getColor(props.theme, 'text.inverse')};
      }
    }
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: ${(props: any) => getSpacing(props.theme, 'xxs')};
  }
`;

export const PostCardInteractions = styled.div<{ theme: EnhancedTheme }>`
  display: flex;
  gap: ${(props: any) => getSpacing(props.theme, 'sm')};
  padding: ${(props: any) => getSpacing(props.theme, 'sm')} 0;
  border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

  .interaction-button {
    display: flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'xxs')};
    padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'sm')}`};
    border: none;
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    color: ${(props: any) => getColor(props.theme, 'text.primary')};

    &:hover {
      background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(1px);
    }

    &.like-button:hover {
      background-color: ${(props: any) => getColor(props.theme, 'success.light')};
      color: ${(props: any) => getColor(props.theme, 'success.dark')};
    }

    &.comment-button:hover {
      background-color: ${(props: any) => getColor(props.theme, 'info.light')};
      color: ${(props: any) => getColor(props.theme, 'info.dark')};
    }

    &.repost-button:hover {
      background-color: ${(props: any) => getColor(props.theme, 'warning.light')};
      color: ${(props: any) => getColor(props.theme, 'warning.dark')};
    }
  }

  @media (max-width: 768px) {
    gap: ${(props: any) => getSpacing(props.theme, 'xs')};
    
    .interaction-button {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
      padding: ${(props: any) => `${getSpacing(props.theme, 'xxs')} ${getSpacing(props.theme, 'xs')}`};
    }
  }
`;
