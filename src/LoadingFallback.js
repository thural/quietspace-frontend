import FullLoadingOverlay from '@/domains/shared/components/FullLoadingOverlay.js';

let instance = null;

export function LoadingFallback() {
  return {
    mount(container) {
      instance = FullLoadingOverlay({ visible: true });
      return instance.mount(container);
    },
    destroy() {
      instance?.destroy();
      instance = null;
    }
  };
}

export default LoadingFallback;
