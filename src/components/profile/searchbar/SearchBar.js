import { BaseView } from '@/core/BaseView';

export class SearchBarView extends BaseView {
  constructor({ handleInputBlur = null, handleInputChange = null, handleInputFocus = null, placeHolder = 'search a topic...' } = {}) {
    super({ handleInputBlur, handleInputChange, handleInputFocus, placeHolder });
  }

  template() {
    return `<div class="search-bar" style="display:flex;align-items:center;gap:0.5rem;padding:0.5rem;background:#f5f5f5;border-radius:0.5rem;width:100%;box-sizing:border-box;">
      <div style="display:flex;align-items:center;color:#666;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></div>
      <input class="search-input" style="width:100%;padding:0.5rem;border:none;background:transparent;font-size:0.875rem;outline:none;" />
    </div>`;
  }

  mountChildren() {
    const input = this.$('.search-input');
    input.placeholder = this.props.placeHolder;
  }

  bindEvents() {
    const input = this.$('.search-input');
    if (this.props.handleInputFocus) {
      const focusHandler = () => this.props.handleInputFocus(input.value);
      input.addEventListener('focus', focusHandler);
      this.autoDispose(() => input.removeEventListener('focus', focusHandler));
    }
    if (this.props.handleInputChange) {
      const inputHandler = () => this.props.handleInputChange(input.value);
      input.addEventListener('input', inputHandler);
      this.autoDispose(() => input.removeEventListener('input', inputHandler));
    }
    if (this.props.handleInputBlur) {
      const blurHandler = () => this.props.handleInputBlur(input.value);
      input.addEventListener('blur', blurHandler);
      this.autoDispose(() => input.removeEventListener('blur', blurHandler));
    }
  }

  getInput() {
    return this.$('.search-input');
  }
}

export function SearchBar(props) {
  const instance = new SearchBarView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SearchBar;
