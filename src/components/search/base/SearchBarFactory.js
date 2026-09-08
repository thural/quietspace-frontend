import { SearchBarView } from './SearchBar.js';
import { InputStyledFactory } from '@/components/shared/InputStyledFactory.js';

export function SearchBarFactory(props = {}) {
  const instance = new SearchBarView({
    ...props,
    createInputStyled: InputStyledFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default SearchBarFactory;
