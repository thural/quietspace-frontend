import { BasePresenter } from '@/core/BasePresenter';
import { emit, EVENT } from '@/core/EventBus';

export class PostMenuPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
  }

  onInit(props) {
    this._props = props;
  }

  onEdit() {
    emit(EVENT.POST_EDIT_REQUESTED, { postId: this._props.postId });
  }

  onDelete() {
    emit(EVENT.POST_DELETE_REQUESTED, { postId: this._props.postId });
  }

  onSave() {
    this.services.savePost().mutate(this._props.postId);
  }

  onReport() {
    // no-op
  }
}

export default PostMenuPresenter;
