import { PostStatsView } from './PostStats.js';

export function PostStatsFactory(props) {
  const instance = new PostStatsView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostStatsFactory;
