import { BaseView } from '@/core/BaseView';
import { TextInputStyledView } from '@/components/shared/TextInputStyled';
import { InputBoxStyledView } from '@/components/shared/InputBoxStyled';
import { ClickableView } from '@/components/shared/Clickable';

/**
 * PollFormView - Poll creation form
 */
export class PollFormView extends BaseView {
  constructor({ postData = {}, handleChange = null, togglePoll = null, pollView = { enabled: false } } = {}) {
    super({ postData, handleChange, togglePoll, pollView });
  }

  template() {
    return `<div class="poll-form"></div>`;
  }

  mountChildren() {
    this.element.style.cssText = `display:${this.props.pollView.enabled ? 'flex' : 'none'};flex-direction:column;gap:0.5rem;padding:0.5rem;`;

    const inputBoxEl = document.createElement('div');
    inputBoxEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    const options = [
      { name: 'option1', placeholder: 'yes' },
      { name: 'option2', placeholder: 'no' },
      { name: 'option3', placeholder: 'add another option' },
      { name: 'option4', placeholder: 'add another option', hidden: !this.props.postData.option3 },
    ];

    options.forEach(opt => {
      const input = new TextInputStyledView({
        name: opt.name, placeholder: opt.placeholder,
        handleChange: this.props.handleChange, hidden: opt.hidden,
      });
      inputBoxEl.appendChild(input.render());
      this.children.push(input);
    });

    this.element.appendChild(inputBoxEl);

    const removeBtn = document.createElement('div');
    removeBtn.textContent = 'remove poll';
    removeBtn.style.cssText = 'cursor:pointer;color:#666;';
    removeBtn.dataset.action = 'remove-poll';
    this.element.appendChild(removeBtn);
  }

  bindEvents() {
    if (this.props.togglePoll) {
      const btn = this.$('[data-action="remove-poll"]');
      const handler = () => this.props.togglePoll();
      btn.addEventListener('click', handler);
      this.autoDispose(() => btn.removeEventListener('click', handler));
    }
  }
}

export function PollForm(props) {
  const instance = new PollFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PollForm;
