import { ToggleFormSectionView } from './ToggleFormSection.js';

export function ToggleFormSectionFactory(props) {
  const instance = new ToggleFormSectionView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default ToggleFormSectionFactory;
