/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates segmented control container styles
 */
export const createSegmentedControlStyles = (
    theme: ThemeTokens,
    options: {
        fullWidth?: boolean;
        disabled?: boolean;
    } = {}
): string => {
    const { fullWidth = false, disabled = false } = options;

    return css`
        display: flex;
        background-color: ${theme.colors.background.secondary};
        border-radius: ${theme.radius.sm};
        padding: ${theme.spacing.xs};
        width: ${fullWidth ? '100%' : 'fit-content'};
        opacity: ${disabled ? 0.6 : 1};
        pointer-events: ${disabled ? 'none' : 'auto'};
    `;
};
