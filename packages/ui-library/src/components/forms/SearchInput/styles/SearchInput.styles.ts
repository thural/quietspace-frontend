/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * SearchInput container styles
 */
export const SearchInputContainer = (theme: ThemeTokens) => css`
  position: relative;
  width: 100%;
`;

/**
 * SearchInput input styles
 */
export const SearchInputField = (theme: ThemeTokens) => css`
  width: 100%;
  padding: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.base};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  color: ${theme.colors.text.primary};
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 ${theme.spacing.xs} solid ${theme.colors.brand[200]};
  }
  
  &:hover:not(:focus) {
    border-color: ${theme.colors.border.dark};
  }
  
  &:disabled {
    background: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.tertiary};
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Suggestions dropdown styles
 */
export const SuggestionsDropdown = (theme: ThemeTokens) => css`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  max-height: 300px;
  overflow-y: auto;
`;

/**
 * Individual suggestion item styles
 */
export const SuggestionItem = (theme: ThemeTokens, isSelected: boolean = false) => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  cursor: pointer;
  border-bottom: ${theme.border.xs} solid ${theme.colors.border.light};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover, ${isSelected && css`
    background: ${theme.colors.background.secondary};
  `}
`;

/**
 * Loading spinner container styles
 */
export const LoadingContainer = (theme: ThemeTokens) => css`
  position: absolute;
  right: ${theme.spacing.md};
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
`;
