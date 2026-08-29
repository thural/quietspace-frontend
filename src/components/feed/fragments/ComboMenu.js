import ListMenu from "@/components/shared/ListMenu";
import Clickable from "@/components/shared/Clickable";

/**
 * ComboMenu - Dropdown combo menu
 * @param {Object} options
 * @param {string[]} options.options - Options list
 * @param {string} options.selectedOption - Selected option
 * @param {string} options.textContent - Additional text
 * @param {Function} [options.handleSelect] - Select handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ComboMenu({ options = [], selectedOption = '', textContent = '', handleSelect = null } = {}) {
  let root = null;
  let listMenuInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.position = 'relative';

      const menuIcon = document.createElement('div');
      menuIcon.textContent = `${selectedOption} ${textContent}`;

      const children = options.map(option => {
        const wrapper = document.createElement('div');
        const instance = Clickable({ text: option, handleClick: () => handleSelect?.(option) });
        instance.mount(wrapper);
        return wrapper;
      });

      listMenuInstance = ListMenu({ menuIcon, children });
      listMenuInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      listMenuInstance?.destroy();
      root?.remove();
      root = null;
      listMenuInstance = null;
    }
  };
}

export default ComboMenu;
