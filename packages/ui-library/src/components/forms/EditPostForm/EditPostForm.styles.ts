/**
 * EditPostForm Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for EditPostForm component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getShadow, getTransition, getBorderWidth } from '../../utils';

export const EditPostFormContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  .loading-spinner {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${(props: any) => getSpacing(props.theme, 'xl')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
    color: ${(props: any) => getColor(props.theme, 'text.secondary')};
  }

  .error-message {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${(props: any) => getSpacing(props.theme, 'xl')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    color: ${(props: any) => getColor(props.theme, 'text.danger')};
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.danger')};
  }

  .title-input {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};

    input {
      width: 100%;
      padding: ${(props: any) => getSpacing(props.theme, 'sm')};
      border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
      border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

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

  .content-input {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};

    textarea {
      width: 100%;
      padding: ${(props: any) => getSpacing(props.theme, 'sm')};
      border: ${(props: any) => getBorderWidth(props.theme, 'sm')} solid ${(props: any) => getColor(props.theme, 'border.light')};
      border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-family: inherit;
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      resize: vertical;
      transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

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

  .form-controls {
    display: flex;
    gap: ${(props: any) => getSpacing(props.theme, 'sm')};
    justify-content: flex-end;
    padding-top: ${(props: any) => getSpacing(props.theme, 'sm')};
    border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

    .cancel-button, .submit-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'lg')}`};
      border: none;
      border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
      cursor: pointer;
      transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

      &:active {
        transform: translateY(1px);
      }

      &:disabled {
        cursor: not-allowed;
        transform: none;
      }
    }

    .cancel-button {
      background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
      }
    }

    .submit-button {
      background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      color: ${(props: any) => getColor(props.theme, 'text.inverse')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
      }

      &:disabled {
        background-color: ${(props: any) => getColor(props.theme, 'border.medium')};
        color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
      }
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${(props: any) => getSpacing(props.theme, 'sm')};

    .form-controls {
      flex-direction: column;
      gap: ${(props: any) => getSpacing(props.theme, 'xs')};

      .cancel-button, .submit-button {
        width: 100%;
      }
    }
  }
`;
