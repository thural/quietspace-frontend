/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const createDashboardStyles = (
    theme: ThemeTokens,
    options: {
        variant?: 'default' | 'compact' | 'detailed';
        size?: 'sm' | 'md' | 'lg';
        gridColumns?: number;
    } = {}
): string => {
    const { variant = 'default', size = 'md', gridColumns = 3 } = options;

    const gapMap = {
        sm: theme.spacing.md,
        md: theme.spacing.lg,
        lg: theme.spacing.xl
    };

    return css`
    display: flex;
    flex-direction: column;
    gap: ${gapMap[size]};
    
    ${variant === 'compact' && css`
      gap: ${theme.spacing.md};
    `}
    
    ${variant === 'detailed' && css`
      gap: ${theme.spacing.xl};
    `}
  `;
};

export const createSectionStyles = (
    theme: ThemeTokens,
    options: {
        showSectionHeaders?: boolean;
        columns?: number;
    } = {}
): string => {
    const { showSectionHeaders = true, columns = 3 } = options;

    return css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.md};
    
    ${showSectionHeaders && css`
      margin-bottom: ${theme.spacing.md};
    `}
  `;
};

export const createSectionHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
  
  h3 {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    margin: 0;
  }
  
  p {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    margin: 0;
    margin-top: ${theme.spacing.xs};
  }
`;

export const createGridStyles = (
    theme: ThemeTokens,
    options: {
        columns?: number;
        size?: 'sm' | 'md' | 'lg';
    } = {}
): string => {
    const { columns = 3, size = 'md' } = options;

    const gapMap = {
        sm: theme.spacing.sm,
        md: theme.spacing.md,
        lg: theme.spacing.lg
    };

    return css`
    display: grid;
    grid-template-columns: repeat(${columns}, 1fr);
    gap: ${gapMap[size]};
    
    @media (max-width: ${theme.breakpoints.md}) {
      grid-template-columns: repeat(${Math.min(columns, 2)}, 1fr);
    }
    
    @media (max-width: ${theme.breakpoints.sm}) {
      grid-template-columns: 1fr;
    }
  `;
};

export const createLoadingContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing['3xl']};
  color: ${theme.colors.text.secondary};
  
  .spinner {
    width: ${theme.spacing.xl};
    height: ${theme.spacing.xl};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${theme.colors.brand?.[500] || '#3b82f6'};
    border-radius: ${theme.radius.full};
    animation: ${spinKeyframes} 1s linear infinite;
    margin-right: ${theme.spacing.sm};
  }
`;

export const createErrorContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing['3xl']};
  color: #ef4444;
  text-align: center;
  
  .error-icon {
    font-size: ${theme.typography.fontSize['3xl']};
    margin-bottom: ${theme.spacing.md};
  }
  
  .error-title {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    margin-bottom: ${theme.spacing.xs};
  }
  
  .error-message {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  }
`;

export const createRefreshButtonStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.background.tertiary};
    border-color: ${theme.colors.border.dark};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .refresh-icon {
    transition: transform ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    &.spinning {
      animation: ${spinKeyframes} 1s linear infinite;
    }
  }
`;
