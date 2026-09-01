import { BasePresenter } from '@/core/BasePresenter';
import { savePost as useSavePost } from '@/services/data/usePostData';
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
    useSavePost().mutate(this._props.postId);
  }

  onReport() {
    // no-op
  }
}

export default PostMenuPresenter;
