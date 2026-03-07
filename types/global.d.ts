/// <reference types="vite/client" />

declare global {
  interface Window {
    __VITE_INSTANT__?: boolean;
    __VITE_HMR_RUNTIME__?: any;
  }
}

export {};
