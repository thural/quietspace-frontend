import InputStyled from '@/components/shared/InputStyled.js';

const chatQueryStyles = {
  chatQuery: {
    width: '100%',
    margin: 'auto',
    display: 'flex',
    alignItems: 'center',
    height: 'fit-content',
    flexFlow: 'row nowrap',
    boxSizing: 'border-box',
    color: '#333',
    backgroundColor: '#f8f9fa',
    gap: '1rem',
    padding: '0.5rem',
  },
};

function ChatQueryInput({ handleKeyDown = null, handleInputChange = null } = {}) {
  let inputInstance = null;

  return {
    mount(container) {
      inputInstance = InputStyled({
        placeholder: 'search a user ...',
        onKeyDown: handleKeyDown,
        onChange: handleInputChange,
      });
      const el = inputInstance.mount(container);
      if (el) {
        Object.assign(el.firstChild?.style || el.style, chatQueryStyles.chatQuery);
      }
      return el;
    },

    destroy() {
      inputInstance?.destroy();
    }
  };
}

export default ChatQueryInput;
