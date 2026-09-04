import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavbarView } from './Navbar.js';
import { NavbarPresenter } from './NavbarPresenter';
import notificationService from '@/services/hook/navbar/notificationService.js';

export const NavbarFactory = createViewPresenterFactory(
  NavbarView,
  NavbarPresenter,
  { notificationService }
);
export default NavbarFactory;
