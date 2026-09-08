/**
 * Lightweight factory for dumb Views (no Presenter).
 * Wraps a ViewClass so it returns the same { mount, destroy }
 * interface used by createViewPresenterFactory, keeping the
 * composition layer uniform across all component types.
 *
 * @param {Function} ViewClass - A BaseView subclass constructor
 * @returns {Function} Factory function: (props) => { mount, destroy }
 */
export function createViewFactory(ViewClass) {
  return function factory(props) {
    const view = new ViewClass(props);
    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        view.destroy();
      },
    };
  };
}

export default createViewFactory;
