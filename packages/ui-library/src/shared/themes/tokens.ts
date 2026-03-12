// packages/ui-library/src/shared/themes/tokens.ts
// Your own library-agnostic token system — no StyleX, no Unistyles API

export const ColorTokens = {
  primary:    '#007bff',
  primaryHover: '#0056b3',
  secondary:  '#6c757d',
  secondaryHover: '#545b62',
  success:    '#28a745',
  successHover: '#218838',
  danger:     '#dc3545',
  dangerHover: '#c82333',
  warning:    '#ffc107',
  warningHover: '#e0a800',
  info:       '#17a2b8',
  infoHover:  '#138496',
  background: '#ffffff',
  surface:    '#f8f9fa',
  border:     '#dee2e6',
  textPrimary:   '#212529',
  textSecondary: '#6c757d',
  textMuted:    '#868e96',
  // Dark mode equivalents — used directly in @media queries inside css.create
  primaryDark:       '#4da3ff',
  primaryHoverDark:  '#2288ff',
  secondaryDark:     '#8a9ba8',
  successDark:       '#48c774',
  dangerDark:        '#ff3860',
  warningDark:       '#ffdd57',
  infoDark:          '#3298dc',
  backgroundDark:    '#121212',
  surfaceDark:       '#1e1e1e',
  borderDark:        '#404040',
  textPrimaryDark:   '#f8f9fa',
  textSecondaryDark: '#a0a0a0',
  textMutedDark:     '#666666',
} as const;

export const SpacingTokens = {
  xs:  '4px',
  sm:  '8px',
  md:  '16px',
  lg:  '24px',
  xl:  '32px',
  xxl: '48px',
  xxxl: '64px',
} as const;

// Numeric equivalents for Unistyles / RN StyleSheet consumers
export const SpacingTokensNumeric = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const RadiusTokens = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

export const RadiusTokensNumeric = {
  none: 0,
  sm:   4,
  md:   8,
  lg:   12,
  xl:   16,
  full: 9999,
} as const;

export const TypographyTokens = {
  fontSizeXs: '10px',
  fontSizeSm: '12px',
  fontSizeMd: '14px',
  fontSizeLg: '16px',
  fontSizeXl: '20px',
  fontSize2xl: '24px',
  fontSize3xl: '32px',
  fontWeightLight: '300',
  fontWeightNormal: '400',
  fontWeightMedium: '500',
  fontWeightSemibold: '600',
  fontWeightBold: '700',
  lineHeightTight: '1.25',
  lineHeightNormal: '1.5',
  lineHeightRelaxed: '1.75',
} as const;

export const TypographyTokensNumeric = {
  fontSizeXs: 10,
  fontSizeSm: 12,
  fontSizeMd: 14,
  fontSizeLg: 16,
  fontSizeXl: 20,
  fontSize2xl: 24,
  fontSize3xl: 32,
  lineHeightTight: 1.25,
  lineHeightNormal: 1.5,
  lineHeightRelaxed: 1.75,
} as const;

export const ShadowTokens = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
} as const;

export const ZIndexTokens = {
  base: 0,
  overlay: 10,
  modal: 100,
  dropdown: 1000,
  tooltip: 2000,
  toast: 3000,
} as const;

export const BreakpointTokens = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  xxl: '1536px',
} as const;

// ✅ Single export for RSD consumers
export const Tokens = {
  color:      ColorTokens,
  spacing:    SpacingTokens,
  radius:     RadiusTokens,
  typography: TypographyTokens,
  shadow:     ShadowTokens,
  zIndex:     ZIndexTokens,
  breakpoint: BreakpointTokens,
} as const;

// Numeric equivalents for native consumers
export const TokensNumeric = {
  color:      ColorTokens,
  spacing:    SpacingTokensNumeric,
  radius:     RadiusTokensNumeric,
  typography: TypographyTokensNumeric,
  shadow:     ShadowTokens,
  zIndex:     ZIndexTokens,
  breakpoint: BreakpointTokens,
} as const;

export type ColorToken = keyof typeof ColorTokens;
export type SpacingToken = keyof typeof SpacingTokens;
export type RadiusToken = keyof typeof RadiusTokens;
export type TypographyToken = keyof typeof TypographyTokens;
