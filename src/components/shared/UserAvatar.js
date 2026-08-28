/**
 * Vanilla JS implementation of UserAvatar component.
 * Lifecycle: mount(container), destroy()
 */
export function UserAvatar({
  size = '2.5rem',
  color = 'black',
  radius = '10rem',
  src = '',
  chars = 'U',
  ...props
} = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'user-avatar';
      
      // Basic Avatar styles
      Object.assign(root.style, {
        width: size,
        height: size,
        borderRadius: radius,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: src ? 'transparent' : '#eee',
        color: color,
        overflow: 'hidden',
        ...props.style
      });

      if (src) {
        root.innerHTML = `<img src="${src}" style="width: 100%; height: 100%; object-fit: cover;" alt="Avatar" />`;
      } else {
        root.textContent = chars;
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
