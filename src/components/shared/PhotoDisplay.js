/**
 * Vanilla JS implementation of PhotoDisplay component.
 * Lifecycle: mount(container), destroy()
 */
export function PhotoDisplay({ photoResponse } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'photo-display';

      if (photoResponse && photoResponse.data) {
        const photoData = `data:${photoResponse.type};base64,${photoResponse.data}`;
        root.innerHTML = `
          <img src="${photoData}" alt="${photoResponse.name ?? ''}" style="border-radius: 8px; width: 100%;" />
        `;
      } else {
        root.innerHTML = '<p>No photo available</p>';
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
