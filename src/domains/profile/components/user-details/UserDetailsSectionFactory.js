import { UserDetailsSectionView } from './UserDetailsSection.js';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';

export function UserDetailsSectionFactory(props) {
  const instance = new UserDetailsSectionView({
    ...props,
    createUserAvatarPhoto: UserAvatarPhotoFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserDetailsSectionFactory;
