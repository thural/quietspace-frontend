import { CommentControlsView } from './CommentControls.js';

export function CommentControlsFactory(props) {
  const instance = new CommentControlsView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default CommentControlsFactory;
