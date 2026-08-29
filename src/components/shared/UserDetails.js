import { escapeHtml } from '@/core/escapeHtml.js';

/**
 * UserDetails - Displays user details (username, email)
 * @param {Object} options
 * @param {Object} [options.user] - User object
 * @param {number} [options.scale] - Scale factor for font size
 * @param {boolean} [options.isDisplayEmail] - Show email
 * @param {boolean} [options.isDisplayName] - Show username
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserDetails({ user = null, scale = 3, isDisplayEmail = true, isDisplayName = true } = {}) {
  let root = null;

  return {
    mount(container) {
      if (!user) return null;

      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:0.25rem;';

      const clampedScale = typeof scale === 'number' ? Math.min(6, Math.max(1, scale)) : 3;
      const fontSize = Math.min(2, Math.max(0.8, 3 / clampedScale));

      if (isDisplayName && user.username) {
        const heading = document.createElement(`h${clampedScale}`);
        heading.className = 'username';
        heading.textContent = user.username;
        heading.style.cssText = `margin:0;font-size:${clampedScale >= 1 && clampedScale <= 6 ? ['0.875rem', '1rem', '1rem', '1.25rem', '1.5rem', '1.75rem', '2rem'][clampedScale] : '1rem'};`;
        root.appendChild(heading);
      }

      if (isDisplayEmail && user.email) {
        const emailEl = document.createElement('p');
        emailEl.className = 'email';
        emailEl.textContent = user.email;
        emailEl.style.cssText = `margin:0;font-size:${fontSize}rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;`;
        root.appendChild(emailEl);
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

export default UserDetails;
