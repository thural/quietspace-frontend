import TextAreaStyled from "@/components/shared/TextAreaStyled";

/**
 * TextInput - Text input field
 * @param {Object} options
 * @param {string} [options.name] - Input name
 * @param {string} options.value - Input value
 * @param {Function} [options.handleChange] - Change handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function TextInput({ name = 'text', value = '', handleChange = null } = {}) {
  let inputInstance = null;

  return {
    mount(container) {
      inputInstance = TextAreaStyled({
        name,
        value,
        handleChange,
        placeholder: "what's on your mind?",
        maxLength: 999,
        minLength: 1
      });
      return inputInstance.mount(container);
    },

    destroy() {
      inputInstance?.destroy();
      inputInstance = null;
    }
  };
}

export default TextInput;
