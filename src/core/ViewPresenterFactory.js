/**
 * Factory function to create View + Presenter pairs.
 * Ensures clean lifecycle management.
 * 
 * Supports both:
 * - Class-based Views (extending BaseView): uses new ViewClass(props) and view.render()
 * - JSX-based Views (returning { el, nodes }): uses ViewClass(props) directly
 *
 * @param {Function} ViewClass - The View class or JSX view function
 * @param {Function} PresenterClass - The Presenter class
 * @param {Object} services - Services to inject into Presenter
 * @returns {Function} Factory function returning { mount, destroy }
 */
export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    let viewInstance;
    let viewInterface;
    
    const isClassBased = ViewClass.prototype && ViewClass.prototype.render;
    
    if (isClassBased) {
      viewInstance = new ViewClass(props);
    } else {
      viewInterface = ViewClass(props);
      viewInstance = {
        element: viewInterface.el,
        nodes: viewInterface.nodes,
        render: () => viewInterface.el,
        destroy: () => {
          if (viewInterface.el && viewInterface.el.parentNode) {
            viewInterface.el.parentNode.removeChild(viewInterface.el);
          }
        }
      };
    }
    
    const presenter = new PresenterClass(viewInterface || viewInstance, { props });

    presenter.injectServices(services);
    presenter.initViewNodes();

    if (presenter.onInit) presenter.onInit(props);

    return {
      mount(container) {
        if (isClassBased) {
          container.appendChild(viewInstance.render());
        } else {
          container.appendChild(viewInterface.el);
        }
        return viewInstance.element;
      },
      destroy() {
        presenter.destroy();
        if (isClassBased) {
          viewInstance.destroy();
        }
      }
    };
  };
}

export default createViewPresenterFactory;
