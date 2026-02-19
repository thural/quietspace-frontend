/**
 * Theme-Aware Component Constants
 * 
 * Replaces hardcoded component constants with direct theme token access.
 * This completes the migration to direct theme access patterns.
 */

import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Theme-aware spacing constants
 */
export const getThemeSpacing = (theme: ThemeTokens) => ({
    // Button spacing
    BUTTON: {
        PADDING_X: {
            XS: theme.spacing.xs,
            SM: theme.spacing.sm,
            MD: theme.spacing.md,
            LG: theme.spacing.lg,
            XL: theme.spacing.xl,
        },
        PADDING_Y: {
            XS: theme.spacing.xs,
            SM: theme.spacing.xs,
            MD: theme.spacing.sm,
            LG: theme.spacing.sm,
            XL: theme.spacing.md,
        },
    },

    // Input spacing
    INPUT: {
        PADDING_X: {
            SM: theme.spacing.sm,
            MD: theme.spacing.md,
            LG: theme.spacing.lg,
        },
        PADDING_Y: {
            SM: theme.spacing.sm,
            MD: theme.spacing.sm,
            LG: theme.spacing.sm,
        },
    },

    // Container spacing
    CONTAINER: {
        PADDING: {
            SM: theme.spacing.md,
            MD: theme.spacing.lg,
            LG: theme.spacing.xl,
            XL: theme.spacing['2xl'],
            FULL: theme.spacing['3xl'],
        },
        MARGIN: {
            SM: theme.spacing.md,
            MD: theme.spacing.lg,
            LG: theme.spacing.xl,
            XL: theme.spacing['2xl'],
            FULL: theme.spacing['3xl'],
        },
    },
});

/**
 * Theme-aware border radius constants
 */
export const getThemeBorderRadius = (theme: ThemeTokens) => ({
    BUTTON: {
        XS: theme.radius.xs,
        SM: theme.radius.sm,
        MD: theme.radius.md,
        LG: theme.radius.lg,
        XL: theme.radius.xl,
        FULL: theme.radius.full,
    },
    INPUT: {
        SM: theme.radius.sm,
        MD: theme.radius.md,
        LG: theme.radius.lg,
        FULL: theme.radius.full,
    },
    AVATAR: {
        XS: theme.radius.xs,
        SM: theme.radius.sm,
        MD: theme.radius.md,
        LG: theme.radius.lg,
        XL: theme.radius.xl,
        '2XL': theme.radius['2xl'],
        FULL: theme.radius.full,
    },
    CONTAINER: {
        SM: theme.radius.xs,
        MD: theme.radius.sm,
        LG: theme.radius.lg,
        XL: theme.radius.xl,
        FULL: theme.radius.full,
    },
});

/**
 * Theme-aware typography constants
 */
export const getThemeTypography = (theme: ThemeTokens) => ({
    TEXT: {
        FONT_SIZES: {
            XS: theme.typography.fontSize.sm,
            SM: theme.typography.fontSize.sm,
            MD: theme.typography.fontSize.base,
            LG: theme.typography.fontSize.lg,
            XL: theme.typography.fontSize.xl,
            '2XL': theme.typography.fontSize['2xl'],
            '3XL': theme.typography.fontSize['3xl'],
        },
        FONT_WEIGHTS: {
            LIGHT: theme.typography.fontWeight.light,
            NORMAL: theme.typography.fontWeight.normal,
            MEDIUM: theme.typography.fontWeight.medium,
            SEMIBOLD: theme.typography.fontWeight.semibold,
            BOLD: theme.typography.fontWeight.bold,
        },
        LINE_HEIGHTS: {
            TIGHT: theme.typography.lineHeight.tight,
            NORMAL: theme.typography.lineHeight.normal,
            RELAXED: theme.typography.lineHeight.relaxed,
        },
    },
    TITLE: {
        FONT_SIZES: {
            H1: theme.typography.fontSize['2xl'],
            H2: theme.typography.fontSize.xl,
            H3: theme.typography.fontSize.lg,
            H4: theme.typography.fontSize.base,
            H5: theme.typography.fontSize.sm,
            H6: theme.typography.fontSize.sm,
        },
        FONT_WEIGHTS: {
            LIGHT: theme.typography.fontWeight.light,
            NORMAL: theme.typography.fontWeight.normal,
            MEDIUM: theme.typography.fontWeight.medium,
            SEMIBOLD: theme.typography.fontWeight.semibold,
            BOLD: theme.typography.fontWeight.bold,
        },
        LINE_HEIGHTS: {
            TIGHT: theme.typography.lineHeight.tight,
            NORMAL: theme.typography.lineHeight.normal,
            RELAXED: theme.typography.lineHeight.relaxed,
        },
    },
});

