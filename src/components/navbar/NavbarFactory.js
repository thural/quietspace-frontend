import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavbarView } from './Navbar.js';
import { NavbarPresenter } from './NavbarPresenter';

export const NavbarFactory = ViewPresenterFactory(NavbarView, NavbarPresenter);
export default NavbarFactory;
