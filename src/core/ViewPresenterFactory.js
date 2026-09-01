/**
 * Factory function to create View + Presenter pairs.
 * Ensures clean lifecycle management.
 *
 * @param {Function} ViewClass - The View class
 * @param {Function} PresenterClass - The Presenter class
 * @param {Object} services - Services to inject into Presenter
 * @returns {Function} Factory function returning { mount, destroy }
 */
export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props });

    presenter.injectServices(services);

    if (presenter.onInit) presenter.onInit(props);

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

export default createViewPresenterFactory;
