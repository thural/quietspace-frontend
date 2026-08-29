import { escapeHtml } from '@/core/escapeHtml.js';

/**
 * Typography - Text/heading component (replaces Mantine Text/Title)
 * @param {Object} options
 * @param {string} [options.type] - Heading level (h1-h6) or undefined for paragraph
 * @param {string} [options.className] - CSS class name
 * @param {Object} [options.style] - Inline styles
 * @param {string} [options.textContent] - Text content
 * @returns {{ mount: Function, destroy: Function }}
 */
export function Typography({ type = '', className = '', style = {}, textContent = '' } = {}) {
  let root = null;

  const headingSizes = { h1: '2rem', h2: '1.75rem', h3: '1.5rem', h4: '1.25rem', h5: '1rem', h6: '0.875rem' };

  return {
    mount(container) {
      if (type && ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(type)) {
        root = document.createElement(type);
      } else {
        root = document.createElement('p');
      }
      if (className) root.className = className;
      root.textContent = textContent;
      Object.assign(root.style, { lineHeight: '1.5', margin: '0', ...style });
      if (type && headingSizes[type]) root.style.fontSize = headingSizes[type];
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default Typography;
