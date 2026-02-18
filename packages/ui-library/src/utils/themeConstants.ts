/**
 * Theme-Aware Component Constants
 * 
 * Replaces hardcoded component constants with theme token utilities.
 * This completes the TODO comments by providing theme-aware alternatives.
 */

import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

/**
 * Theme-aware spacing constants
 */
export const getThemeSpacing = (theme: ThemeTokens | undefined) => ({
    // Button spacing
    BUTTON: {
        PADDING_X: {
            XS: theme ? getSpacing(theme, 'xs') : '0.5rem',
            SM: theme ? getSpacing(theme, 'sm') : '0.75rem',
            MD: theme ? getSpacing(theme, 'md') : '1rem',
            LG: theme ? getSpacing(theme, 'lg') : '1.5rem',
            XL: theme ? getSpacing(theme, 'xl') : '2rem',
        },
        PADDING_Y: {
            XS: theme ? getSpacing(theme, 'xs') : '0.25rem',
            SM: theme ? getSpacing(theme, 'xs') : '0.375rem',
            MD: theme ? getSpacing(theme, 'sm') : '0.5rem',
            LG: theme ? getSpacing(theme, 'sm') : '0.75rem',
            XL: theme ? getSpacing(theme, 'md') : '1rem',
        },
    },

    // Input spacing
    INPUT: {
        PADDING_X: {
            SM: theme ? getSpacing(theme, 'sm') : '0.75rem',
            MD: theme ? getSpacing(theme, 'md') : '1rem',
            LG: theme ? getSpacing(theme, 'lg') : '1.25rem',
        },
        PADDING_Y: {
            SM: theme ? getSpacing(theme, 'sm') : '0.5rem',
            MD: theme ? getSpacing(theme, 'sm') : '0.625rem',
            LG: theme ? getSpacing(theme, 'sm') : '0.75rem',
        },
    },

    // Container spacing
    CONTAINER: {
        PADDING: {
            SM: theme ? getSpacing(theme, 'md') : '1rem',
            MD: theme ? getSpacing(theme, 'lg') : '1.5rem',
            LG: theme ? getSpacing(theme, 'xl') : '2rem',
            XL: theme ? getSpacing(theme, '2xl') : '3rem',
            FULL: theme ? getSpacing(theme, '3xl') : '4rem',
        },
        MARGIN: {
            SM: theme ? getSpacing(theme, 'md') : '1rem',
            MD: theme ? getSpacing(theme, 'lg') : '1.5rem',
            LG: theme ? getSpacing(theme, 'xl') : '2rem',
            XL: theme ? getSpacing(theme, '2xl') : '3rem',
            FULL: theme ? getSpacing(theme, '3xl') : '4rem',
        },
    },
});

/**
 * Theme-aware border radius constants
 */
export const getThemeBorderRadius = (theme: ThemeTokens | undefined) => ({
    BUTTON: {
        XS: theme ? getRadius(theme, 'xs') : '0.125rem',
        SM: theme ? getRadius(theme, 'sm') : '0.25rem',
        MD: theme ? getRadius(theme, 'md') : '0.375rem',
        LG: theme ? getRadius(theme, 'lg') : '0.5rem',
        XL: theme ? getRadius(theme, 'xl') : '0.75rem',
        FULL: theme ? getRadius(theme, 'full') : '9999px',
    },
    INPUT: {
        SM: theme ? getRadius(theme, 'sm') : '0.25rem',
        MD: theme ? getRadius(theme, 'md') : '0.375rem',
        LG: theme ? getRadius(theme, 'lg') : '0.5rem',
        FULL: theme ? getRadius(theme, 'full') : '9999px',
    },
    AVATAR: {
        XS: theme ? getRadius(theme, 'xs') : '0.125rem',
        SM: theme ? getRadius(theme, 'sm') : '0.25rem',
        MD: theme ? getRadius(theme, 'md') : '0.375rem',
        LG: theme ? getRadius(theme, 'lg') : '0.5rem',
        XL: theme ? getRadius(theme, 'xl') : '0.75rem',
        '2XL': theme ? getRadius(theme, '2xl') : '1rem',
        FULL: theme ? getRadius(theme, 'full') : '50%',
        LG: theme ? getRadius(theme, 'lg'),
        XL: theme ? getRadius(theme, 'xl'),
        '2XL': theme ? getRadius(theme, '2xl'),
        FULL: theme ? getRadius(theme, 'full'),
    },
    CONTAINER: {
        SM: theme ? getRadius(theme, 'xs'),
        MD: theme ? getRadius(theme, 'sm'),
        LG: theme ? getRadius(theme, 'lg'),
        XL: theme ? getRadius(theme, 'xl'),
        FULL: theme ? getRadius(theme, 'full'),
    },
});

/**
 * Theme-aware typography constants
 */
export const getThemeTypography = (theme: ThemeTokens | undefined) => ({
    TEXT: {
        FONT_SIZES: {
            XS: theme ? getTypography(theme, 'fontSize.sm'),
            SM: theme ? getTypography(theme, 'fontSize.sm'),
            MD: theme ? getTypography(theme, 'fontSize.base'),
            LG: theme ? getTypography(theme, 'fontSize.lg'),
            XL: theme ? getTypography(theme, 'fontSize.xl'),
            '2XL': theme ? getTypography(theme, 'fontSize.2xl'),
            '3XL': theme ? getTypography(theme, 'fontSize.3xl'),
        },
        FONT_WEIGHTS: {
            LIGHT: theme ? getTypography(theme, 'fontWeight.light'),
            NORMAL: theme ? getTypography(theme, 'fontWeight.normal'),
            MEDIUM: theme ? getTypography(theme, 'fontWeight.medium'),
            SEMIBOLD: theme ? getTypography(theme, 'fontWeight.semibold'),
            BOLD: theme ? getTypography(theme, 'fontWeight.bold'),
        },
        LINE_HEIGHTS: {
            TIGHT: theme ? getTypography(theme, 'lineHeight.tight'),
            NORMAL: theme ? getTypography(theme, 'lineHeight.normal'),
            RELAXED: theme ? getTypography(theme, 'lineHeight.relaxed'),
        },
    },
    TITLE: {
        FONT_SIZES: {
            H1: theme ? getTypography(theme, 'fontSize.2xl'),
            H2: theme ? getTypography(theme, 'fontSize.xl'),
            H3: theme ? getTypography(theme, 'fontSize.lg'),
            H4: theme ? getTypography(theme, 'fontSize.base'),
            H5: theme ? getTypography(theme, 'fontSize.sm'),
            H6: theme ? getTypography(theme, 'fontSize.sm'),
        },
        FONT_WEIGHTS: {
            LIGHT: theme ? getTypography(theme, 'fontWeight.light'),
            NORMAL: theme ? getTypography(theme, 'fontWeight.normal'),
            MEDIUM: theme ? getTypography(theme, 'fontWeight.medium'),
            SEMIBOLD: theme ? getTypography(theme, 'fontWeight.semibold'),
            BOLD: theme ? getTypography(theme, 'fontWeight.bold'),
        },
        LINE_HEIGHTS: {
            TIGHT: theme ? getTypography(theme, 'lineHeight.tight'),
            NORMAL: theme ? getTypography(theme, 'lineHeight.normal'),
            RELAXED: theme ? getTypography(theme, 'lineHeight.relaxed'),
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
