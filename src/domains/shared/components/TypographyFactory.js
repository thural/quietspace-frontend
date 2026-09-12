import { TypographyView } from './Typography.js';

export function TypographyFactory(props) {
  const instance = new TypographyView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default TypographyFactory;
