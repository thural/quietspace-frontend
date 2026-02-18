/**
 * PostMenu Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostMenu component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils';

export const PostMenuContainer = styled.div<{ theme: EnhancedTheme }>`
  position: relative;
  display: inline-block;

  .menu-trigger {
    background: none;
    border: none;
    padding: ${(props: any) => getSpacing(props.theme, 'xs')};
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${(props: any) => getColor(props.theme, 'text.secondary')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.lg')};
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};

    &:hover {
      background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}40;
    }
  }

  .menu-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 1000;
    min-width: 120px;
    background-color: ${(props: any) => getColor(props.theme, 'background.primary')};
    border: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    border-radius: ${(props: any) => getRadius(props.theme, 'md')};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    animation: slideDown 0.2s ease-out;

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .menu-item {
      width: 100%;
      padding: ${(props: any) => `${getSpacing(props.theme, 'sm')} ${getSpacing(props.theme, 'md')}`};
      border: none;
      background: none;
      text-align: left;
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      color: ${(props: any) => getColor(props.theme, 'text.primary')};
      cursor: pointer;
      transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
      display: flex;
      align-items: center;
      gap: ${(props: any) => getSpacing(props.theme, 'xs')};

      &:hover {
        background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      }

      &:active {
        background-color: ${(props: any) => getColor(props.theme, 'background.tertiary')};
      }

      &:focus {
        outline: none;
        background-color: ${(props: any) => getColor(props.theme, 'background.secondary')};
      }

      &.edit {
        &:hover {
          background-color: ${(props: any) => getColor(props.theme, 'info.light')};
          color: ${(props: any) => getColor(props.theme, 'info.dark')};
        }
      }

      &.delete {
        color: ${(props: any) => getColor(props.theme, 'error.main')};

        &:hover {
          background-color: ${(props: any) => getColor(props.theme, 'error.light')};
          color: ${(props: any) => getColor(props.theme, 'error.dark')};
        }
      }

      &.save {
        &:hover {
          background-color: ${(props: any) => getColor(props.theme, 'success.light')};
          color: ${(props: any) => getColor(props.theme, 'success.dark')};
        }
      }

      &.report {
        color: ${(props: any) => getColor(props.theme, 'warning.main')};

        &:hover {
          background-color: ${(props: any) => getColor(props.theme, 'warning.light')};
          color: ${(props: any) => getColor(props.theme, 'warning.dark')};
        }
      }
    }

    .menu-item + .menu-item {
      border-top: ${(props: any) => getBorderWidth(props.theme, 'xs')} solid ${(props: any) => getColor(props.theme, 'border.light')};
    }
  }

  @media (max-width: 768px) {
    .menu-trigger {
      padding: ${(props: any) => getSpacing(props.theme, 'xxs')};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    }

    .menu-dropdown {
      min-width: 100px;
      right: -8px;

      .menu-item {
        padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'sm')}`};
        font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
      }
    }
  }
`;
