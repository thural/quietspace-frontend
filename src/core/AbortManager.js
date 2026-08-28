/**
 * Tracks AbortControllers for bulk cleanup on component/route destroy.
 * Usage:
 *   const manager = new AbortManager();
 *   fetch(url, { signal: manager.signal });
 *   manager.addCleanup(() => someOtherCleanup());
 *   // On destroy:
 *   manager.abort(); // cancels all
 */
export class AbortManager {
  #controllers = new Set();
  #cleanupFns = [];

  /**
   * Create a new AbortController tracked by this manager.
   * @returns {{ signal: AbortSignal, controller: AbortController }}
   */
  create() {
    const controller = new AbortController();
    this.#controllers.add(controller);
    return { signal: controller.signal, controller };
  }

  /**
   * Register a cleanup function to run on abort.
   * @param {function(): void} fn
   */
  addCleanup(fn) {
    this.#cleanupFns.push(fn);
  }

  /**
   * Abort all tracked controllers and run cleanup functions.
   */
  abort() {
    for (const controller of this.#controllers) {
      controller.abort();
    }
    this.#controllers.clear();
    this.#cleanupFns.forEach((fn) => fn());
    this.#cleanupFns = [];
  }

  /**
   * @returns {number} Number of active controllers
   */
  get size() {
    return this.#controllers.size;
  }
}
