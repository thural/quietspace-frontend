/**
 * ContentEditor Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for ContentEditor component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles for content editor
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
  max-width: 800px;
  margin: 0 auto;
`;

/**
 * Creates header section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates header actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header actions styling
 */
export const createHeaderActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates error message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.semantic.error.background};
  border: ${theme.border.sm} solid ${theme.colors.semantic.error.border};
  border-radius: ${theme.radius.sm};
  margin: ${theme.spacing.md};
  color: ${theme.colors.semantic.error.text};
`;

/**
 * Creates editor section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for editor styling
 */
export const createEditorStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
`;

/**
 * Creates field container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for field styling
 */
export const createFieldStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Creates label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for label styling
 */
export const createLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  margin-bottom: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates input field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input styling
 */
export const createInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  outline: none;
  transition: border-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:focus {
    border-color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates textarea styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for textarea styling
 */
export const createTextareaStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  outline: none;
  resize: vertical;
  font-family: inherit;
  line-height: ${theme.typography.lineHeight.relaxed};
  transition: border-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:focus {
    border-color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates select field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for select styling
 */
export const createSelectStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  outline: none;
  background-color: ${theme.colors.background.primary};
  transition: border-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:focus {
    border-color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates content statistics styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content stats styling
 */
export const createContentStatsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates tag container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tag container styling
 */
export const createTagContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

/**
 * Creates tag styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tag styling
 */
export const createTagStyles = (theme: ThemeTokens): string => css`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.border.light};
  border-radius: ${theme.radius.lg};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates tag remove button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tag remove styling
 */
export const createTagRemoveStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: none;
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  font-size: ${theme.typography.fontSize.sm};
  padding: 0;
  line-height: 1;
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    color: ${theme.colors.semantic.danger.text};
  }
`;

/**
 * Creates tag input container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tag input styling
 */
export const createTagInputStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

/**
 * Creates tag input field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tag input field styling
 */
export const createTagInputFieldStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.xs};
  font-size: ${theme.typography.fontSize.xs};
  outline: none;
  min-width: 120px;

  &:focus {
    border-color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates tag add button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tag add button styling
 */
export const createTagAddButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.xs};
  font-size: ${theme.typography.fontSize.xs};
  cursor: pointer;
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates category container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for category container styling
 */
export const createCategoryContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

/**
 * Creates preview section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview styling
 */
export const createPreviewStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates preview title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview title styling
 */
export const createPreviewTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.lg} 0;
  font-size: ${theme.typography.fontSize['4xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  line-height: ${theme.typography.lineHeight.tight};
`;

/**
 * Creates preview content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview content styling
 */
export const createPreviewContentStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates preview paragraph styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview paragraph styling
 */
export const createPreviewParagraphStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.md} 0;
  line-height: ${theme.typography.lineHeight.relaxed};
`;

/**
 * Creates preview metadata styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview meta styling
 */
export const createPreviewMetaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  padding-top: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates preview tag styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview tag styling
 */
export const createPreviewTagStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.border.light};
  border-radius: ${theme.radius.lg};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates actions section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createActionsStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: flex-end;
`;

/**
 * Creates base button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button styling
 */
export const createButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  border: none;
`;

/**
 * Creates primary button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for primary button styling
 */
export const createPrimaryButtonStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates secondary button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for secondary button styling
 */
export const createSecondaryButtonStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.text.secondary};
  color: ${theme.colors.text.inverse};

  &:hover {
    background-color: ${theme.colors.text.tertiary};
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createContainerStyles instead */
export const styles = {
  container: 'legacy-container-style',
  header: 'legacy-header-style',
  title: 'legacy-title-style',
  headerActions: 'legacy-header-actions-style',
  error: 'legacy-error-style',
  editor: 'legacy-editor-style',
  field: 'legacy-field-style',
  label: 'legacy-label-style',
  input: 'legacy-input-style',
  textarea: 'legacy-textarea-style',
  select: 'legacy-select-style',
  contentStats: 'legacy-content-stats-style',
  tagContainer: 'legacy-tag-container-style',
  tag: 'legacy-tag-style',
  tagRemove: 'legacy-tag-remove-style',
  tagInput: 'legacy-tag-input-style',
  tagInputField: 'legacy-tag-input-field-style',
  tagAddButton: 'legacy-tag-add-button-style',
  categoryContainer: 'legacy-category-container-style',
  preview: 'legacy-preview-style',
  previewTitle: 'legacy-preview-title-style',
  previewContent: 'legacy-preview-content-style',
  previewParagraph: 'legacy-preview-paragraph-style',
  previewMeta: 'legacy-preview-meta-style',
  previewTag: 'legacy-preview-tag-style',
  actions: 'legacy-actions-style',
  button: 'legacy-button-style',
  primaryButton: 'legacy-primary-button-style',
  secondaryButton: 'legacy-secondary-button-style'
};
