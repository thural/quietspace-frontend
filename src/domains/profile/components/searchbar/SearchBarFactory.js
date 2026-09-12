import { SearchBarView } from './SearchBar.js';

export function SearchBarFactory(props) {
  const instance = new SearchBarView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default SearchBarFactory;
