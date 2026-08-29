/**
 * CustomLink - Navigation link (replaces react-router-dom Link)
 * @param {Object} options
 * @param {string} options.to - Target route
 * @param {HTMLElement} [options.Component] - Content element
 * @param {string} [options.textContent] - Text content
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CustomLink({ to = '', Component = null, textContent = '' } = {}) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      root = document.createElement('a');
      root.href = to;
      root.style.textDecoration = 'none';
      root.style.color = 'inherit';

      if (Component instanceof HTMLElement) {
        root.appendChild(Component);
      } else if (textContent) {
        root.textContent = textContent;
      }

      handleClick = (e) => {
        e.preventDefault();
        window.history.pushState({}, '', to);
        window.dispatchEvent(new PopStateEvent('popstate'));
      };
      root.addEventListener('click', handleClick);

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) root.removeEventListener('click', handleClick);
      root?.remove();
      root = null;
      handleClick = null;
    }
  };
}

export default CustomLink;
