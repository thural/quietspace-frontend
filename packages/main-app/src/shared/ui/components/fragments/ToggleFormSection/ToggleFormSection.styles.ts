/**
 * ToggleFormSection Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for ToggleFormSection component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils';

export const ToggleFormSectionContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;
  padding: ${(props: any) => getSpacing(props.theme, 'md')};
  background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
  border-radius: ${(props: any) => getRadius(props.theme, 'md')};
  border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
  transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

  &:hover {
    border-color: ${(props: any) => getColor(props.theme, 'border.medium')};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .form-content {
    display: flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'md')};

    &.vertical {
      flex-direction: column;
      align-items: stretch;
      gap: ${(props: any) => getSpacing(props.theme, 'sm')};
    }

    &.stacked {
      flex-direction: column;
      align-items: center;
      gap: ${(props: any) => getSpacing(props.theme, 'lg')};
    }
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    flex-shrink: 0;
  }

  .user-avatar-placeholder {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${(props: any) => getColor(props.theme, 'primary.light')};
    color: ${(props: any) => getColor(props.theme, 'primary.dark')};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.semibold')};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    flex-shrink: 0;
  }

  .form-input {
    flex: 1;
    padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'md')}`};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
    color: ${(props: any) => getColor(props.theme, 'text.primary')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

    &:focus {
      outline: none;
      border-color: ${(props: any) => getColor(props.theme, 'primary.main')};
      box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}40;
    }

    &:disabled {
      background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
      cursor: not-allowed;
      opacity: 0.6;
    }

    &::placeholder {
      color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
    }
  }

  .form-button {
    padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'lg')}`};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'primary.main')};
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    background-color: ${(props: any) => getColor(props.theme, 'primary.main')};
    color: ${(props: any) => getColor(props.theme, 'white')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    white-space: nowrap;

    &:hover:not(:disabled) {
      background-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
      border-color: ${(props: any) => getColor(props.theme, 'primary.dark')};
      transform: translateY(-1px);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}40;
    }

    &:disabled {
      background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
      border-color: ${(props: any) => getColor(props.theme, 'border.light')};
      color: ${(props: any) => getColor(props.theme, 'text.tertiary')};
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  &.vertical {
    .form-content {
      .form-input {
        width: 100%;
      }

      .form-button {
        width: 100%;
        justify-self: stretch;
      }
    }
  }

  &.stacked {
    .form-content {
      .form-input {
        width: 100%;
        max-width: 400px;
      }

      .form-button {
        width: auto;
        min-width: 120px;
      }
    }
  }

  @media (max-width: 768px) {
    padding: ${(props: any) => getSpacing(props.theme, 'sm')};

    .form-content {
      gap: ${(props: any) => getSpacing(props.theme, 'sm')};

      &.vertical {
        gap: ${(props: any) => getSpacing(props.theme, 'xs')};
      }

      &.stacked {
        gap: ${(props: any) => getSpacing(props.theme, 'md')};
      }
    }

    .user-avatar,
    .user-avatar-placeholder {
      width: 32px;
      height: 32px;
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    }

    .form-input {
      padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'sm')}`};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    }

    .form-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'md')}`};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    }
  }
`;
