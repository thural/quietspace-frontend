import { ProfileTabsView } from './ProfileTabs.js';
import { UserPostListFactory } from '@/components/profile/user-post-list/UserPostListFactory.js';

export function ProfileTabsFactory(props) {
  const instance = new ProfileTabsView({
    ...props,
    createUserPostList: UserPostListFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ProfileTabsFactory;
