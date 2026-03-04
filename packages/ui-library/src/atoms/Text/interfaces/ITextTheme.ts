/**
 * Text component theme tokens interface
 */
export interface ITextThemeTokens {
  /** Typography variants with predefined styles */
  variants: {
    h1: { fontSize: string; lineHeight: string; fontWeight: string };
    h2: { fontSize: string; lineHeight: string; fontWeight: string };
    h3: { fontSize: string; lineHeight: string; fontWeight: string };
    h4: { fontSize: string; lineHeight: string; fontWeight: string };
    h5: { fontSize: string; lineHeight: string; fontWeight: string };
    h6: { fontSize: string; lineHeight: string; fontWeight: string };
    body1: { fontSize: string; lineHeight: string; fontWeight: string };
    body2: { fontSize: string; lineHeight: string; fontWeight: string };
    caption: { fontSize: string; lineHeight: string; fontWeight: string };
    overline: { fontSize: string; lineHeight: string; fontWeight: string; letterSpacing: string };
  };
  /** Font weight mappings */
  weights: {
    thin: string;
    light: string;
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
    extrabold: string;
    black: string;
  };
  /** Default colors */
  colors: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
    error: string;
    warning: string;
    success: string;
    info: string;
  };
  /** Responsive breakpoints */
  breakpoints: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}
