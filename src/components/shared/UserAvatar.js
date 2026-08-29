/**
 * UserAvatar - User avatar component (replaces Mantine Avatar)
 * @param {Object} options
 * @param {string} [options.size] - Avatar size
 * @param {string} [options.radius] - Border radius
 * @param {string} [options.src] - Image source URL
 * @param {string} [options.chars] - Fallback initials
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserAvatar({ size = '2.5rem', radius = '10rem', src = '', chars = 'U' } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = `width:${size};height:${size};border-radius:${radius};display:flex;align-items:center;justify-content:center;overflow:hidden;background:#e9ecef;flex-shrink:0;`;

      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = chars;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        root.appendChild(img);
      } else {
        root.textContent = chars;
        root.style.fontSize = `calc(${size} * 0.4)`;
        root.style.fontWeight = '700';
        root.style.color = '#333';
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default UserAvatar;
