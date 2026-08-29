/**
 * ComponentList - Renders a list of components
 * @param {Object} options
 * @param {Function} options.Component - Component function to render for each item
 * @param {Array} options.list - Array of data objects
 * @param {Object} [options.props] - Additional props to pass to each component
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ComponentList({ Component, list = [], props = {} } = {}) {
  let root = null;
  let instances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;';
      list.forEach((elemData, index) => {
        const instance = Component({ ...elemData, ...props });
        const el = instance.mount(root);
        instances.push(instance);
      });
      container.appendChild(root);
      return root;
    },

    destroy() {
      instances.forEach(inst => inst.destroy());
      instances = [];
      root?.remove();
      root = null;
    }
  };
}

export default ComponentList;
