/**
 * FormControls Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for FormControls component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils';

export const FormControlsContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${(props: any) => getSpacing(props.theme, 'md')};

  &.horizontal {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${(props: any) => getSpacing(props.theme, 'lg')};
  }

  .controls-children {
    display: flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'sm')};
  }

  .controls-buttons {
    display: flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'sm')};

    &.vertical {
      flex-direction: column;
      width: 100%;
    }
  }

  .control-button {
    padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'lg')}`};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid transparent;
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    white-space: nowrap;

    &:focus {
      outline: none;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    &.button-primary {
      background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      color: ${(props: any) => getColor(props.theme, 'white')};
      border-color: ${(props: any) => getColor(props.theme, 'primary.main')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
        border-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
        transform: translateY(-1px);
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}40;
      }

      &:active:not(:disabled) {
        transform: translateY(0);
      }
    }

    &.button-secondary {
      background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      border-color: ${(props: any) => getColor(props.theme, 'border.medium')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
        border-color: ${(props: any) => getColor(props.theme, 'border.dark')};
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'border.medium')}40;
      }
    }

    &.button-danger {
      background-color: ${(props: any) => getColor(props.theme, 'error.main')};
      color: ${(props: any) => getColor(props.theme, 'white')};
      border-color: ${(props: any) => getColor(props.theme, 'error.main')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'error.dark')};
        border-color: ${(props: any) => getColor(props.theme, 'error.dark')};
        transform: translateY(-1px);
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'error.light')}40;
      }
    }

    &.button-default {
      background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      border-color: ${(props: any) => getColor(props.theme, 'border.medium')};

      &:hover:not(:disabled) {
        background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
        border-color: ${(props: any) => getColor(props.theme, 'border.dark')};
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'border.medium')}40;
      }
    }

    &.cancel {
      min-width: auto;
      padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'md')}`};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    }

    &.submit {
      min-width: 120px;
    }
  }

  .button-content {
    display: flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'xs')};

    .loading-spinner {
      display: flex;
      align-items: center;
      justify-content: center;

      .spinner {
        width: 16px;
        height: 16px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
    }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @media (max-width: 768px) {
    gap: ${(props: any) => getSpacing(props.theme, 'sm')};

    &.horizontal {
      flex-direction: column;
      align-items: stretch;
      gap: ${(props: any) => getSpacing(props.theme, 'md')};
    }

    .controls-children {
      gap: ${(props: any) => getSpacing(props.theme, 'xs')};
    }

    .controls-buttons {
      gap: ${(props: any) => getSpacing(props.theme, 'xs')};

      &.vertical {
        gap: ${(props: any) => getSpacing(props.theme, 'sm')};
      }
    }

    .control-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'md')}`};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      min-height: 36px;

      &.submit {
        min-width: 100px;
      }

      .button-content {
        .loading-spinner .spinner {
          width: 14px;
          height: 14px;
        }
      }
    }
  }
`;