/**
 * Legacy constants for backward compatibility
 * @deprecated Use getThemeSpacing, getThemeBorderRadius, or getThemeTypography instead
 */
export const COMPONENT_SPACING = {
    BUTTON: {
        PADDING_X: {
            XS: '0.5rem',
            SM: '0.75rem',
            MD: '1rem',
            LG: '1.5rem',
            XL: '2rem',
        },
        PADDING_Y: {
            XS: '0.25rem',
            SM: '0.375rem',
            MD: '0.5rem',
            LG: '0.75rem',
            XL: '1rem',
        },
    },
    INPUT: {
        PADDING_X: {
            SM: '0.75rem',
            MD: '1rem',
            LG: '1.25rem',
        },
        PADDING_Y: {
            SM: '0.5rem',
            MD: '0.625rem',
            LG: '0.75rem',
        },
    },
    CONTAINER: {
        PADDING: {
            SM: '1rem',
            MD: '1.5rem',
            LG: '2rem',
            XL: '3rem',
            FULL: '4rem',
        },
        MARGIN: {
            SM: '1rem',
            MD: '1.5rem',
            LG: '2rem',
            XL: '3rem',
            FULL: '4rem',
        },
    },
} as const;

/**
 * Legacy border radius constants for backward compatibility
 * @deprecated Use getThemeBorderRadius instead
 */
export const COMPONENT_BORDER_RADIUS = {
    BUTTON: {
        XS: '0.125rem',
        SM: '0.25rem',
        MD: '0.375rem',
        LG: '0.5rem',
        XL: '0.75rem',
        FULL: '9999px',
    },
    INPUT: {
        SM: '0.25rem',
        MD: '0.375rem',
        LG: '0.5rem',
        FULL: '9999px',
    },
    AVATAR: {
        XS: '0.125rem',
        SM: '0.25rem',
        MD: '0.375rem',
        LG: '0.5rem',
        XL: '0.75rem',
        '2XL': '1rem',
        FULL: '50%',
    },
    CONTAINER: {
        SM: '0.25rem',
        MD: '0.5rem',
        LG: '0.75rem',
        XL: '1rem',
        FULL: '9999px',
    },
} as const;

/**
 * Legacy typography constants for backward compatibility
 * @deprecated Use getThemeTypography instead
 */
export const COMPONENT_TYPOGRAPHY = {
    TEXT: {
        FONT_SIZES: {
            XS: '0.75rem',
            SM: '0.875rem',
            MD: '1rem',
            LG: '1.125rem',
            XL: '1.25rem',
            '2XL': '1.5rem',
            '3XL': '1.875rem',
        },
        FONT_WEIGHTS: {
            LIGHT: 300,
            NORMAL: 400,
            MEDIUM: 500,
            SEMIBOLD: 600,
            BOLD: 700,
        },
        LINE_HEIGHTS: {
            TIGHT: 1.25,
            NORMAL: 1.5,
            RELAXED: 1.75,
        },
    },
    TITLE: {
        FONT_SIZES: {
            H1: '2.25rem',
            H2: '1.875rem',
            H3: '1.5rem',
            H4: '1.25rem',
            H5: '1.125rem',
            H6: '1rem',
        },
        FONT_WEIGHTS: {
            LIGHT: 300,
            NORMAL: 400,
            MEDIUM: 500,
            SEMIBOLD: 600,
            BOLD: 700,
        },
        LINE_HEIGHTS: {
            TIGHT: 1.25,
            NORMAL: 1.5,
            RELAXED: 1.75,
        },
    },
} as const;
