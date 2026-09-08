import { LoaderStyledView } from './LoaderStyled.js';

export function LoaderStyledFactory(props) {
  const instance = new LoaderStyledView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default LoaderStyledFactory;
