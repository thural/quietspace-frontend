/**
 * TruncatedContent Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for TruncatedContent component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { EnhancedTheme } from '../../../../../core/modules/theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils';

export const TruncatedContentContainer = styled.div<{ theme: EnhancedTheme }>`
  width: 100%;

  .content-text {
    color: ${(props: any) => getColor(props.theme, 'text.primary')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.base')};
    line-height: ${(props: any) => getTypography(props.theme, 'lineHeight.relaxed')};
    margin-bottom: ${(props: any) => getSpacing(props.theme, 'sm')};
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .toggle-button {
    background: none;
    border: none;
    padding: ${(props: any) => `${getSpacing(props.theme, 'xs')} ${getSpacing(props.theme, 'sm')}`};
    border-radius: ${(props: any) => getRadius(props.theme, 'sm')};
    color: ${(props: any) => getColor(props.theme, 'primary.main')};
    font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
    font-weight: ${(props: any) => getTypography(props.theme, 'fontWeight.medium')};
    cursor: pointer;
    transition: ${(props: any) => getTransition(props.theme, 'all', 'fast', 'ease')};
    display: inline-flex;
    align-items: center;
    gap: ${(props: any) => getSpacing(props.theme, 'xxs')};

    &:hover {
      background-color: ${(props: any) => getColor(props.theme, 'primary.light')};
      color: ${(props: any) => getColor(props.theme, 'primary.dark')};
      text-decoration: underline;
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${(props: any) => getColor(props.theme, 'primary.light')}40;
    }

    &::before {
      content: '';
      display: inline-block;
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid currentColor;
      margin-right: ${(props: any) => getSpacing(props.theme, 'xxs')};
      transition: ${(props: any) => getTransition(props.theme, 'transform', 'fast', 'ease')};
    }

    &[aria-expanded="true"]::before {
      transform: rotate(180deg);
    }
  }

  @media (max-width: 768px) {
    .content-text {
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.sm')};
      line-height: ${(props: any) => getTypography(props.theme, 'lineHeight.normal')};
      margin-bottom: ${(props: any) => getSpacing(props.theme, 'xs')};
    }

    .toggle-button {
      padding: ${(props: any) => `${getSpacing(props.theme, 'xxs')} ${getSpacing(props.theme, 'xs')}`};
      font-size: ${(props: any) => getTypography(props.theme, 'fontSize.xs')};
    }
  }
`;
