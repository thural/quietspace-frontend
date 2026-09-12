import { BaseView } from '@/core/BaseView';

export class SearchBarView extends BaseView {
  constructor({ handleKeyDown = null, handleInputBlur = null, handleInputFocus = null, handleInputChange = null, createInputStyled = null } = {}) {
    super({ handleKeyDown, handleInputBlur, handleInputFocus, handleInputChange, createInputStyled });
  }

  template() {
    return `<div class="search-bar" style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem 1rem;border-radius:1rem;background:#fafafa;border:1px solid #dcdcdc;margin-bottom:1rem;">
      <input type="text" class="search-input" placeholder="Search..." style="flex:1;border:none;outline:none;font-size:0.9rem;">
    </div>`;
  }

  mountChildren() {
    if (this.props.createInputStyled) {
      const input = this.props.createInputStyled({
        handleKeyDown: this.props.handleKeyDown,
        handleInputBlur: this.props.handleInputBlur,
        handleInputFocus: this.props.handleInputFocus,
        handleInputChange: this.props.handleInputChange,
      });
      input.mount(this.element);
      this.children.push(input);
    }
  }
}

export function SearchBar(props) {
  const instance = new SearchBarView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SearchBar;
