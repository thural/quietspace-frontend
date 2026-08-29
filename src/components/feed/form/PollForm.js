import TextInputStyled from "@/components/shared/TextInputStyled";
import InputBoxStyled from "@/components/shared/InputBoxStyled";
import Clickable from "@/components/shared/Clickable";

/**
 * PollForm - Poll creation form
 * @param {Object} options
 * @param {Object} options.postData - Post data
 * @param {Function} [options.handleChange] - Change handler
 * @param {Function} [options.togglePoll] - Toggle poll handler
 * @param {Object} options.pollView - Poll view state
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PollForm({ postData = {}, handleChange = null, togglePoll = null, pollView = { enabled: false } } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = `display:${pollView.enabled ? 'flex' : 'none'};flex-direction:column;gap:0.5rem;padding:0.5rem;`;

      const inputBox = InputBoxStyled();
      const inputBoxEl = document.createElement('div');
      inputBoxEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

      const option1 = TextInputStyled({ name: 'option1', placeholder: 'yes', handleChange });
      option1.mount(inputBoxEl);
      childInstances.push(option1);

      const option2 = TextInputStyled({ name: 'option2', placeholder: 'no', handleChange });
      option2.mount(inputBoxEl);
      childInstances.push(option2);

      const option3 = TextInputStyled({ name: 'option3', placeholder: 'add another option', handleChange });
      option3.mount(inputBoxEl);
      childInstances.push(option3);

      const option4 = TextInputStyled({ name: 'option4', placeholder: 'add another option', handleChange, hidden: !postData.option3 });
      option4.mount(inputBoxEl);
      childInstances.push(option4);

      root.appendChild(inputBoxEl);

      const removeBtn = document.createElement('div');
      removeBtn.textContent = 'remove poll';
      removeBtn.style.cssText = 'cursor:pointer;color:#666;';
      if (togglePoll) {
        const onClick = () => togglePoll();
        removeBtn.addEventListener('click', onClick);
        childInstances.push({ destroy: () => removeBtn.removeEventListener('click', onClick) });
      }
      root.appendChild(removeBtn);

      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      childInstances.length = 0;
    }
  };
}

export default PollForm;
