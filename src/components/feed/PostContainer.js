import { BaseView } from '@/core/BaseView';
import { DefaultContainerView } from '@/components/shared/DefaultContainer';
import { CommentPanelView } from './comment/CommentPanel';
import { PostLoaderView } from './post/PostLoader';
import { validateIsNotUndefined } from '@/utils/validations';

/**
 * Extract params from URL pathname against a route pattern.
 */
function extractParam(pattern, pathname) {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = pathname.split('/').filter(Boolean);
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      return pathParts[i];
    }
  }
  return null;
}

/**
 * PostContainerView - Container for viewing a single post with comments
 */
export class PostContainerView extends BaseView {
  template() {
    return `<div class="post-container"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    const postId = extractParam(':postId', window.location.pathname);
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
