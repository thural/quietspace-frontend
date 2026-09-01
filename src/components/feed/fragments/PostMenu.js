import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '@/components/shared/ListMenu';
import { savePost as useSavePost } from '@/services/data/usePostData';
import { emit, EVENT } from '@/core/EventBus';
import { createDelegationTracker } from '@/core/delegation';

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
      const edit = document.createElement('div');
      edit.dataset.action = 'edit';
      edit.textContent = 'edit';
      edit.style.cursor = 'pointer';
      editWrapper.appendChild(edit);
      menuChildren.push(editWrapper);
    }

    if (this.props.isMutable) {
      const removeWrapper = document.createElement('div');
      const remove = document.createElement('div');
      remove.dataset.action = 'delete';
      remove.textContent = 'remove';
      remove.style.cursor = 'pointer';
      removeWrapper.appendChild(remove);
      menuChildren.push(removeWrapper);
    }

    if (!this.props.isMutable) {
      const saveWrapper = document.createElement('div');
      const save = document.createElement('div');
      save.dataset.action = 'save';
      save.textContent = 'save';
      save.style.cursor = 'pointer';
      saveWrapper.appendChild(save);
      menuChildren.push(saveWrapper);

      const reportWrapper = document.createElement('div');
      const report = document.createElement('div');
      report.dataset.action = 'report';
      report.textContent = 'report';
      report.style.cursor = 'pointer';
      reportWrapper.appendChild(report);
      menuChildren.push(reportWrapper);
    }

    const menu = new ListMenuView({ menuIcon, children: menuChildren });
    this.element.appendChild(menu.render());
    this.children.push(menu);
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      edit: () => emit(EVENT.POST_EDIT_REQUESTED, { postId: this.props.postId }),
      delete: () => emit(EVENT.POST_DELETE_REQUESTED, { postId: this.props.postId }),
      save: () => useSavePost().mutate(this.props.postId),
      report: () => {},
    });
    tracker.attach();
    this.autoDispose(() => tracker.detach());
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
