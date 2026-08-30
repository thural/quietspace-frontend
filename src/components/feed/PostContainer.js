import { BaseView } from '@/core/BaseView';
import { DefaultContainerView } from '@/components/shared/DefaultContainer';
import { useParams } from 'react-router-dom';
import { CommentPanelView } from './comment/CommentPanel';
import { PostLoaderView } from './post/PostLoader';
import { validateIsNotUndefined } from '@/utils/validations';

/**
 * PostContainerView - Container for viewing a single post with comments
 */
export class PostContainerView extends BaseView {
  template() {
    return `<div class="post-container"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    const { postId } = useParams();
    const { postId: validPostId } = validateIsNotUndefined({ postId });

    const containerEl = document.createElement('div');

    const postLoader = new PostLoaderView({ postId: validPostId });
    containerEl.appendChild(postLoader.render());
    this.children.push(postLoader);

    const commentPanel = new CommentPanelView({ postId });
    containerEl.appendChild(commentPanel.render());
    this.children.push(commentPanel);

    this.element.appendChild(containerEl);
    return this.element;
  }
}

export function PostContainer(props) {
  const instance = new PostContainerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostContainer;
