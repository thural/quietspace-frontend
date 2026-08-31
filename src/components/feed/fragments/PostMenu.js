import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '@/components/shared/ListMenu';
import { ClickableView } from '@/components/shared/Clickable';
import { savePost as useSavePost } from '@/services/data/usePostData';
import { emit, EVENT } from '@/core/EventBus';

/**
 * PostMenuView - Post menu with edit, delete, save, report options
 */
export class PostMenuView extends BaseView {
  constructor({ postId, isMutable = false, isRepost = false } = {}) {
    super({ postId, isMutable, isRepost });
  }

  template() {
    return `<div class="post-menu"></div>`;
  }

  mountChildren() {
    const menuIcon = document.createElement('div');
    menuIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

    const menuChildren = [];

    if (this.props.isMutable && !this.props.isRepost) {
      const editWrapper = document.createElement('div');
      const edit = new ClickableView({ text: 'edit', handleClick: () => emit(EVENT.POST_EDIT_REQUESTED, { postId: this.props.postId }) });
      editWrapper.appendChild(edit.render());
      this.children.push(edit);
      menuChildren.push(editWrapper);
    }

    if (this.props.isMutable) {
      const removeWrapper = document.createElement('div');
      const remove = new ClickableView({ text: 'remove', handleClick: () => emit(EVENT.POST_DELETE_REQUESTED, { postId: this.props.postId }) });
      removeWrapper.appendChild(remove.render());
      this.children.push(remove);
      menuChildren.push(removeWrapper);
    }

    if (!this.props.isMutable) {
      const savePost = useSavePost();
      const saveWrapper = document.createElement('div');
      const save = new ClickableView({ text: 'save', handleClick: () => savePost.mutate(this.props.postId) });
      saveWrapper.appendChild(save.render());
      this.children.push(save);
      menuChildren.push(saveWrapper);

      const reportWrapper = document.createElement('div');
      const report = new ClickableView({ text: 'report', handleClick: () => {} });
      reportWrapper.appendChild(report.render());
      this.children.push(report);
      menuChildren.push(reportWrapper);
    }

    const menu = new ListMenuView({ menuIcon, children: menuChildren });
    this.element.appendChild(menu.render());
    this.children.push(menu);
  }
}

export function PostMenu(props) {
  const instance = new PostMenuView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostMenu;
