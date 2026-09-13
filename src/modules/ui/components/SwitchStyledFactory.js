import { SwitchStyledView } from './SwitchStyled.js';

export function SwitchStyledFactory(props) {
  const instance = new SwitchStyledView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default SwitchStyledFactory;
