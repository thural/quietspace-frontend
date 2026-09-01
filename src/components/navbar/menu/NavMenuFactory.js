import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavMenuView } from './NavMenu.js';
import { NavMenuPresenter } from './NavMenuPresenter';

export const NavMenuFactory = ViewPresenterFactory(NavMenuView, NavMenuPresenter);
export default NavMenuFactory;
