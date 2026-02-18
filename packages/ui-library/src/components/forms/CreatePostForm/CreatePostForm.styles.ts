/**
 * CreatePostForm Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for CreatePostForm component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography } from '@quiet-space/core-theming';
import { getRadiusValue, getShadowValue, getTransitionValueValue, getBorderWidthValue } from '../../utils';

export const CreatePostFormContainer = styled.div<{ theme: ThemeTokens }>`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  .title-input {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};

    input {
      width: 100%;
      padding: ${(props: any) => getSpacing(props.theme, 'sm')};
      border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
      border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

      &::placeholder {
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
      }

      &:focus {
        outline: none;
        border-color: ${(props: any) => getColor(props.theme, 'primary.main')};
        box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}20;
      }

      &:disabled {
        background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
        cursor: not-allowed;
      }
    }
  }

  .text-input {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};

    textarea {
      width: 100%;
      padding: ${(props: any) => getSpacing(props.theme, 'sm')};
      border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
      border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-family: inherit;
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      resize: vertical;
      min-height: 120px;
      transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

      &::placeholder {
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
      }

      &:focus {
        outline: none;
        border-color: ${(props: any) => getColor(props.theme, 'primary.main')};
        box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}20;
      }

      &:disabled {
        background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
        cursor: not-allowed;
      }
    }
  }

  .image-preview {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};
    text-align: center;
    border-radius: ${(props: any) => getRadiusValue(props.theme, 'md')};
    overflow: hidden;
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
  }

  .poll-form {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

    h5 {
      margin: 0 0 ${(props: any) => getSpacing(props.theme, 'sm')} 0;
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
    }

    input {
      width: 100%;
      padding: ${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')};
      border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
      border-radius: ${(props: any) => getRadiusValue(props.theme, 'xs')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      margin-bottom: ${(props: any) => getSpacing(props.theme, 'xs')};
      transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

      &:focus {
        outline: none;
        border-color: ${(props: any) => getColor(props.theme, 'primary.main')};
        box-shadow: 0 0 0 1px ${(props: any) => getColor(props.theme, 'primary.light')}40;
      }

      &:disabled {
        background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
        cursor: not-allowed;
      }
    }
  }

  .form-controls {
    display: flex;
    flex-direction: column;
    gap: ${(props: any) => getSpacing(props.theme, 'md')};

    .submit-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'lg')}`};
      background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      color: ${(props: any) => getColor(props.theme, 'text.inverse')};
      border: none;
      border-radius: ${(props: any) => getRadiusValue(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      cursor: pointer;
      transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};
      align-self: flex-end;

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
        transform: translateY(-1px);
      }

      &:active:not(:disabled) {
        transform: translateY(1px);
      }

      &:disabled {
        background-color: ${(props: any) => getColor(props.theme, 'border.medium')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
        cursor: not-allowed;
        transform: none;
      }
    }

    .form-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${(props: any) => getSpacing(props.theme, 'sm')};
      flex-wrap: wrap;

      select {
        padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'sm')}`};
        border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
        border-radius: ${(props: any) => getRadiusValue(props.theme, 'xs')};
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
        color: ${(props: any) => getColor(props.theme, 'text.primary')};
        background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
        cursor: pointer;
        transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

        &:focus {
          outline: none;
          border-color: ${(props: any) => getColor(props.theme, 'primary.main')};
          box-shadow: 0 0 0 1px ${(props: any) => getColor(props.theme, 'primary.light')}40;
        }

        &:disabled {
          background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
          color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
          cursor: not-allowed;
        }
      }

      svg {
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
        color: ${(props: any) => getColor(props.theme, 'text.secondary')};
        transition: ${(props: any) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

        &:hover {
          color: ${(props: any) => getColor(props.theme, 'primary.main')};
        }

        &:disabled {
          color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
          cursor: not-allowed;
        }
      }
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${(props: any) => getSpacing(props.theme, 'sm')};

    .form-controls {
      .form-actions {
        flex-direction: column;
        align-items: stretch;
        gap: ${(props: any) => getSpacing(props.theme, 'sm')};

        select {
          width: 100%;
        }
      }
    }
  }
`;
