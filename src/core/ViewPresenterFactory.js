/**
 * Factory function to create View + Presenter pairs.
 * Ensures clean lifecycle management with error boundaries.
 *
 * @param {Function} ViewClass - The View class
 * @param {Function} PresenterClass - The Presenter class
 * @param {Object} services - Services to inject into Presenter
 * @returns {Function} Factory function returning { mount, destroy }
 */
export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    // Create shared AbortController for cascading cleanup
    const abortController = new AbortController();
    const signal = abortController.signal;

    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props, signal });

    presenter.injectServices(services);

    if (presenter.onInit) {
      try {
        presenter.onInit(props);
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);
        presenter.destroy();
        view.destroy();
        throw error;
      }
    }

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      }
    };
  };
}

export const ViewPresenterFactory = createViewPresenterFactory;

export default createViewPresenterFactory;