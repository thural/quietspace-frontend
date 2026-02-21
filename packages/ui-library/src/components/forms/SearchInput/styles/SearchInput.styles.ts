
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates SearchInput container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSearchInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  width: 100%;
`;

/**
 * Creates SearchInput field styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSearchInputFieldStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.base};
  font-family: ${theme.typography.fontFamily.sans.join(',')};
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
 * Creates suggestions dropdown styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSuggestionsDropdownStyles = (theme: ThemeTokens): string => css`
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
 * Creates individual suggestion item styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isSelected - Whether the item is selected
 * @returns {string} CSS string for styling
 */
export const createSuggestionItemStyles = (theme: ThemeTokens, isSelected: boolean = false): string => css`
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
 * Creates loading spinner container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLoadingContainerStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  right: ${theme.spacing.md};
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Creates loading text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLoadingTextStyles = (theme: ThemeTokens): string => css`
  margin-left: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates error message styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorMessageStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.semantic.error};
`;

/**
 * Creates no results message styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createNoResultsMessageStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates suggestion item container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSuggestionItemContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

/**
 * Creates suggestion icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSuggestionIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
`;

/**
 * Creates suggestion content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSuggestionContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
`;

/**
 * Creates suggestion text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSuggestionTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates suggestion metadata styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSuggestionMetadataStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates input container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
`;

/**
 * Creates clear button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createClearButtonStyles = (theme: ThemeTokens): string => css`
  cursor: pointer;
  color: ${theme.colors.text.tertiary};
`;

/**
 * @deprecated Use createSearchInputContainerStyles instead
 */
export const SearchInputContainer = createSearchInputContainerStyles;

/**
 * @deprecated Use createSearchInputFieldStyles instead
 */
export const SearchInputField = createSearchInputFieldStyles;

/**
 * @deprecated Use createSuggestionsDropdownStyles instead
 */
export const SuggestionsDropdown = createSuggestionsDropdownStyles;

/**
 * @deprecated Use createSuggestionItemStyles instead
 */
export const SuggestionItem = createSuggestionItemStyles;

/**
 * @deprecated Use createLoadingContainerStyles instead
 */
export const LoadingContainer = createLoadingContainerStyles;
