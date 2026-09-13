import { useAuthStore } from '@/domains/auth/stores/useAuthStore.js';
import { initializeServices, initializeDomains, unmountDomains, destroyServices } from './bootstrap.js';

import AuthPage from './pages/auth/AuthPage.js';
import Navbar from './components/navbar/navbar-layout/Navbar.js';

// Route imports - using factory functions for MVP pattern
import FeedPage from './pages/feed/FeedPage.js';
import { createFeedContainerFactory } from './components/feed/feed-container/FeedContainerFactory.js';
import PostContainer from './components/feed/PostContainer.js';
import SearchPage from './pages/search/SearchPage.js';
import ChatPage from './pages/chat/ChatPage.js';
import { createChatPanelFactory } from './components/chat/chat-panel/ChatPanelFactory.js';
import ChatPlaceholder from './components/chat/message/ChatPlaceholder.js';
import ProfilePage from './pages/profile/ProfilePage.js';
import UserProfileContainer from './components/profile/user-profile-container/UserProfileContainer.js';
import ProfileContainer from './components/profile/profile-container/ProfileContainer.js';
import NotificationPage from './pages/notification/NotificationPage.js';
import NotificationList from './components/notification/notification-list/NotificationList.js';
import SettingsPage from './pages/settings/SettingsPage.js';
import SignoutPage from './pages/auth/signout/SignoutPage.js';
import ErrorComponent from './components/shared/errors/ErrorComponent.js';

// Route-to-domain mapping for lazy loading
const routeDomains = {
  '/': ['auth', 'feed'],
  '/feed': ['auth', 'feed'],
  '/search': ['auth', 'feed', 'search'],
  '/chat': ['auth', 'chat'],
  '/profile': ['auth', 'profile'],
  '/notification': ['auth', 'notification', 'chat'],
  '/settings': ['auth', 'settings'],
  '/signin': ['auth'],
  '/signout': ['auth'],
};

const routes = [
  { path: '/', component: createFeedContainerFactory() },
  { path: '/feed', component: FeedPage, children: [
    { index: true, component: createFeedContainerFactory() },
    { path: ':postId', component: PostContainer },
  ]},
  { path: '/search', component: SearchPage },
  { path: '/chat', component: ChatPage, children: [
    { index: true, component: ChatPlaceholder },
    { path: ':chatId', component: createChatPanelFactory() },
  ]},
  { path: '/profile', component: ProfilePage, children: [
    { index: true, component: UserProfileContainer },
    { path: ':userId', component: ProfileContainer },
  ]},
  { path: '/notification', component: NotificationPage, children: [
    { path: ':category', component: NotificationList },
  ]},
  { path: '/settings', component: SettingsPage },
  { path: '/signin', component: AuthPage },
  { path: '/signout', component: SignoutPage },
];

/**
 * Get required domains for a route path
 * @param {string} pathname
 * @returns {string[]}
 */
function getDomainsForPath(pathname) {
  // Exact match first
  if (routeDomains[pathname]) return routeDomains[pathname];
  
  // Prefix match for nested routes
  for (const [route, domains] of Object.entries(routeDomains)) {
    if (pathname.startsWith(route + '/') || pathname === route) {
      return domains;
    }
  }
  
  // Default: auth only
  return ['auth'];
}

/**
 * App - Application entry point with lazy domain bootstrapping
 */
export function App() {
  let root = null;
  let navbarInstance = null;
  let router = null;
  let bannerInstance = null;
  let currentDomains = new Set(['core']);

  return {
    async mount(container) {
      root = document.createElement('div');
      root.id = 'app';

      const outlet = document.createElement('div');
      outlet.id = 'app-outlet';
      root.appendChild(outlet);

      // Initialize core services + domains for initial route
      const initialPath = window.location.pathname;
      const initialDomains = getDomainsForPath(initialPath);
      await initializeServices(initialDomains);

      // Connection banner — fully EventBus-driven, mounted at app root
      const { createConnectionBanner } = await import('./components/shared/connection-banner/ConnectionBanner.js');
      const banner = createConnectionBanner();
      banner.mount(root);
      bannerInstance = banner;

      // Navbar (after services initialized)
      const { isAuthenticated } = useAuthStore.getState();
      if (isAuthenticated) {
        navbarInstance = Navbar({ isAuthenticated });
        const navContainer = document.createElement('div');
        navContainer.id = 'navbar-container';
        navContainer.className = 'navbar';
        navbarInstance.mount(navContainer);
        root.insertBefore(navContainer, outlet);
        outlet.style.marginLeft = '60px';
      }

      // Router with domain lifecycle middleware
      const { RouterService } = await import('./modules/router/index.js');
      router = RouterService.createRouter({
        routes,
        middleware: [
          // Middleware for async domain initialization before navigation
          async (ctx, next) => {
            const requiredDomains = getDomainsForPath(ctx.pathname);
            await initializeDomains(requiredDomains);
            
            // Optionally unmount domains not needed
            const previousDomains = Array.from(currentDomains).filter(d => d !== 'core');
            const requiredDomainSet = new Set(requiredDomains);
            const toUnmount = previousDomains.filter(d => !requiredDomainSet.has(d));
            
            if (toUnmount.length > 0) {
              await unmountDomains(toUnmount);
            }
            
            currentDomains = new Set(['core', ...requiredDomains]);
            next();
          },
        ],
        outlet,
        onNotFound: (outletEl) => {
          const error = ErrorComponent({ message: 'error 404 page not found' });
          error.mount(outletEl);
        },
      });
      router.start();

      container.appendChild(root);
      return root;
    },

    destroy() {
      router?.destroy();
      navbarInstance?.destroy();
      bannerInstance?.destroy();
      destroyServices();
      root?.remove();
      root = null;
      navbarInstance = null;
      router = null;
      bannerInstance = null;
    }
  };
}

export default App;