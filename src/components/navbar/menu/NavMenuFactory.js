import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavMenuView } from './NavMenu.js';
import { NavMenuPresenter } from './NavMenuPresenter';
import { useThemeStore } from '@/services/store/zustand.js';

export const NavMenuFactory = createViewPresenterFactory(
  NavMenuView,
  NavMenuPresenter,
  { themeStore: useThemeStore }
);
export default NavMenuFactory;
