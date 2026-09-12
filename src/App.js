import { useAuthStore } from '@/domains/auth/stores/useAuthStore.js';
import { initializeServices, destroyServices } from './bootstrap.js';
import { RouterService } from './modules/router/index.js';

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
import { createConnectionBanner } from './components/shared/connection-banner/ConnectionBanner.js';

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
 * App - Application entry point (DOM mounting only)
 */
export function App() {
    let root = null;
    let navbarInstance = null;
    let router = null;
    let bannerInstance = null;

    return {
      mount(container) {
        root = document.createElement('div');
        root.id = 'app';

        const outlet = document.createElement('div');
        outlet.id = 'app-outlet';
        root.appendChild(outlet);

        // Connection banner — fully EventBus-driven, mounted at app root
        bannerInstance = createConnectionBanner();
        bannerInstance.mount(root);

        // Initialize services (no DOM)
        initializeServices();

      // Navbar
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

      // Router
      router = RouterService.createRouter({
        routes,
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
