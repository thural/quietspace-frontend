/**
 * CreateRepostForm Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for CreateRepostForm component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getShadow, getTransition, getBorderWidth } from '../../utils';

export const CreateRepostFormContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  .repost-input {
    flex: 1;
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

  .original-post-preview {
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'md')};
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

    .post-card {
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
      opacity: 0.8;
    }
  }

  .form-controls {
    display: flex;
    justify-content: flex-end;
    padding-top: ${(props: any) => getSpacing(props.theme, 'sm')};
    border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};

    .submit-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'lg')}`};
      background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      color: ${(props: any) => getColor(props.theme, 'text.inverse')};
      border: none;
      border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
      font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
      cursor: pointer;
      transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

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
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${(props: any) => getSpacing(props.theme, 'sm')};

    .original-post-preview {
      padding: ${(props: any) => getSpacing(props.theme, 'xs')};
    }

    .form-controls {
      .submit-button {
        width: 100%;
      }
    }
  }
`;
