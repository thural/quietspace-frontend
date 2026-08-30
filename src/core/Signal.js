/**
 * Creates a reactive signal — a container for a value that notifies subscribers when it changes.
 * Lightweight alternative to full stores for fine-grained reactivity.
 *
 * @param {*} initialValue - The initial value
 * @returns {{ read: Function, write: Function, subscribe: Function }}
 */
export function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();

  return {
    /** @returns {*} Current value */
    read() {
      return value;
    },

    /**
     * Update the signal value. Subscribers are only notified if the value actually changes.
     * @param {*} newValue
     */
    write(newValue) {
      if (value !== newValue) {
        value = newValue;
        subscribers.forEach(fn => fn(value));
      }
    },

    /**
     * Subscribe to value changes.
     * @param {Function} fn - Callback receiving the new value
     * @returns {Function} Unsubscribe function
     */
    subscribe(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    }
  };
}

/**
 * Creates a derived (computed) signal that recomputes when dependencies change.
 * The computed value is lazy — it only recomputes when read after a dependency change.
 *
 * @param {Function} fn - Computation function
 * @param {Array<{ subscribe: Function }>} deps - Signal dependencies
 * @returns {{ read: Function, subscribe: Function }}
 */
export function createComputed(fn, deps) {
  let dirty = true;
  let cached = undefined;

  const signal = createSignal(undefined);

  const recompute = () => {
    dirty = true;
    // We don't compute eagerly — defer until read()
  };

  deps.forEach(dep => dep.subscribe(recompute));

  return {
    read() {
      if (dirty) {
        cached = fn();
        dirty = false;
      }
      return cached;
    },
    subscribe(fn) {
      return signal.subscribe(fn);
    }
  };
}
