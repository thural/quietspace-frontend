import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavbarView } from './Navbar.js';
import { NavbarPresenter } from './NavbarPresenter';
import { NotificationService } from '@/modules/notification/index.js';

export const NavbarFactory = createViewPresenterFactory(
  NavbarView,
  NavbarPresenter,
  { notificationService: NotificationService.createBadgeService }
);
export default NavbarFactory;
