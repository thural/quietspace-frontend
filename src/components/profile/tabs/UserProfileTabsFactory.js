import { UserProfileTabsView } from './UserProfileTabs.js';
import { UserPostListFactory } from '@/components/profile/user-post-list/UserPostListFactory.js';

export function UserProfileTabsFactory(props) {
  const instance = new UserProfileTabsView({
    ...props,
    createUserPostList: UserPostListFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserProfileTabsFactory;
