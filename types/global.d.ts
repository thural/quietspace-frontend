/// <reference types="vite/client" />

declare global {
  interface Window {
    __VITE_INSTANT__?: boolean;
    __VITE_HMR_RUNTIME__?: any;
  }
}

// Type declarations for @emotion/css
declare module '@emotion/css' {
  export interface CSSInterpolation {
    [key: string]: any;
  }

  export function css(
    template: TemplateStringsArray,
    ...placeholders: any[]
  ): string;

  export function css(
    styles: CSSInterpolation
  ): string;

  export function cx(
    ...classNames: (string | undefined | null | false)[]
  ): string;

  export function getRegisteredStyles(
    registered: Record<string, boolean>,
    classNames: string
  ): string;

  export function injectGlobal(
    template: TemplateStringsArray,
    ...placeholders: any[]
  ): void;

  export function injectGlobal(
    styles: CSSInterpolation
  ): void;

  export function keyframes(
    template: TemplateStringsArray,
    ...placeholders: any[]
  ): string;

  export function keyframes(
    styles: CSSInterpolation
  ): string;

  export const cache: {
    registered: Record<string, boolean>;
    inserted: Record<string, string>;
    sheet: {
      insert: (rule: string, source: string) => void;
      css: (rules: string) => string;
    };
    compat: boolean;
  };
}

export { };
