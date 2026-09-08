import { PhotoDisplayView } from './PhotoDisplay.js';

export function PhotoDisplayFactory(props) {
  const instance = new PhotoDisplayView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PhotoDisplayFactory;
