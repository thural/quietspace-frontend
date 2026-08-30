import { BaseView } from '@/core/BaseView';
import { InputStyledView } from '../../shared/InputStyled.js';

export class SearchBarView extends BaseView {
  constructor({ handleKeyDown = null, handleInputBlur = null, handleInputFocus = null, handleInputChange = null } = {}) {
    super({ handleKeyDown, handleInputBlur, handleInputFocus, handleInputChange });
  }

  template() {
    return `<div class="search-bar" style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem 1rem;border-radius:1rem;background:#fafafa;border:1px solid #dcdcdc;margin-bottom:1rem;">
      <div><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="11" cy="11" r="8"/></svg></div>
      <div><div><div></div></div></div>
      <div><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg></div>
    </div>`;
  }

  mountChildren() {
    const input = new InputStyledView({
      placeholder: 'search a topic',
      onKeyDown: this.props.handleKeyDown,
      onFocus: this.props.handleInputFocus,
      onChange: this.props.handleInputChange,
      onBlur: this.props.handleInputBlur
    });
    this.element.querySelector('.search-bar').replaceChild(input.render(), this.element.querySelectorAll('.search-bar > div')[1]);
    this.children.push(input);
  }
}

export function SearchBar(props) {
  const instance = new SearchBarView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SearchBar;
