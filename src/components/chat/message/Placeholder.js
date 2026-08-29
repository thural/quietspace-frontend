import FlexStyled from '@/components/shared/FlexStyled.js';
import PrivateBlock from '@/components/shared/PrivateBlock.js';

const chatPlaceholderStyles = {
  chatboard: {
    display: 'flex',
    overflow: 'hidden',
    flexFlow: 'column nowrap',
    width: '100%',
  },
};

function Placeholder({ message = '', Icon = null, type = 'h3' } = {}) {
  let root = null;
  let flexInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, chatPlaceholderStyles.chatboard);

      flexInstance = FlexStyled();
      const flexEl = flexInstance.mount(root);

      const privateBlock = PrivateBlock({ message });
      privateBlock.mount(flexEl);

      container.appendChild(root);
      return root;
    },

    destroy() {
      flexInstance?.destroy();
      root?.remove();
      root = null;
      flexInstance = null;
    }
  };
}

export default Placeholder;
