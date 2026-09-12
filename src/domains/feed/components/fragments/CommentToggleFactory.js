import { CommentToggleView } from './CommentToggle.js';

export function CommentToggleFactory(props) {
  const instance = new CommentToggleView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentToggleFactory;
