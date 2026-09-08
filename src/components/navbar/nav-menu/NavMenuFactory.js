import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavMenuView } from './NavMenu.js';
import { NavMenuPresenter } from './NavMenuPresenter';
import { useThemeStore } from '@/modules/store/stores.js';

export const NavMenuFactory = createViewPresenterFactory(
  NavMenuView,
  NavMenuPresenter,
  { themeStore: useThemeStore }
);
export default NavMenuFactory;
