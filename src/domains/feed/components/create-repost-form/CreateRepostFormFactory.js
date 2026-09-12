import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreateRepostFormView } from './CreateRepostForm.js';
import { CreateRepostFormPresenter } from './CreateRepostFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { TextInputFactory } from '@/components/feed/fragments/TextInputFactory.js';
import { PostCardBaseFactory } from '@/components/feed/post/PostCardBaseFactory.js';
import { FormControlsFactory } from '@/components/feed/fragments/FormControlsFactory.js';

const services = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  CreateRepostFormView,
  CreateRepostFormPresenter,
  { createRepostForm: services.createRepostForm }
);

export const CreateRepostFormFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createTextInput: TextInputFactory,
  createPostCardBase: PostCardBaseFactory,
  createFormControls: FormControlsFactory,
});
export default CreateRepostFormFactory;
