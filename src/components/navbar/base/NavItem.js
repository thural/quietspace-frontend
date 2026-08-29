/**
 * NavItem - Individual navigation item
 * @param {Object} options
 * @param {string} options.linkTo - Target route
 * @param {string} options.pathName - Current pathname
 * @param {string} options.icon - SVG icon string (inactive)
 * @param {string} options.iconFill - SVG icon string (active)
 * @param {HTMLElement[]} [options.children] - Badge or other children
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NavItem({ linkTo = '', pathName = '', icon = '', iconFill = '', children = [] } = {}) {
  let root = null;
  let link = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'navbar-item';
      root.style.cssText = 'position:relative;display:flex;align-items:center;justify-content:center;';

      link = document.createElement('a');
      link.href = linkTo;
      link.style.cssText = 'text-decoration:none;color:inherit;display:flex;align-items:center;justify-content:center;padding:0.75rem;';
      link.innerHTML = pathName.includes(linkTo.slice(0, 5)) ? iconFill : icon;

      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.history.pushState({}, '', linkTo);
        window.dispatchEvent(new PopStateEvent('popstate'));
      });

      root.appendChild(link);

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
      link = null;
    }
  };
}

export default NavItem;
