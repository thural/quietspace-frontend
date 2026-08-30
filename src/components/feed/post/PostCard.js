import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { OverlayView } from '@/components/shared/Overlay';
import { ConditionalView } from '@/components/shared/Conditional';
import { usePost } from '@/services/hook/feed/usePost';
import { isRepost } from '@/utils/typeUtils';
import { PostHeaderView } from '../fragments/PostHeader';
import { PostContentView } from '../fragments/PostContent';
import { PostInteractionsView } from '../fragments/PostInteractions';
import { PostMenuView } from '../fragments/PostMenu';
import EditPostForm from '../form/EditPostForm';
import CreateCommentForm from '../form/CreateCommentForm';
import CreateRepostForm from '../form/CreateRepostForm';

/**
 * PostCardView - Full post card component
 */
export class PostCardView extends BaseView {
  constructor({ post = null, isBaseCard = false, isMenuHidden = false, children = [] } = {}) {
    super({ post, isBaseCard, isMenuHidden, children });
    this._postData = null;
  }

  template() {
    return `<div class="post-card"></div>`;
  }

  render() {
    try {
      if (isRepost(this.props.post)) throw new TypeError('object is not post');
      this._postData = usePost(this.props.post);
    } catch (error) {
      this.element = document.createElement('div');
      const err = new ErrorComponentView({ message: error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (!this._postData) return;
    const {
      shareFormview, isMutable, isOverlayOpen, commentFormView, repostFormView,
      handleDeletePost, toggleShareForm, toggleRepostForm, toggleEditForm,
      toggleCommentForm, handleNavigation, commentCount, hasCommented,
      handleLike, handleDislike,
    } = this._postData;

    this.element.id = this.props.post.id;

    const headerWrapper = document.createElement('div');
    const header = new PostHeaderView({ post: this.props.post });
    headerWrapper.appendChild(header.render());
    this.children.push(header);

    if (!this.props.isMenuHidden) {
      const menu = new PostMenuView({
        postId: this.props.post.id, handleDeletePost, toggleEditForm, isMutable,
      });
      headerWrapper.appendChild(menu.render());
      this.children.push(menu);
    }

    this.element.appendChild(headerWrapper);

    const content = new PostContentView({ post: this.props.post, handleContentClick: handleNavigation });
    this.element.appendChild(content.render());
    this.children.push(content);

    if (!this.props.isBaseCard) {
      const interactions = new PostInteractionsView({
        post: this.props.post, commentCount, hasCommented, handleLike,
        handleDislike, toggleShareForm, toggleCommentForm, toggleRepostForm,
      });
      this.element.appendChild(interactions.render());
      this.children.push(interactions);
    }

    if (isOverlayOpen) {
      const editForm = new EditPostForm({ postId: this.props.post.id, toggleForm: toggleEditForm });
      this.element.appendChild(editForm.render());
      this.children.push(editForm);
    }

    if (commentFormView) {
      const commentForm = new CreateCommentForm({ handleClose: toggleCommentForm, postItem: this.props.post });
      this.element.appendChild(commentForm.render());
      this.children.push(commentForm);
    }

    if (repostFormView) {
      const repostForm = new CreateRepostForm({ toggleForm: toggleRepostForm, post: this.props.post });
      this.element.appendChild(repostForm.render());
      this.children.push(repostForm);
    }
  }

  bindEvents() {
    if (this._postData) {
      this.element.addEventListener('click', (e) => this._postData.handleNavigation(e));
    }
  }
}

export function PostCard(props) {
  const instance = new PostCardView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostCard;
