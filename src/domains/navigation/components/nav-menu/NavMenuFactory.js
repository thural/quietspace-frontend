import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NavMenuView } from './NavMenu.js';
import { NavMenuPresenter } from './NavMenuPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { router, store } = ServiceRegistry.getAll();

export const NavMenuFactory = createViewPresenterFactory(
  NavMenuView,
  NavMenuPresenter,
  { 
    themeStore: store, 
    navigatePath: router.navigatePath?.bind(router) 
  }
);
export default NavMenuFactory;