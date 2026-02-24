/**
 * PureUserCard Styles - Enterprise Emotion CSS Implementation
 * 
 * Enterprise-grade styling system with direct theme access patterns.
 * Follows 2025-2026 style standards with composable functions.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { UserCardVariant, IUserStatus } from '../interfaces/IPureUserCard';

/**
 * Creates main user card styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {UserCardVariant} params.variant - Card variant
 * @returns {string} CSS string for styling
 */
export const createUserCardStyles = ({ 
  theme, 
  variant = 'default' 
}: { 
  theme: ThemeTokens; 
  variant?: UserCardVariant;
}): string => css`
  display: flex;
  align-items: center;
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
  background: ${theme.colors.background.primary};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: -2px;
  }

  ${variant === 'compact' && css`
    padding: ${theme.spacing.sm};
  `}

  ${variant === 'detailed' && css`
    padding: ${theme.spacing.lg};
    flex-direction: column;
    align-items: flex-start;
  `}

  ${variant === 'minimal' && css`
    padding: ${theme.spacing.xs};
    border: none;
    background: transparent;
  `}
`;

/**
 * Card container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const card = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

/**
 * Avatar container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const avatarContainer = ({ theme }: { theme: ThemeTokens }): string => css`
  flex-shrink: 0;
`;

/**
 * User info container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const userInfo = ({ theme }: { theme: ThemeTokens }): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * User name styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const userName = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * User bio styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const userBio = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.sm};
  line-height: 1.4;
`;

/**
 * User metadata styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const userMeta = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

/**
 * User status styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {IUserStatus} params.status - User status
 * @returns {string} CSS string for styling
 */
export const userStatus = ({ theme, status }: { theme: ThemeTokens; status: IUserStatus }): string => css`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.xs};

  ${status === IUserStatus.ONLINE && css`
    background: ${theme.colors.semantic.success};
    color: ${theme.colors.text.inverse};
  `}

  ${status === IUserStatus.AWAY && css`
    background: ${theme.colors.semantic.warning};
    color: ${theme.colors.text.inverse};
  `}

  ${status === IUserStatus.BUSY && css`
    background: ${theme.colors.semantic.error};
    color: ${theme.colors.text.inverse};
  `}

  ${status === IUserStatus.OFFLINE && css`
    background: ${theme.colors.text.secondary};
    color: ${theme.colors.text.inverse};
  `}

  ${status === IUserStatus.INVISIBLE && css`
    background: transparent;
    color: ${theme.colors.text.secondary};
    border: 1px solid ${theme.colors.border.medium};
  `}
`;

/**
 * Actions container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const actions = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};
`;

/**
 * Action button styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {UserCardVariant} params.variant - Card variant
 * @returns {string} CSS string for styling
 */
export const actionButton = ({ theme, variant }: { theme: ThemeTokens; variant?: UserCardVariant }): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.dark};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: -2px;
  }

  ${variant === 'compact' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  `}

  ${variant === 'minimal' && css`
    padding: ${theme.spacing.xs};
    border: none;
    background: transparent;
    color: ${theme.colors.text.secondary};

    &:hover {
      background: ${theme.colors.background.secondary};
    }
  `}
`;
