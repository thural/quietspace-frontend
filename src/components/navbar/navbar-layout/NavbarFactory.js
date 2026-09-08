import { NavbarView } from './Navbar.js';
import { NavbarPresenter } from './NavbarPresenter';
import { NotificationService } from '@/modules/notification/index.js';
import { createNotificationBadge } from '@/components/shared/notification-badge/NotificationBadge.js';
import { NavItemFactory } from '../base/NavItemFactory.js';
import { NavMenuFactory } from '../nav-menu/NavMenuFactory.js';

export function createNavbarFactory() {
  return function factory(props) {
    const view = new NavbarView({
      ...props,
      createNavItem: NavItemFactory,
      createNavMenu: NavMenuFactory,
    });
    const presenter = new NavbarPresenter(view, { props });

    presenter.injectServices({ notificationService: NotificationService.createBadgeService });

    if (presenter.onInit) presenter.onInit({ ...props, createBadge: createNotificationBadge });

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      }
    };
  };
}

export const NavbarFactory = createNavbarFactory();
export default NavbarFactory;
