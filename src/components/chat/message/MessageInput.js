import BoxStyled from '@/components/shared/BoxStyled.js';
import FormStyled from '@/components/shared/FormStyled.js';
import EmojiInput from '@/components/shared/EmojiInput.js';

const messageInputStyles = {
  inputSection: {
    zIndex: '1',
    marginTop: 'auto',
  },
  inputForm: {
    gap: '1rem',
    color: 'black',
    width: '100%',
    height: '100%',
    margin: 'auto',
    display: 'flex',
    flexFlow: 'row nowrap',
    boxSizing: 'border-box',
    alignItems: 'center',
    backgroundColor: 'white',
  },
};

function MessageInput({ value = '', onChange = null, onEnter = null, placeholder = '', enabled = true } = {}) {
  let root = null;
  let formInstance = null;
  let emojiInputInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, messageInputStyles.inputSection);

      formInstance = FormStyled({ className: '' });
      const formEl = formInstance.mount(root);
      Object.assign(formEl.style, messageInputStyles.inputForm);

      emojiInputInstance = EmojiInput({
        value,
        onChange,
        onEnter,
        placeholder,
        isEnabled: enabled,
      });
      emojiInputInstance.mount(formEl);

      container.appendChild(root);
      return root;
    },

    destroy() {
      emojiInputInstance?.destroy();
      formInstance?.destroy();
      root?.remove();
      root = null;
      formInstance = null;
      emojiInputInstance = null;
    }
  };
}

export default MessageInput;
