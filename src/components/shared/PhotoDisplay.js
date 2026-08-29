/**
 * PhotoDisplay - Displays a photo from PhotoResponse
 * @param {Object} options
 * @param {Object} [options.photoResponse] - Photo response object
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PhotoDisplay({ photoResponse = null } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      if (photoResponse && photoResponse.data) {
        const img = document.createElement('img');
        img.src = `data:${photoResponse.type};base64,${photoResponse.data}`;
        img.alt = photoResponse.name || '';
        img.style.cssText = 'max-width:100%;border-radius:1rem;';
        root.appendChild(img);
      } else {
        const p = document.createElement('p');
        p.textContent = 'No photo available';
        root.appendChild(p);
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

export default PhotoDisplay;
