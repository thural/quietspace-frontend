import TextInputStyled from "@/components/shared/TextInputStyled";

/**
 * TitleInput - Title input field
 * @param {Object} options
 * @param {string} [options.value] - Input value
 * @param {Function} [options.handleChange] - Change handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function TitleInput({ value = '', handleChange = null } = {}) {
  let inputInstance = null;

  return {
    mount(container) {
      inputInstance = TextInputStyled({
        name: 'title',
        value,
        handleChange,
        placeholder: 'type a title',
        minLength: '1',
        maxLength: '32'
      });
      return inputInstance.mount(container);
    },

    destroy() {
      inputInstance?.destroy();
      inputInstance = null;
    }
  };
}

export default TitleInput;
