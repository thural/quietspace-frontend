/**
 * Creates a debounced function that delays invoking func until after wait ms.
 * @param {Function} func - The function to debounce
 * @param {number} wait - Delay in milliseconds
 * @returns {{ invoke: Function, cancel: Function }}
 */
export function createDebounce(func, wait) {
  let timeoutId = null;

  return {
    invoke(...args) {
      if (timeoutId !== null) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
        timeoutId = null;
      }, wait);
    },
    cancel() {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    }
  };
}

export default createDebounce;
